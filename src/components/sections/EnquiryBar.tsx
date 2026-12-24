import { useState } from 'react'
import type { FormEvent } from 'react'
import { buildEnquiryMessage, stayTypeLabels } from '../../lib/enquiry'
import { todayISO } from '../../lib/format'
import { whatsappLink } from '../../lib/whatsapp'
import type { StayType } from '../../types'
import { Icon } from '../ui/Icon'
import styles from './EnquiryBar.module.css'

/**
 * Compose-and-send enquiry. No backend: it opens WhatsApp with a prefilled
 * message, matching how the owner already takes reservations.
 */
export function EnquiryBar() {
  const today = todayISO()
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [stayType, setStayType] = useState<StayType>('room')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const message = buildEnquiryMessage({ checkIn, checkOut, guests, stayType })
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className={styles.bar} onSubmit={onSubmit} aria-label="Check availability">
      <label className={styles.field}>
        <span>Check-in</span>
        <input
          type="date"
          min={today}
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value)
            if (checkOut && e.target.value > checkOut) setCheckOut('')
          }}
        />
      </label>
      <label className={styles.field}>
        <span>Check-out</span>
        <input
          type="date"
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </label>
      <label className={styles.field}>
        <span>Guests</span>
        <input
          type="number"
          min={1}
          max={99}
          inputMode="numeric"
          value={guests}
          onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
        />
      </label>
      <label className={styles.field}>
        <span>Stay</span>
        <select value={stayType} onChange={(e) => setStayType(e.target.value as StayType)}>
          {(Object.keys(stayTypeLabels) as StayType[]).map((key) => (
            <option key={key} value={key}>
              {stayTypeLabels[key]}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className={styles.submit}>
        <Icon name="whatsapp" size={20} />
        Check availability on WhatsApp
      </button>
    </form>
  )
}
