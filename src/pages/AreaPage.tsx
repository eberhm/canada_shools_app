import { CATEGORY_META, DISTRICT_PICKS, HUB, KIDS, areas, getSchool, places } from '../data'
import type { PlaceCategory } from '../data/types'
import { travelLabel } from '../lib/geo'
import { placeUrl, streetViewUrl, view3dUrl } from '../lib/google'
import AppBar from '../components/AppBar'

const ORDER: PlaceCategory[] = ['rec', 'sport', 'shops', 'transit', 'nature', 'landmark']

export default function AreaPage() {
  const sands = getSchool(DISTRICT_PICKS.luca.schoolId)!
  const nds = getSchool(DISTRICT_PICKS.lipe.schoolId)!
  return (
    <>
    <AppBar title="The area" />
    <div className="page">
      <header className="page-head">
        <h1 className="large-title">The area</h1>
        <p className="muted lede">
          Delta is a city just south of Vancouver, split into three communities. The district's picks ({sands.shortName}{' '}
          for {KIDS.luca.name}, {nds.shortName} for {KIDS.lipe.name}) are both in North Delta, about 15 minutes apart on
          foot.
        </p>
      </header>

      {areas.map((a) => (
        <section key={a.id} className="card">
          <h2>{a.name}</h2>
          <p>{a.summary}</p>
          <p>
            <strong>🚆 To downtown Vancouver:</strong> {a.toVancouver}
          </p>
          {a.highlights.length > 0 && (
            <ul>
              {a.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <h2 className="section-title">Places worth knowing</h2>
      {ORDER.map((cat) => {
        const list = places.filter((p) => p.category === cat)
        if (!list.length) return null
        return (
          <section key={cat} className="card">
            <h3>
              {CATEGORY_META[cat].emoji} {CATEGORY_META[cat].label}
            </h3>
            <ul className="place-list">
              {list.map((p) => (
                <li key={p.id}>
                  <div>
                    <strong>{p.name}</strong>
                    <div className="small">{p.why}</div>
                    <div className="muted small">{travelLabel(p, HUB)} from the Sands / North Delta area</div>
                  </div>
                  <div className="place-links">
                    <a href={placeUrl(`${p.name}${p.address ? ', ' + p.address : ', Delta BC'}`)} target="_blank" rel="noreferrer">
                      Maps
                    </a>
                    <a href={view3dUrl(p)} target="_blank" rel="noreferrer">
                      3D view
                    </a>
                    <a href={streetViewUrl(p)} target="_blank" rel="noreferrer">
                      Street View
                    </a>
                    {p.website && (
                      <a href={p.website} target="_blank" rel="noreferrer">
                        Web
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
    </>
  )
}
