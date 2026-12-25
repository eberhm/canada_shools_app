import type { AreaInfo, Kid, Place, PlaceCategory, School } from './types'
import schoolsJson from './schools.json'
import placesJson from './places.json'

export const schools = schoolsJson as School[]
export const places = (placesJson as { places: Place[] }).places
export const areas = (placesJson as { areas: AreaInfo[] }).areas

export const DATA_AS_OF = 'December 2026'

export const KIDS: Record<Kid, { name: string; emoji: string; wants: string }> = {
  luca: { name: 'Luca', emoji: '⚽', wants: 'Soccer + business / economics' },
  lipe: { name: 'Lipe', emoji: '🏀', wants: 'Basketball + close-knit, social school' },
}

/** What the Delta School District recommended (via Newlink, Dec 2026). */
export const DISTRICT_PICKS: Record<Kid, { schoolId: string; why: string }> = {
  luca: {
    schoolId: 'sands',
    why: 'PE with soccer, a school soccer team and business courses like Entrepreneurship. No Economics, but Luca could also join a community soccer club.',
  },
  lipe: {
    schoolId: 'north-delta',
    why: 'Close-knit, social and sporty atmosphere, basketball PE classes and a boys’ basketball team.',
  },
}

export function districtPickFor(schoolId: string): Kid[] {
  return (Object.keys(DISTRICT_PICKS) as Kid[]).filter((k) => DISTRICT_PICKS[k].schoolId === schoolId)
}

export function getSchool(id: string): School | undefined {
  return schools.find((s) => s.id === id)
}

/** Midpoint between Sands and North Delta — "where the brothers would live". */
export const HUB = (() => {
  const a = schoolsJson.find((s) => s.id === 'sands')!
  const b = schoolsJson.find((s) => s.id === 'north-delta')!
  return { lat: (a.lat + b.lat) / 2, lng: (a.lng + b.lng) / 2 }
})()

export const CATEGORY_META: Record<PlaceCategory | 'school', { label: string; color: string; emoji: string }> = {
  school: { label: 'Schools', color: '#0f5c4d', emoji: '🏫' },
  rec: { label: 'Rec centres', color: '#e76f51', emoji: '🏊' },
  sport: { label: 'Sport', color: '#2a9d8f', emoji: '⚽' },
  shops: { label: 'Shops & food', color: '#9b5de5', emoji: '🛍️' },
  transit: { label: 'Transit', color: '#277da1', emoji: '🚆' },
  nature: { label: 'Nature', color: '#52b788', emoji: '🌲' },
  landmark: { label: 'Landmarks', color: '#6c757d', emoji: '📍' },
}
