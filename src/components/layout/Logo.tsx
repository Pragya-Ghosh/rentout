import { site } from '../../data/site'
import styles from './Logo.module.css'

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <a
      href="#top"
      className={[styles.logo, light && styles.light, className].filter(Boolean).join(' ')}
      aria-label={`${site.name} — home`}
    >
      <span className={styles.mark} aria-hidden="true">
        K
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{site.name}</span>
        <span className={styles.tag}>{site.tagline}</span>
      </span>
    </a>
  )
}
