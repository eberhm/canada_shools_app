import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HUB, KIDS, schools } from '../data'
import { fitScore } from '../lib/fit'
import { distanceKm } from '../lib/geo'
import SchoolCard from '../components/SchoolCard'
import AppBar from '../components/AppBar'
import { LensSwitch, useLens } from '../lens'

type Sort = 'fit' | 'distance' | 'size' | 'name'

const SORTS: { id: Sort; label: string }[] = [
  { id: 'fit', label: 'Best fit' },
  { id: 'distance', label: 'Closest' },
  { id: 'size', label: 'Smallest' },
  { id: 'name', label: 'A–Z' },
]

export default function SchoolsPage() {
  const { lens, compare, toggleCompare } = useLens()
  const [sort, setSort] = useState<Sort>('fit')
  const navigate = useNavigate()

  const sorted = useMemo(() => {
    const score = (id: string) => {
      const s = schools.find((x) => x.id === id)!
      return lens === 'both' ? fitScore('luca', s) + fitScore('lipe', s) : fitScore(lens, s)
    }
    return [...schools].sort((a, b) => {
      switch (sort) {
        case 'fit':
          return score(b.id) - score(a.id)
        case 'distance':
          return distanceKm(a, HUB) - distanceKm(b, HUB)
        case 'size':
          return (a.enrolment ?? 1e9) - (b.enrolment ?? 1e9)
        default:
          return a.shortName.localeCompare(b.shortName)
      }
    })
  }, [lens, sort])

  return (
    <>
      <AppBar title="Schools" />
      <div className="page">
        <h1 className="large-title">Schools</h1>
        <p className="muted lede">
          7 secondary schools in Delta, BC. You'll pick 3 for each brother.
          {lens !== 'both' && ` Showing fit for ${KIDS[lens].name}: ${KIDS[lens].wants.toLowerCase()}.`}
        </p>
        <LensSwitch />
        <div className="pill-row" role="radiogroup" aria-label="Sort">
          {SORTS.map((s) => (
            <button key={s.id} role="radio" aria-checked={sort === s.id} className={`pill ${sort === s.id ? 'on' : ''}`} onClick={() => setSort(s.id)}>
              {s.label}
            </button>
          ))}
        </div>

        <div className="legend small muted">
          <span className="chip chip-yes">✓ yes</span>
          <span className="chip chip-partial">~ partly</span>
          <span className="chip chip-no">✗ no</span>
          <span className="chip chip-unknown">? not published</span>
        </div>

        <div className="list">
          {sorted.map((s) => (
            <SchoolCard key={s.id} school={s} selectable selected={compare.includes(s.id)} onToggle={() => toggleCompare(s.id)} />
          ))}
        </div>
      </div>

      {compare.length >= 2 && (
        <button className="compare-bar" onClick={() => navigate('/compare')}>
          Compare {compare.length} schools →
        </button>
      )}
    </>
  )
}
