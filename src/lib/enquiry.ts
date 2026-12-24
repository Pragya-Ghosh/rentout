import type { StayType } from '../types'
import { formatDate } from './format'

export interface EnquiryDraft {
  checkIn: string
  checkOut: string
  guests: number
  stayType: StayType
}

export const stayTypeLabels: Record<StayType, string> = {
  room: 'A single room',
  rooms: 'Multiple rooms',
  home: 'An entire home',
}

export function buildEnquiryMessage(draft: EnquiryDraft): string {
  const lines = ['Hello, please share availability and rates.']
  if (draft.checkIn) lines.push(`Check-in: ${formatDate(draft.checkIn)}`)
  if (draft.checkOut) lines.push(`Check-out: ${formatDate(draft.checkOut)}`)
  lines.push(`Guests: ${draft.guests}`)
  lines.push(`Looking for: ${stayTypeLabels[draft.stayType]}`)
  return lines.join('\n')
}
