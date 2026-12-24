import type { IconName } from '../components/ui/Icon'

export interface RatePair {
  weekday: number
  weekend: number
}

export interface PropertyStat {
  value: string
  label: string
}

export interface Property {
  id: string
  houseNumber: string
  plotCode: string
  name: string
  address: string
  stats: PropertyStat[]
  description: string
  features: string[]
  rates: {
    doubleRoom: RatePair
    entireHome: RatePair
  }
  /** File names (without folder) expected in src/assets/images */
  photos: {
    primary: string
    primaryAlt: string
    secondary: string
    secondaryAlt: string
  }
  enquiryMessage: string
}

export interface Fact {
  value: string
  label: string
}

export interface Amenity {
  icon: IconName
  title: string
  description: string
}

export interface NavItem {
  label: string
  href: string
}

export type StayType = 'room' | 'rooms' | 'home'

export interface BookingPlatform {
  id: string
  name: string
  homeUrl: string
  /** Your listing URL per property id (see data/properties.ts). Add them as you get them. */
  listings: Partial<Record<string, string>>
}