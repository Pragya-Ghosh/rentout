import { facts } from '../../data/content'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import styles from './FactsBar.module.css'

export function FactsBar() {
  return (
    <div className={styles.facts}>
      <Container>
        <dl className={styles.grid}>
          {facts.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 80} className={styles.fact}>
              <dt className={styles.value}>{fact.value}</dt>
              <dd className={styles.label}>{fact.label}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </div>
  )
}
