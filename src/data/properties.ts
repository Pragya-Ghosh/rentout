import type { Property } from '../types'

export const properties: Property[] = [
  {
    id: 'garden-villa',
    houseNumber: 'House 01',
    plotCode: 'A-8/525',
    name: 'The Garden Villa',
    address: 'A-8/525, Kalyani, Nadia, West Bengal, India',
    stats: [
      { value: '10', label: 'Bedrooms' },
      { value: '12', label: 'Bathrooms' },
      { value: '3', label: 'Modular kitchens' },
    ],
    description:
      'A large independent residence with furnished bedrooms, air-conditioning throughout, garden space and extensive parking. A practical choice for families, celebrations and larger groups.',
    features: [
      'Air-conditioning throughout',
      'Three modular kitchens',
      'Large garden',
      'Parking for up to 15 cars',
      'Individual-room and whole-house enquiries',
    ],
    rates: {
      doubleRoom: { weekday: 3999, weekend: 4499 },
      entireHome: { weekday: 32000, weekend: 36000 },
    },
    photos: {
      primary: 'house1-exterior',
      primaryAlt: 'Exterior of The Garden Villa',
      secondary: 'house1-bedroom',
      secondaryAlt: 'Furnished bedroom at The Garden Villa',
    },
    enquiryMessage: 'Hello, I am interested in The Garden Villa at A-8/525.',
  },
  {
    id: 'grand-residence',
    houseNumber: 'House 02',
    plotCode: 'B-4/422',
    name: 'The Grand Residence',
    address: 'B-4/422, Kalyani, Nadia, West Bengal, India',
    stats: [
      { value: '12', label: 'Bedrooms' },
      { value: '4', label: 'Bathrooms' },
      { value: 'Wi-Fi', label: 'Connectivity' },
    ],
    description:
      'A spacious multi-storey independent residence with large rooms, garden space and kitchen facilities. Suitable for families, visiting groups and guests who need flexible accommodation.',
    features: [
      'Air-conditioned rooms',
      'Wi-Fi',
      'Kitchen facilities',
      'Large garden',
      'Group accommodation; capacity to be confirmed at booking',
    ],
    rates: {
      doubleRoom: { weekday: 3499, weekend: 3999 },
      entireHome: { weekday: 29000, weekend: 33000 },
    },
    photos: {
      primary: 'house2-exterior',
      primaryAlt: 'Exterior of The Grand Residence',
      secondary: 'house2-room',
      secondaryAlt: 'Spacious room at The Grand Residence',
    },
    enquiryMessage: 'Hello, I am interested in The Grand Residence at B-4/422.',
  },
]

export const totalBedrooms = properties.reduce(
  (sum, p) => sum + Number(p.stats[0].value),
  0,
)

export const ratesDisclaimer =
  'Rates shown are proposed starting tariffs and are subject to date, availability, occupancy, applicable taxes and confirmation. Please enquire before making travel arrangements.'
