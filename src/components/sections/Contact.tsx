import { messages, site } from '../../data/site'
import { whatsappLink } from '../../lib/whatsapp'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <Container>
        <Reveal className={styles.inner}>
          <p className={styles.eyebrow}>Plan your Kalyani stay</p>
          <h2 className={styles.title}>
            Let&rsquo;s arrange <em>your stay.</em>
          </h2>
          <p className={styles.lede}>
            Tell us your dates, number of guests and whether you need one room, multiple rooms
            or the entire home.
          </p>
          <a className={styles.phone} href={site.phoneHref}>
            <Icon name="phone" size={26} />
            {site.phoneDisplay}
          </a>
          <div>
            <Button href={whatsappLink(messages.reservations)} variant="gold" icon="whatsapp">
              WhatsApp for reservations
            </Button>
          </div>
          <p className={styles.location}>
            <Icon name="pin" size={16} /> {site.location}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
