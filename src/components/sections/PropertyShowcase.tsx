import { formatINR } from '../../lib/format'
import { whatsappLink } from '../../lib/whatsapp'
import type { Property, RatePair } from '../../types'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'
import { Reveal } from '../ui/Reveal'
import styles from './PropertyShowcase.module.css'

interface PropertyShowcaseProps {
  property: Property
  /** Mirrors the layout so consecutive homes alternate sides. */
  flipped?: boolean
}

function RateBlock({ title, rates }: { title: string; rates: RatePair }) {
  return (
    <div className={styles.rate}>
      <span className={styles.rateTitle}>{title}</span>
      <div className={styles.rateRow}>
        <div>
          <small>Weekday</small>
          <strong>{formatINR(rates.weekday)}</strong>
        </div>
        <div>
          <small>Weekend</small>
          <strong>{formatINR(rates.weekend)}</strong>
        </div>
      </div>
    </div>
  )
}

export function PropertyShowcase({ property, flipped }: PropertyShowcaseProps) {
  const { photos } = property
  return (
    <article className={[styles.showcase, flipped && styles.flipped].filter(Boolean).join(' ')}>
      <Reveal className={styles.gallery}>
        <div className={styles.primary}>
          <Photo name={photos.primary} alt={photos.primaryAlt} />
        </div>
        <div className={styles.secondary}>
          <Photo name={photos.secondary} alt={photos.secondaryAlt} />
        </div>
        <span className={styles.badge}>
          {property.houseNumber}
          <b>{property.plotCode}</b>
        </span>
      </Reveal>

      <Reveal className={styles.details} delay={120}>
        <p className={styles.tag}>
          {property.houseNumber} · {property.plotCode}
        </p>
        <h3 className={styles.name}>{property.name}</h3>
        <p className={styles.address}>
          <Icon name="pin" size={16} /> {property.address}
        </p>

        <dl className={styles.stats}>
          {property.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>

        <p className={styles.description}>{property.description}</p>

        <ul className={styles.features}>
          {property.features.map((feature) => (
            <li key={feature}>
              <Icon name="check" size={16} />
              {feature}
            </li>
          ))}
        </ul>

        <div className={styles.rates}>
          <RateBlock title="Double room" rates={property.rates.doubleRoom} />
          <RateBlock title="Entire home" rates={property.rates.entireHome} />
        </div>

        <Button href={whatsappLink(property.enquiryMessage)} variant="dark" icon="arrow">
          Enquire about {property.houseNumber.replace('House 0', 'House ')}
        </Button>
      </Reveal>
    </article>
  )
}
