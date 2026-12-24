import { messages } from '../../data/site'
import { whatsappLink } from '../../lib/whatsapp'
import { Icon } from '../ui/Icon'
import styles from './WhatsAppFab.module.css'

/** Always-visible WhatsApp enquiry button, fixed to the bottom-right. Hidden on desktop. */
export function WhatsAppFab() {
  return (
    <a
      className={styles.fab}
      href={whatsappLink(messages.availabilityAndRates)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
    >
      <span className={styles.icon}>
        <Icon name="whatsapp" size={30} />
      </span>
    </a>
  )
}