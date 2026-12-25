// Keyless Google Maps URLs (Maps URLs API + classic embed). No API key needed.
import type { LatLng } from './geo'

const ll = (p: LatLng) => `${p.lat},${p.lng}`

/** Iframe-embeddable map centred on a place. */
export function mapEmbedUrl(p: LatLng & { query?: string }, zoom = 16, satellite = false): string {
  // Satellite: no query, so Google shows the clean aerial view without its place card.
  if (satellite) return `https://maps.google.com/maps?ll=${ll(p)}&z=${zoom}&t=k&output=embed`
  const q = p.query ? encodeURIComponent(p.query) : ll(p)
  return `https://maps.google.com/maps?q=${q}&ll=${ll(p)}&z=${zoom}&output=embed`
}

/**
 * Opens Google Maps in tilted 3D satellite view looking AT a spot.
 * In these URLs the @lat,lng is the camera position, not the target: with a tilt the camera
 * looks ahead of where it stands. So we step the camera back from the target by
 * altitude × tan(tilt), opposite to the heading, so the target lands in the middle of the view.
 * @-params: altitude m (a), field of view (y), heading (h), tilt (t). data=!3m1!1e3 = satellite.
 */
export function view3dUrl(p: LatLng, heading = 20, tilt = 55, altitude = 350): string {
  const back = altitude * Math.tan((tilt * Math.PI) / 180) // metres between camera and target, on the ground
  const h = (heading * Math.PI) / 180
  const lat = p.lat - (back * Math.cos(h)) / 111_320
  const lng = p.lng - (back * Math.sin(h)) / (111_320 * Math.cos((p.lat * Math.PI) / 180))
  return `https://www.google.com/maps/@${lat.toFixed(6)},${lng.toFixed(6)},${altitude}a,35y,${heading}h,${tilt}t/data=!3m1!1e3`
}

/** Opens the place in Google Maps (search by name+address gets reviews/photos). */
export function placeUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

export type TravelMode = 'walking' | 'transit' | 'driving' | 'bicycling'

export function directionsUrl(from: LatLng | string, to: LatLng | string, mode: TravelMode): string {
  const enc = (x: LatLng | string) => encodeURIComponent(typeof x === 'string' ? x : ll(x))
  return `https://www.google.com/maps/dir/?api=1&origin=${enc(from)}&destination=${enc(to)}&travelmode=${mode}`
}

export const DOWNTOWN_VANCOUVER = 'Waterfront Station, Vancouver, BC'
