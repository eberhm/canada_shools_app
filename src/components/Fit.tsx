import type { Kid, School } from '../data/types'
import { KIDS } from '../data'
import { fitFor, type FitStatus } from '../lib/fit'

const icon: Record<FitStatus, string> = { yes: '✓', partial: '~', no: '✗', unknown: '?' }

export function StatusDot({ status }: { status: FitStatus }) {
  return (
    <span className={`dot dot-${status}`} aria-label={status}>
      {icon[status]}
    </span>
  )
}

/** Compact one-line chips for cards. */
export function FitChips({ kid, school }: { kid: Kid; school: School }) {
  return (
    <div className="fit-chips">
      <span className="fit-kid">{KIDS[kid].emoji}</span>
      {fitFor(kid, school).map((c) => (
        <span key={c.label} className={`chip chip-${c.status}`} title={c.detail}>
          {icon[c.status]} {c.label}
        </span>
      ))}
    </div>
  )
}

/** Full breakdown for the school page. */
export function FitList({ kid, school }: { kid: Kid; school: School }) {
  const summary = kid === 'luca' ? school.fitLuca : school.fitLipe
  return (
    <section className="card fit-card">
      <h3>
        {KIDS[kid].emoji} Fit for {KIDS[kid].name}
      </h3>
      <p className="muted small">{KIDS[kid].wants}</p>
      <ul className="fit-list">
        {fitFor(kid, school).map((c) => (
          <li key={c.label}>
            <StatusDot status={c.status} />
            <div>
              <strong>{c.label}</strong>
              {c.detail && <div className="muted small">{c.detail}</div>}
            </div>
          </li>
        ))}
      </ul>
      {summary && <p className="fit-summary">{summary}</p>}
    </section>
  )
}
