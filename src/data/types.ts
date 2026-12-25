export type Area = 'North Delta' | 'Ladner' | 'Tsawwassen'

export interface School {
  id: string
  name: string
  shortName: string
  address: string
  lat: number
  lng: number
  area: Area
  grades: string
  enrolment: number | null
  enrolmentYear: string | null
  internationalProgram: string | null
  frenchImmersion: boolean | null
  academies: string[]
  sportsTeams: string[]
  soccer: { pe: boolean | null; team: boolean | null; notes: string | null }
  basketball: { pe: boolean | null; boysTeam: boolean | null; notes: string | null }
  business: {
    economics: boolean | null
    entrepreneurship: boolean | null
    otherCourses: string[]
    notes: string | null
  }
  electivesHighlights: string[]
  clubs: string[]
  hours: string | null
  website: string | null
  districtPage: string
  photoUrl: string | null
  photoCredit: string | null
  fraser: { rating: number | null; rank: string | null; year: string | null }
  vibe: string
  pros: string[]
  cons: string[]
  fitLuca: string
  fitLipe: string
  sources: string[]
}

export type PlaceCategory = 'rec' | 'sport' | 'shops' | 'transit' | 'nature' | 'landmark'

export interface Place {
  id: string
  name: string
  category: PlaceCategory
  lat: number
  lng: number
  address: string | null
  why: string
  website: string | null
  source: string
}

export interface AreaInfo {
  id: string
  name: string
  summary: string
  toVancouver: string
  highlights: string[]
  sources: string[]
}

export type Kid = 'luca' | 'lipe'
