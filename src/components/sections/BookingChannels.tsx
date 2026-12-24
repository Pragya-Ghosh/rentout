import { bookingPlatforms } from '../../data/bookingPlatforms'
import { properties } from '../../data/properties'
import { site } from '../../data/site'
import { resolveLogo } from '../../lib/logos'
import type { BookingPlatform } from '../../types'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './BookingChannels.module.css'

function Logo({ platform }: { platform: BookingPlatform }) {
  const src = resolveLogo(platform.id)
  return (
    <span className={styles.logoBox}>
      {src ? (
        <img src={src} alt={platform.name} className={styles.logo} loading="lazy" />
      ) : (
        <span className={styles.wordmark}>{platform.name}</span>
      )}
    </span>
  )
}

function PlatformTile({ platform }: { platform: BookingPlatform }) {
  const links = properties.flatMap((p) => {
    const url = platform.listings[p.id]
    return url ? [{ id: p.id, name: p.name, url }] : []
  })

  if (links.length === 0) {
    return (
      <a
        className={`${styles.tile} ${styles.tileLink}`}
        href={platform.homeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Logo platform={platform} />
        <span className={styles.go} aria-hidden="true">
          <Icon name="arrow" size={16} />
        </span>
      </a>
    )
  }

  return (
    <div className={styles.tile}>
      <Logo platform={platform} />
      <ul className={styles.pills}>
        {links.map((link) => (
          <li key={link.id}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.name}
              <Icon name="arrow" size={14} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function BookingChannels() {
  return (
    <Section id="book" tone="cream">
      <SectionHeading
        eyebrow="Ways to book"
        title={
          <>
            Book <em>your way.</em>
          </>
        }
        lead="Choose the travel platform you already trust and search for us there."
      />

      <Reveal>
        <ul className={styles.grid}>
          {bookingPlatforms.map((platform) => (
            <li key={platform.id}>
              <PlatformTile platform={platform} />
            </li>
          ))}
        </ul>
        <p className={styles.fine}>
          Search &ldquo;{site.name}&rdquo; on any platform. Platform names and logos belong to
          their respective owners.
        </p>
      </Reveal>
    </Section>
  )
}