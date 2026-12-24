import type { ReactNode } from 'react'
import { Container } from './Container'
import styles from './Section.module.css'

type Tone = 'paper' | 'cream' | 'dark'

interface SectionProps {
  id?: string
  tone?: Tone
  children: ReactNode
  className?: string
}

export function Section({ id, tone = 'paper', children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={[styles.section, styles[tone], className].filter(Boolean).join(' ')}
    >
      <Container>{children}</Container>
    </section>
  )
}
