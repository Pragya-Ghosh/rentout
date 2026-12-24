import { properties, ratesDisclaimer } from '../../data/properties'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import { PropertyShowcase } from './PropertyShowcase'
import styles from './Properties.module.css'

export function Properties() {
  return (
    <Section id="properties">
      <SectionHeading
        eyebrow="Find your stay"
        title={
          <>
            Two homes. <em>More ways to stay.</em>
          </>
        }
        lead="Choose an individual double room, reserve multiple rooms for your group, or enquire about exclusive use of an entire property."
      />
      {properties.map((property, i) => (
        <PropertyShowcase key={property.id} property={property} flipped={i % 2 === 1} />
      ))}
      <p className={styles.note}>{ratesDisclaimer}</p>
    </Section>
  )
}
