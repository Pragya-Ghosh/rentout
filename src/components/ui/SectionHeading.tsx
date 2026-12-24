import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  lead?: string
  align?: 'center' | 'left'
  onDark?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  onDark,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={[styles.head, styles[align], onDark && styles.onDark]
        .filter(Boolean)
        .join(' ')}
    >
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </Reveal>
  )
}
