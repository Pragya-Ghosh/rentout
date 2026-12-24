import { guestInfo } from '../../data/content'
import { messages } from '../../data/site'
import { whatsappLink } from '../../lib/whatsapp'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import type { IconName } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './GuestInfo.module.css'

const scheduleIcons: Record<string, IconName> = {
  'Check-in': 'key',
  'Check-out': 'clock',
  Food: 'kitchen',
}

export function GuestInfo() {
  return (
    <Section id="stay">
      <SectionHeading
        eyebrow="Before you arrive"
        title={
          <>
            Guest <em>information.</em>
          </>
        }
        lead="Simple details to help you plan your visit."
      />
      <div className={styles.grid}>
        <Reveal className={styles.panel}>
          <h3>Check-in &amp; check-out</h3>
          <ul className={styles.schedule}>
            {guestInfo.schedule.map((row) => (
              <li key={row.label}>
                <span className={styles.rowIcon}>
                  <Icon name={scheduleIcons[row.label]} size={20} />
                </span>
                <span className={styles.rowLabel}>{row.label}</span>
                <strong>{row.value}</strong>
              </li>
            ))}
          </ul>
          <p className={styles.note}>{guestInfo.kitchenNote}</p>
        </Reveal>

        <Reveal className={`${styles.panel} ${styles.booking}`} delay={120}>
          <h3>Booking arrangements</h3>
          {guestInfo.booking.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Button href={whatsappLink(messages.availability)} variant="gold" icon="arrow">
            Ask about availability
          </Button>
        </Reveal>
      </div>
    </Section>
  )
}
