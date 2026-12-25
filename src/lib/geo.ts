export interface LatLng {
  lat: number
  lng: number
}

/** Great-circle distance in km. */
export function distanceKm(a: LatLng, b: LatLng): number {
  const R = 6371
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** Rough walking time: straight line × 1.2 for streets, at 5 km/h. */
export function walkMinutes(a: LatLng, b: LatLng): number {
  return Math.round(((distanceKm(a, b) * 1.2) / 5) * 60)
}

/** Rough driving time: straight line × 1.4 at ~40 km/h average in town. */
export function driveMinutes(a: LatLng, b: LatLng): number {
  return Math.max(1, Math.round(((distanceKm(a, b) * 1.4) / 40) * 60))
}

export function formatKm(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`
}

/** Human-friendly "how far" label: walk if reasonable, otherwise drive. */
export function travelLabel(a: LatLng, b: LatLng): string {
  const w = walkMinutes(a, b)
  if (w <= 40) return `${w} min walk`
  return `${driveMinutes(a, b)} min drive`
}
