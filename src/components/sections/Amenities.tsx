import { amenities } from '../../data/content'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Amenities.module.css'

export function Amenities() {
  return (
    <Section id="amenities" tone="dark">
      <SectionHeading
        onDark
        eyebrow="A comfortable stay"
        title={
          <>
            Space for the way <em>you travel.</em>
          </>
        }
        lead="Book the arrangement that suits your visit, from one room to a larger family or group stay."
      />
      <ul className={styles.grid}>
        {amenities.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 90} className={styles.item}>
              <span className={styles.icon}>
                <Icon name={item.icon} size={26} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
