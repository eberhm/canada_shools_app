import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CATEGORY_META, DATA_AS_OF, DISTRICT_PICKS, HUB, KIDS, districtPickFor, getSchool, places, schools } from '../data'
import type { Kid } from '../data/types'
import { FitList } from '../components/Fit'
import GoogleButtons from '../components/GoogleButtons'
import { DOWNTOWN_VANCOUVER, mapEmbedUrl, streetViewEmbedUrl, view3dUrl } from '../lib/google'
import { distanceKm, formatKm, travelLabel } from '../lib/geo'
import { sizeBand } from '../lib/fit'
import { useLens } from '../lens'
import AppBar from '../components/AppBar'

const NP = <span className="muted">Not published</span>

function yn(v: boolean | null) {
  return v === null ? NP : v ? 'Yes' : 'No'
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function Tags({ items }: { items: string[] }) {
  if (!items.length) return NP
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t} className="tag">
          {t}
        </span>
      ))}
    </div>
  )
}

export default function SchoolPage() {
  const { id = '' } = useParams()
  const s = getSchool(id)
  const { lens, compare, toggleCompare } = useLens()
  const [view, setView] = useState<'map' | 'sat' | 'sv'>('sat')

  if (!s) {
    return (
      <>
        <AppBar title="Not found" back="/schools" backLabel="Schools" />
        <div className="page">
          <p>School not found.</p>
        </div>
      </>
    )
  }

  const picks = districtPickFor(s.id)
  const kidOrder: Kid[] = lens === 'lipe' ? ['lipe', 'luca'] : ['luca', 'lipe']
  const nearby = places
    .map((p) => ({ p, d: distanceKm(s, p) }))
    .filter((x) => x.d <= 2)
    .sort((a, b) => a.d - b.d)
    .slice(0, 10)
  const others = schools.filter((o) => o.id !== s.id)
  const query = `${s.name}, ${s.address}`
  const walkTargets = (['luca', 'lipe'] as Kid[])
    .map((k) => getSchool(DISTRICT_PICKS[k].schoolId)!)
    .filter((t) => t.id !== s.id)
    .map((t) => ({ label: `Walk to ${t.shortName}`, to: { lat: t.lat, lng: t.lng }, mode: 'walking' as const }))

  return (
    <>
      <AppBar title={s.shortName} back backLabel="Back" overlay={!!s.photoUrl} />
      <header className={`hero ${s.photoUrl ? '' : 'no-img'}`}>
        {s.photoUrl && <img src={s.photoUrl} alt={s.name} className="hero-img" referrerPolicy="no-referrer" />}
        <div className="hero-text">
          <h1>{s.name}</h1>
          <div className="hero-sub">
            {s.area} · Grades {s.grades.replace(/^grades?\s*/i, '')} · {sizeBand(s.enrolment)} school
          </div>
          {s.photoCredit && <div className="credit">Photo: {s.photoCredit}</div>}
        </div>
      </header>
    <div className="page school-page">
      <div className="action-row">
        <button className={`btn ${compare.includes(s.id) ? 'btn-primary' : ''}`} onClick={() => toggleCompare(s.id)}>
          {compare.includes(s.id) ? '✓ In compare' : '+ Compare'}
        </button>
        {s.website && (
          <a className="btn" href={s.website} target="_blank" rel="noreferrer">
            🌐 Website
          </a>
        )}
        <a className="btn" href={view3dUrl(s)} target="_blank" rel="noreferrer">
          🛰️ 3D view
        </a>
      </div>

      {picks.map((k) => (
        <div key={k} className="callout">
          <strong>
            ⭐ The district recommends this school for {KIDS[k].name}.
          </strong>
          <p>{DISTRICT_PICKS[k].why}</p>
        </div>
      ))}

      <p className="vibe">{s.vibe}</p>

      <div className="grid-2">
        {kidOrder.map((k) => (
          <FitList key={k} kid={k} school={s} />
        ))}
      </div>

      <section className="card">
        <h2>Key facts</h2>
        <dl className="facts">
          <Fact label="Students">
            {s.enrolment ? `~${s.enrolment.toLocaleString('en-CA')}${s.enrolmentYear ? ` (${s.enrolmentYear})` : ''}` : NP}
          </Fact>
          <Fact label="Grades">{s.grades}</Fact>
          <Fact label="International students">{s.internationalProgram ?? NP}</Fact>
          <Fact label="French immersion">{yn(s.frenchImmersion)}</Fact>
          <Fact label="School day">{s.hours ?? NP}</Fact>
          <Fact label="Fraser Institute rating">
            {s.fraser.rating !== null ? (
              <>
                {s.fraser.rating}/10{s.fraser.rank ? ` · rank ${s.fraser.rank}` : ''}
                {s.fraser.year ? ` (${s.fraser.year})` : ''}
                <div className="muted small">Based on provincial exam results. It's only one data point.</div>
              </>
            ) : (
              NP
            )}
          </Fact>
          <Fact label="Address">{s.address}</Fact>
        </dl>
      </section>

      <section className="card">
        <h2>⚽ 🏀 Sports</h2>
        <dl className="facts">
          <Fact label="Soccer in PE">{yn(s.soccer.pe)}</Fact>
          <Fact label="Soccer team">{yn(s.soccer.team)}</Fact>
          {s.soccer.notes && <Fact label="Soccer notes">{s.soccer.notes}</Fact>}
          <Fact label="Basketball in PE">{yn(s.basketball.pe)}</Fact>
          <Fact label="Boys' basketball team">{yn(s.basketball.boysTeam)}</Fact>
          {s.basketball.notes && <Fact label="Basketball notes">{s.basketball.notes}</Fact>}
        </dl>
        <h3>All teams</h3>
        <Tags items={s.sportsTeams} />
      </section>

      <section className="card">
        <h2>💼 Business & economics</h2>
        <dl className="facts">
          <Fact label="Economics">{yn(s.business.economics)}</Fact>
          <Fact label="Entrepreneurship">{yn(s.business.entrepreneurship)}</Fact>
          {s.business.notes && <Fact label="Notes">{s.business.notes}</Fact>}
        </dl>
        {s.business.otherCourses.length > 0 && (
          <>
            <h3>Other business courses</h3>
            <Tags items={s.business.otherCourses} />
          </>
        )}
      </section>

      <section className="card">
        <h2>🎓 Programs & academies</h2>
        <Tags items={s.academies} />
        <h3>Electives worth a look</h3>
        <Tags items={s.electivesHighlights} />
        {s.clubs.length > 0 && (
          <>
            <h3>Clubs</h3>
            <Tags items={s.clubs} />
          </>
        )}
      </section>

      <div className="grid-2">
        <section className="card pros">
          <h2>👍 Pros</h2>
          <ul>
            {s.pros.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
        <section className="card cons">
          <h2>👎 Cons</h2>
          <ul>
            {s.cons.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card">
        <h2>📍 Location</h2>
        <div className="embed">
          {view === 'sv' ? (
            <iframe key="sv" title="Street View" src={streetViewEmbedUrl(s)} loading="lazy" allowFullScreen />
          ) : (
            <iframe
              key={view}
              title={`Map of ${s.name}`}
              src={mapEmbedUrl({ ...s, query }, view === 'sat' ? 16 : 15, view === 'sat')}
              loading="lazy"
              allowFullScreen
            />
          )}
        </div>
        <div className="segmented small-seg">
          <button aria-selected={view === 'sat'} onClick={() => setView('sat')}>
            Satellite
          </button>
          <button aria-selected={view === 'map'} onClick={() => setView('map')}>
            Map
          </button>
          <button aria-selected={view === 'sv'} onClick={() => setView('sv')}>
            Street View
          </button>
        </div>
        <p className="muted small">For the tilted 3D view, tap 🛰️ 3D view. It opens Google Maps.</p>
        <GoogleButtons
          point={s}
          query={query}
          directionsTo={[
            ...walkTargets,
            { label: 'Transit to downtown Vancouver', to: DOWNTOWN_VANCOUVER, mode: 'transit' },
          ]}
        />

        <h3>Distance to the other schools</h3>
        <ul className="dist-list">
          {others
            .map((o) => ({ o, d: distanceKm(s, o) }))
            .sort((a, b) => a.d - b.d)
            .map(({ o, d }) => (
              <li key={o.id}>
                <Link to={`/schools/${o.id}`}>{o.shortName}</Link>
                <span className="muted">
                  {formatKm(d)} · {travelLabel(s, o)}
                </span>
              </li>
            ))}
        </ul>

        <h3>Nearby places</h3>
        {nearby.length === 0 ? (
          <p className="muted small">Nothing on our list within 2 km. {travelLabel(s, HUB)} to the North Delta area.</p>
        ) : (
          <ul className="dist-list">
            {nearby.map(({ p, d }) => (
              <li key={p.id}>
                <span>
                  {CATEGORY_META[p.category].emoji} {p.name}
                </span>
                <span className="muted">
                  {formatKm(d)} · {travelLabel(s, p)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <h2>🔗 Links & sources</h2>
        <div className="btn-row">
          {s.website && (
            <a className="btn" href={s.website} target="_blank" rel="noreferrer">
              School website
            </a>
          )}
          <a className="btn" href={s.districtPage} target="_blank" rel="noreferrer">
            District page
          </a>
        </div>
        <details>
          <summary className="small">Sources ({s.sources.length}) · data as of {DATA_AS_OF}</summary>
          <ul className="sources small">
            {s.sources.map((u) => (
              <li key={u}>
                {u.startsWith('http') ? (
                  <a href={u} target="_blank" rel="noreferrer">
                    {u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 80)}
                  </a>
                ) : (
                  u
                )}
              </li>
            ))}
          </ul>
        </details>
      </section>
    </div>
    </>
  )
}
