import { messages, site } from '../../data/site'
import { whatsappLink } from '../../lib/whatsapp'
import { Icon } from '../ui/Icon'
import styles from './MobileActionBar.module.css'

/** Sticky call / WhatsApp bar, shown on phones and tablets only. */
export function MobileActionBar() {
  return (
    <div className={styles.bar} role="region" aria-label="Quick contact">
      <a className={styles.call} href={site.phoneHref}>
        <Icon name="phone" size={22} />
        Call
      </a>
      <a
        className={styles.whatsapp}
        href={whatsappLink(messages.availabilityAndRates)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="whatsapp" size={22} />
        WhatsApp
      </a>
    </div>
  )
}