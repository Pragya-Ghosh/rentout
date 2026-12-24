import { messages } from '../../data/site'
import { whatsappLink } from '../../lib/whatsapp'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'
import { EnquiryBar } from './EnquiryBar'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true">
        <Photo name="house1-exterior" alt="" priority />
      </div>
      <div className={styles.veil} aria-hidden="true" />

      <Container className={styles.content}>
        <p className={styles.eyebrow}>
          <Icon name="pin" size={16} /> Premium stays · Kalyani, West Bengal
        </p>
        <h1 className={styles.title}>
          Room to relax.
          <br />
          <em>Space to come together.</em>
        </h1>
        <p className={styles.lede}>
          Discover spacious independent homes in Kalyani, suitable for family visits, group
          stays, wedding guests and longer visits. Book a room, several rooms or an entire
          home.
        </p>
        <div className={styles.actions}>
          <Button href="#properties" icon="arrow">
            Explore our homes
          </Button>
          <Button href={whatsappLink(messages.availabilityAndRates)} variant="outline">
            Check availability on WhatsApp
          </Button>
        </div>
      </Container>

      <Container className={styles.enquiry}>
        <EnquiryBar />
      </Container>
    </section>
  )
}
