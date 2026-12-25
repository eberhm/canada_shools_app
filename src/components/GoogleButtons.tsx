import type { LatLng } from '../lib/geo'
import { directionsUrl, placeUrl, streetViewUrl, view3dUrl, type TravelMode } from '../lib/google'

interface Props {
  point: LatLng
  query: string
  compact?: boolean
  directionsTo?: { label: string; to: LatLng | string; mode: TravelMode }[]
}

export default function GoogleButtons({ point, query, compact, directionsTo = [] }: Props) {
  return (
    <div className={compact ? 'btn-row compact' : 'btn-row'}>
      <a className="btn" href={view3dUrl(point)} target="_blank" rel="noreferrer">
        🛰️ 3D view
      </a>
      <a className="btn" href={streetViewUrl(point)} target="_blank" rel="noreferrer">
        👀 Street View
      </a>
      <a className="btn" href={placeUrl(query)} target="_blank" rel="noreferrer">
        📍 Google Maps
      </a>
      {directionsTo.map((d) => (
        <a key={d.label} className="btn" href={directionsUrl(point, d.to, d.mode)} target="_blank" rel="noreferrer">
          {d.mode === 'walking' ? '🚶' : d.mode === 'transit' ? '🚌' : '🚗'} {d.label}
        </a>
      ))}
    </div>
  )
}
