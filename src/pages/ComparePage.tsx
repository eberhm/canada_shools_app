import { useEffect, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { HUB, KIDS, districtPickFor, getSchool, schools } from '../data'
import type { Kid, School } from '../data/types'
import { fitFor, sizeBand } from '../lib/fit'
import { travelLabel } from '../lib/geo'
import { StatusDot } from '../components/Fit'
import AppBar from '../components/AppBar'
import { useLens } from '../lens'

const yn = (v: boolean | null) => (v === null ? '?' : v ? '✓' : '✗')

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
    { label: 'To Sands / ND area', render: (s) => travelLabel(s, HUB) },
    { label: 'Soccer PE / team', render: (s) => `${yn(s.soccer.pe)} / ${yn(s.soccer.team)}` },
    { label: 'Basketball PE / boys’ team', render: (s) => `${yn(s.basketball.pe)} / ${yn(s.basketball.boysTeam)}` },
    { label: 'Economics', render: (s) => yn(s.business.economics) },
    { label: 'Entrepreneurship', render: (s) => yn(s.business.entrepreneurship) },
    { label: 'International students', render: (s) => s.internationalProgram?.split('.')[0] ?? '?' },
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
          <div className="compare-scroll">
            <table className="compare">
              <thead>
                <tr>
                  <th />
                  {list.map((s) => (
                    <th key={s.id}>
                      <Link to={`/schools/${s.id}`}>{s.shortName}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...rows, fitRow('luca'), fitRow('lipe')].map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {list.map((s) => (
                      <td key={s.id}>{r.render(s)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
