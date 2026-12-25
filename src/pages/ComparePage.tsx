import { useEffect, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { HUB, KIDS, districtPickFor, getSchool, schools } from '../data'
import type { Kid, School } from '../data/types'
import { fitFor, sizeBand } from '../lib/fit'
import { travelLabel } from '../lib/geo'
import { StatusDot } from '../components/Fit'
import AppBar from '../components/AppBar'
import { useLens } from '../lens'

const yn = (v: boolean | null) => <StatusDot status={v === null ? 'unknown' : v ? 'yes' : 'no'} />

export default function ComparePage() {
  const [params] = useSearchParams()
  const { compare, toggleCompare, setCompare } = useLens()

  // Shared links (?ids=a,b,c) replace the current selection.
  useEffect(() => {
    const ids = params.get('ids')
    if (ids) setCompare(ids.split(',').filter((id) => getSchool(id)).slice(0, 3))
  }, [params])

  const list = compare.map((id) => getSchool(id)).filter((s): s is School => !!s)

  const rows: { label: string; render: (s: School) => ReactNode }[] = [
    { label: 'Area', render: (s) => s.area },
    { label: 'Students', render: (s) => (s.enrolment ? `~${s.enrolment.toLocaleString('en-CA')} (${sizeBand(s.enrolment)})` : '?') },
    {
      label: 'District pick',
      render: (s) =>
        districtPickFor(s.id)
          .map((k) => `⭐ ${KIDS[k].name}`)
          .join(', ') || '—',
    },
    { label: 'Distance to the Sands / North Delta area', render: (s) => travelLabel(s, HUB) },
    { label: 'Soccer in PE', render: (s) => yn(s.soccer.pe) },
    { label: 'Soccer team', render: (s) => yn(s.soccer.team) },
    { label: 'Basketball in PE', render: (s) => yn(s.basketball.pe) },
    { label: 'Boys’ basketball team', render: (s) => yn(s.basketball.boysTeam) },
    { label: 'Economics', render: (s) => yn(s.business.economics) },
    { label: 'Entrepreneurship', render: (s) => yn(s.business.entrepreneurship) },
    {
      label: 'International students',
      render: (s) => {
        const m = s.internationalProgram?.match(/about (\d+)/i)
        return m ? `~${m[1]}` : s.internationalProgram ? 'Yes' : '?'
      },
    },
    { label: 'Academies', render: (s) => s.academies.join(', ') || '—' },
  ]

  const fitRow = (k: Kid) => ({
    label: `${KIDS[k].emoji} ${KIDS[k].name} fit`,
    render: (s: School) => (
      <ul className="mini-fit">
        {fitFor(k, s).map((c) => (
          <li key={c.label}>
            <StatusDot status={c.status} /> {c.label}
          </li>
        ))}
      </ul>
    ),
  })

  return (
    <>
      <AppBar title="Compare" />
      <div className="page">
        <h1 className="large-title">Compare</h1>
        <p className="muted lede">Choose 2 or 3 schools to see them side by side.</p>
        <div className="pill-row wrap">
          {schools.map((s) => {
            const on = compare.includes(s.id)
            return (
              <button key={s.id} className={`pill ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => toggleCompare(s.id)}>
                {on ? '✓ ' : ''}
                {s.shortName}
              </button>
            )
          })}
        </div>

        {list.length < 2 ? (
          <div className="empty">
            <div className="empty-icon">⚖️</div>
            <p>Pick at least two schools above.</p>
            <p className="muted small">Tip: try Sands, North Delta and Seaquam.</p>
          </div>
        ) : (
          <div className="cmp" style={{ '--cols': list.length } as React.CSSProperties}>
            <div className="cmp-head">
              {list.map((s) => (
                <Link key={s.id} to={`/schools/${s.id}`} className="cmp-school">
                  {s.photoUrl && <img src={s.photoUrl} alt="" referrerPolicy="no-referrer" />}
                  <span>{s.shortName}</span>
                </Link>
              ))}
            </div>
            {[...rows, fitRow('luca'), fitRow('lipe')].map((r) => (
              <div key={r.label} className="cmp-row">
                <div className="cmp-label">{r.label}</div>
                <div className="cmp-values">
                  {list.map((s) => (
                    <div key={s.id} className="cmp-cell">
                      {r.render(s)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
