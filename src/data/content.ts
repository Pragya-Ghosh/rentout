import type { Amenity, Fact } from '../types'
import { site } from './site'
import { totalBedrooms } from './properties'

export const facts: Fact[] = [
  { value: String(totalBedrooms), label: 'Bedrooms across two homes' },
  { value: 'Flexible', label: 'Room or whole-home stays' },
  { value: site.checkInShort, label: 'Check-in' },
  { value: site.checkOutShort, label: 'Check-out' },
]

export const amenities: Amenity[] = [
  {
    icon: 'bed',
    title: 'Double-bed rooms',
    description: 'Room options for couples and families',
  },
  {
    icon: 'kitchen',
    title: 'Kitchen access',
    description: 'Guests may prepare their own meals',
  },
  {
    icon: 'group',
    title: 'Group bookings',
    description: 'Reserve multiple rooms together',
  },
  {
    icon: 'home',
    title: 'Whole-home stays',
    description: 'Enquire for exclusive use',
  },
]

export const guestInfo = {
  schedule: [
    { label: 'Check-in', value: site.checkIn },
    { label: 'Check-out', value: site.checkOut },
    { label: 'Food', value: 'Guest kitchen access' },
  ],
  kitchenNote:
    'Kitchen users are requested to clean the cooking area and utensils after use. Please confirm the facilities available in your selected room/property before booking.',
  booking: [
    'Individual rooms, multiple rooms and entire-property bookings are available by enquiry, subject to dates and room availability.',
    'Guests will be asked to provide valid identification at check-in and follow the house rules. Please confirm the exact occupancy and bathroom arrangement when enquiring.',
  ],
}
