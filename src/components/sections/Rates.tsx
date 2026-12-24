import { properties, ratesDisclaimer } from '../../data/properties'
import { formatINR } from '../../lib/format'
import type { RatePair } from '../../types'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Rates.module.css'

function RateRow({ label, rates }: { label: string; rates: RatePair }) {
  return (
    <div className={styles.row}>
      <dt>{label}</dt>
      <dd>
        <span>
          <small>Weekday</small>
          <strong>{formatINR(rates.weekday)}</strong>
        </span>
        <span>
          <small>Weekend</small>
          <strong>{formatINR(rates.weekend)}</strong>
        </span>
      </dd>
    </div>
  )
}

export function Rates() {
  return (
    <Section id="rates">
      <SectionHeading
        eyebrow="Tariff"
        title={
          <>
            Rates at <em>a glance.</em>
          </>
        }
        lead="Starting tariffs for each home, by weekday and weekend."
      />
      <div className={styles.grid}>
        {properties.map((p, i) => (
          <Reveal key={p.id} delay={i * 100} className={styles.card}>
            <header>
              <h3>{p.name}</h3>
              <span>{p.plotCode}</span>
            </header>
            <dl>
              <RateRow label="Double room" rates={p.rates.doubleRoom} />
              <RateRow label="Entire home" rates={p.rates.entireHome} />
            </dl>
          </Reveal>
        ))}
      </div>
      <p className={styles.note}>{ratesDisclaimer}</p>
    </Section>
  )
}