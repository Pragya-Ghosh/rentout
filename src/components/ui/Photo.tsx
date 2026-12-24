import { resolveImage } from '../../lib/images'
import { Icon } from './Icon'
import styles from './Photo.module.css'

interface PhotoProps {
  /** Base file name in src/assets/images, extension optional */
  name: string
  alt: string
  className?: string
  priority?: boolean
}

export function Photo({ name, alt, className, priority }: PhotoProps) {
  const src = resolveImage(name)
  const cls = [styles.photo, className].filter(Boolean).join(' ')

  if (!src) {
    return (
      <div className={`${cls} ${styles.placeholder}`} role="img" aria-label={alt}>
        <Icon name="home" size={34} />
        {import.meta.env.DEV && (
          <span className={styles.hint}>Add src/assets/images/{name}.jpg</span>
        )}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cls}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...(priority ? { fetchPriority: 'high' as const } : {})}
    />
  )
}
