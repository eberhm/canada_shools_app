import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import { CATEGORY_META, DISTRICT_PICKS, HUB, getSchool, places, schools, districtPickFor, KIDS } from '../data'
import type { PlaceCategory, Place, School } from '../data/types'
import { formatKm, distanceKm, travelLabel, walkMinutes } from '../lib/geo'
import BottomSheet from '../components/BottomSheet'
import GoogleButtons from '../components/GoogleButtons'
import { FitChips } from '../components/Fit'
import { DistrictBadges } from '../components/SchoolCard'
import { useLens } from '../lens'
import { sizeBand } from '../lib/fit'

type Filter = PlaceCategory | 'school'
type Selected = { kind: 'school'; item: School } | { kind: 'place'; item: Place } | null

const ALL_FILTERS: Filter[] = ['school', 'rec', 'sport', 'shops', 'transit', 'nature', 'landmark']

function schoolIcon(s: School, highlight: boolean) {
  const pick = districtPickFor(s.id)
  const star = pick.length ? `<span class="pin-star">${pick.map((k) => KIDS[k].emoji).join('')}</span>` : ''
  return L.divIcon({
    className: '',
    html: `<div class="pin pin-school ${highlight ? 'pin-hl' : ''}"><span>🏫</span><b>${s.shortName}</b>${star}</div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  })
}

function placeIcon(p: Place) {
  const m = CATEGORY_META[p.category]
  return L.divIcon({
    className: '',
    html: `<div class="pin pin-place" style="--c:${m.color}">${m.emoji}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

function FitSchools() {
  const map = useMap()
  return (
    <button
      className="map-fab"
      onClick={() => map.fitBounds(L.latLngBounds(schools.map((s) => [s.lat, s.lng])), { padding: [40, 40] })}
      aria-label="Show all schools"
    >
      ⤢
    </button>
  )
}

export default function MapPage() {
  const [filters, setFilters] = useState<Set<Filter>>(() => new Set(['school', 'rec', 'sport', 'transit']))
  const [showPicks, setShowPicks] = useState(true)
  const [satellite, setSatellite] = useState(false)
  const [selected, setSelected] = useState<Selected>(null)
  const { lens } = useLens()

  const sands = getSchool(DISTRICT_PICKS.luca.schoolId)!
  const nds = getSchool(DISTRICT_PICKS.lipe.schoolId)!
  const bounds = useMemo(
    () => L.latLngBounds(schools.filter((s) => s.area === 'North Delta').map((s) => [s.lat, s.lng])),
    [],
  )

  const toggle = (f: Filter) =>
    setFilters((prev) => {
      const n = new Set(prev)
      if (n.has(f)) n.delete(f)
      else n.add(f)
      return n
    })

  const allOn = showPicks && ALL_FILTERS.every((f) => filters.has(f))

  const kids = lens === 'both' ? (['luca', 'lipe'] as const) : ([lens] as const)

  return (
    <div className="map-page">
      <MapContainer bounds={bounds} boundsOptions={{ padding: [40, 40] }} className="map" zoomControl={false}>
        {satellite ? (
          <>
            <TileLayer
              key="sat"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              attribution="Imagery &copy; Esri"
              maxZoom={19}
            />
            <TileLayer
              key="sat-labels"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}"
              maxZoom={19}
            />
          </>
        ) : (
          <TileLayer
            key="osm"
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            maxZoom={19}
          />
        )}
        <FitSchools />
        {showPicks && (
          <Polyline
            positions={[
              [sands.lat, sands.lng],
              [nds.lat, nds.lng],
            ]}
            pathOptions={{ color: '#e63946', weight: 4, dashArray: '6 8' }}
          />
        )}
        {filters.has('school') &&
          schools.map((s) => (
            <Marker
              key={s.id}
              position={[s.lat, s.lng]}
              icon={schoolIcon(s, showPicks && districtPickFor(s.id).length > 0)}
              zIndexOffset={1000}
              eventHandlers={{ click: () => setSelected({ kind: 'school', item: s }) }}
            />
          ))}
        {places
          .filter((p) => filters.has(p.category))
          .map((p) => (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={placeIcon(p)}
              eventHandlers={{ click: () => setSelected({ kind: 'place', item: p }) }}
            />
          ))}
      </MapContainer>

      <div className="map-filters">
        <button
          className={`fchip fchip-all ${allOn ? 'on' : ''}`}
          aria-pressed={allOn}
          onClick={() => {
            // Tapping "All" when everything is on goes back to just the schools.
            setFilters(new Set(allOn ? ['school'] : ALL_FILTERS))
            setShowPicks(!allOn)
          }}
        >
          {allOn ? '✓ All' : 'Select all'}
        </button>
        <button className={`fchip ${showPicks ? 'on' : ''}`} onClick={() => setShowPicks((v) => !v)}>
          ⭐ District picks
        </button>
        {ALL_FILTERS.map((f) => (
          <button
            key={f}
            className={`fchip ${filters.has(f) ? 'on' : ''}`}
            style={{ '--c': CATEGORY_META[f].color } as React.CSSProperties}
            onClick={() => toggle(f)}
          >
            {CATEGORY_META[f].emoji} {CATEGORY_META[f].label}
          </button>
        ))}
      </div>

      {showPicks && !selected && (
        <div className="walk-card">
          <strong>
            ⚽ {sands.shortName} ↔ 🏀 {nds.shortName}
          </strong>
          <span className="muted small">
            🚶 ~{walkMinutes(sands, nds)} min walk · {formatKm(distanceKm(sands, nds))}
          </span>
        </div>
      )}

      <button
        className={`map-fab layer-fab ${satellite ? 'on' : ''}`}
        onClick={() => setSatellite((v) => !v)}
        aria-label={satellite ? 'Show street map' : 'Show satellite'}
      >
        {satellite ? '🗺️' : '🛰️'}
      </button>

      <BottomSheet open={!!selected} onClose={() => setSelected(null)}>
        {selected?.kind === 'school' && (
          <div>
            <h2 className="sheet-title">{selected.item.name}</h2>
            <div className="muted small">
              {selected.item.address} · {selected.item.area} · {sizeBand(selected.item.enrolment)} school
            </div>
            <div className="badges">
              <DistrictBadges schoolId={selected.item.id} />
            </div>
            {kids.map((k) => (
              <FitChips key={k} kid={k} school={selected.item} />
            ))}
            <Link className="btn btn-primary block" to={`/schools/${selected.item.id}`}>
              View school →
            </Link>
            <GoogleButtons compact point={selected.item} query={`${selected.item.name}, ${selected.item.address}`} />
          </div>
        )}
        {selected?.kind === 'place' && (
          <div>
            <h2 className="sheet-title">
              {CATEGORY_META[selected.item.category].emoji} {selected.item.name}
            </h2>
            {selected.item.address && <div className="muted small">{selected.item.address}</div>}
            <p>{selected.item.why}</p>
            <div className="muted small">{travelLabel(selected.item, HUB)} from the Sands / North Delta area</div>
            {selected.item.website && (
              <a className="btn block" href={selected.item.website} target="_blank" rel="noreferrer">
                🌐 Website
              </a>
            )}
            <GoogleButtons
              compact
              point={selected.item}
              query={`${selected.item.name}${selected.item.address ? ', ' + selected.item.address : ', Delta BC'}`}
            />
          </div>
        )}
      </BottomSheet>
    </div>
  )
}
