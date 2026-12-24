import type { NavItem } from '../types'

export const site = {
  name: 'Kalyani Grand Stays',
  tagline: 'Comfort · Space · Togetherness',
  description:
    'Kalyani Grand Stays offers premium rooms and spacious group accommodation in Kalyani, Nadia, West Bengal.',
  location: 'Kalyani, Nadia, West Bengal, India',
  phoneDisplay: '+91 88026 59425',
  phoneHref: 'tel:+918802659425',
  whatsappNumber: '918802659425',
  checkIn: '12:00 noon',
  checkOut: '11:00 AM',
  checkInShort: '12 noon',
  checkOutShort: '11 AM',
} as const

export const navItems: NavItem[] = [
  { label: 'Our Homes', href: '#properties' },
  { label: 'Facilities', href: '#amenities' },
  { label: 'Rates', href: '#rates' },
]

export const messages = {
  general: 'Hello, I would like to enquire about Kalyani Grand Stays',
  availability: 'Hello, I would like to check availability.',
  availabilityAndRates: 'Hello, please share availability and rates.',
  reservations:
    'Hello, I would like to enquire about Kalyani Grand Stays. My dates are:',
} as const