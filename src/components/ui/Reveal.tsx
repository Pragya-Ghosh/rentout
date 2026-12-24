import type { CSSProperties, ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'
import styles from './Reveal.module.css'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Stagger delay in milliseconds */
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties
  return (
    <div
      ref={ref}
      style={style}
      className={[styles.reveal, visible && styles.visible, className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}
