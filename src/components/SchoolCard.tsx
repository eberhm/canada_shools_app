import { Link } from 'react-router-dom'
import type { School } from '../data/types'
import { HUB, KIDS, districtPickFor } from '../data'
import { sizeBand } from '../lib/fit'
import { travelLabel } from '../lib/geo'
import { useLens } from '../lens'
import { FitChips } from './Fit'
import { ChevronRight } from './Icons'

interface Props {
  school: School
  selectable?: boolean
  selected?: boolean
  onToggle?: () => void
}

export function DistrictBadges({ schoolId }: { schoolId: string }) {
  const kids = districtPickFor(schoolId)
  return (
    <>
      {kids.map((k) => (
        <span key={k} className="badge badge-pick">
          ⭐ District pick for {KIDS[k].name}
        </span>
      ))}
    </>
  )
}

export default function SchoolCard({ school: s, selectable, selected, onToggle }: Props) {
  const { lens } = useLens()
  const kids = lens === 'both' ? (['luca', 'lipe'] as const) : ([lens] as const)
  return (
    <article className={`card school-card ${selected ? 'selected' : ''}`}>
      <Link to={`/schools/${s.id}`} className="school-card-link pressable">
        <div className="school-card-head">
          {s.photoUrl ? (
            <img src={s.photoUrl} alt="" loading="lazy" className="thumb" referrerPolicy="no-referrer" />
          ) : (
            <div className="thumb thumb-fallback">🏫</div>
          )}
          <div className="school-card-title">
            <h3>{s.shortName}</h3>
            <div className="muted small">
              {s.area} · {sizeBand(s.enrolment)}
              {s.enrolment ? ` · ~${s.enrolment.toLocaleString('en-CA')} students` : ''}
            </div>
            <div className="muted small">{travelLabel(s, HUB)} to the Sands / North Delta area</div>
          </div>
          <span className="chev muted">
            <ChevronRight />
          </span>
        </div>
        <div className="badges">
          <DistrictBadges schoolId={s.id} />
        </div>
        {kids.map((k) => (
          <FitChips key={k} kid={k} school={s} />
        ))}
      </Link>
      {selectable && (
        <button className={`compare-toggle ${selected ? 'on' : ''}`} onClick={onToggle} aria-pressed={selected}>
          <span className="check">{selected ? '✓' : '+'}</span>
          {selected ? 'Added to compare' : 'Add to compare'}
        </button>
      )}
    </article>
  )
}
