import type { Kid, School } from '../data/types'
import { HUB } from '../data'
import { walkMinutes } from './geo'

export type FitStatus = 'yes' | 'partial' | 'no' | 'unknown'

export interface FitCriterion {
  label: string
  status: FitStatus
  detail?: string
}

const fromBool = (b: boolean | null): FitStatus => (b === null ? 'unknown' : b ? 'yes' : 'no')

function nearHub(s: School): FitCriterion {
  const m = walkMinutes(s, HUB)
  return {
    label: 'Close to the other brother',
    status: m <= 20 ? 'yes' : m <= 45 ? 'partial' : 'no',
    detail: `~${m} min walk to the Sands / North Delta area`,
  }
}

export function sizeBand(n: number | null): 'Small' | 'Medium' | 'Large' | 'Unknown' {
  if (n === null) return 'Unknown'
  if (n < 900) return 'Small'
  if (n < 1300) return 'Medium'
  return 'Large'
}

export function fitFor(kid: Kid, s: School): FitCriterion[] {
  if (kid === 'luca') {
    const otherBiz = s.business.otherCourses.length > 0
    return [
      { label: 'Soccer in PE', status: fromBool(s.soccer.pe), detail: s.soccer.notes ?? undefined },
      { label: 'School soccer team', status: fromBool(s.soccer.team) },
      { label: 'Economics', status: fromBool(s.business.economics), detail: s.business.notes ?? undefined },
      {
        label: 'Entrepreneurship / business',
        status:
          s.business.entrepreneurship === true ? 'yes' : otherBiz ? 'partial' : fromBool(s.business.entrepreneurship),
        detail: otherBiz ? s.business.otherCourses.join(', ') : undefined,
      },
      nearHub(s),
    ]
  }
  const band = sizeBand(s.enrolment)
  return [
    { label: 'Basketball in PE', status: fromBool(s.basketball.pe), detail: s.basketball.notes ?? undefined },
    { label: "Boys' basketball team", status: fromBool(s.basketball.boysTeam) },
    {
      label: 'Close-knit size',
      status: band === 'Small' ? 'yes' : band === 'Medium' ? 'partial' : band === 'Large' ? 'no' : 'unknown',
      detail: s.enrolment ? `~${s.enrolment.toLocaleString('en-CA')} students` : undefined,
    },
    nearHub(s),
  ]
}

const points: Record<FitStatus, number> = { yes: 2, partial: 1, no: 0, unknown: 0 }

/** 0–100, only used for sorting; the UI shows the individual criteria. */
export function fitScore(kid: Kid, s: School): number {
  const c = fitFor(kid, s)
  return Math.round((c.reduce((a, x) => a + points[x.status], 0) / (c.length * 2)) * 100)
}
