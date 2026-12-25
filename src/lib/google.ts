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
 * Opens Google Maps in tilted 3D satellite view over a spot.
 * @-params: altitude (a), field of view (y), heading (h), tilt (t). data=!3m1!1e3 = satellite.
 */
export function view3dUrl(p: LatLng, heading = 20): string {
  return `https://www.google.com/maps/@${p.lat},${p.lng},300a,35y,${heading}h,60t/data=!3m1!1e3`
}

/** Unofficial iframe-embeddable Street View. May not load everywhere — always offer the link too. */
export function streetViewEmbedUrl(p: LatLng): string {
  return `https://www.google.com/maps?layer=c&cbll=${ll(p)}&cbp=11,0,0,0,0&output=svembed`
}

/** Opens Street View in the Google Maps app / site. */
export function streetViewUrl(p: LatLng): string {
  return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${ll(p)}`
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
