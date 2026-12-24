import type { BookingPlatform } from '../types'

/**
 * Paste your listing links into `listings`, keyed by property id
 * ('garden-villa' | 'grand-residence'). Platforms with no listing link yet
 * link to the platform's home page.
 *
 * `id` must match the logo file name in src/assets/logos (e.g. agoda.svg).
 * Order here is the order shown on the page.
 */
export const bookingPlatforms: BookingPlatform[] = [
  { id: 'agoda', name: 'Agoda', homeUrl: 'https://www.agoda.com', listings: {} },
  { id: 'booking', name: 'Booking.com', homeUrl: 'https://www.booking.com', listings: {} },
  { id: 'airbnb', name: 'Airbnb', homeUrl: 'https://www.airbnb.co.in', listings: {} },
  { id: 'makemytrip', name: 'MakeMyTrip', homeUrl: 'https://www.makemytrip.com', listings: {} },
  { id: 'cleartrip', name: 'Cleartrip', homeUrl: 'https://www.cleartrip.com', listings: {} },
  { id: 'easemytrip', name: 'EaseMyTrip', homeUrl: 'https://www.easemytrip.com', listings: {} },
  { id: 'trivago', name: 'trivago', homeUrl: 'https://www.trivago.in', listings: {} },
  { id: 'ixigo', name: 'ixigo', homeUrl: 'https://www.ixigo.com', listings: {} },
  { id: 'goibibo', name: 'Goibibo', homeUrl: 'https://www.goibibo.com', listings: {} },
]