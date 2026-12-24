import type { ReactNode } from 'react'
import { Icon } from './Icon'
import type { IconName } from './Icon'
import styles from './Button.module.css'

type Variant = 'gold' | 'dark' | 'outline' | 'outlineDark'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: Variant
  icon?: IconName
  external?: boolean
  className?: string
  onClick?: () => void
}

export function Button({
  href,
  children,
  variant = 'gold',
  icon,
  external,
  className,
  onClick,
}: ButtonProps) {
  const isExternal = external ?? /^https?:/.test(href)
  return (
    <a
      href={href}
      onClick={onClick}
      className={[styles.btn, styles[variant], className].filter(Boolean).join(' ')}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {icon && <Icon name={icon} size={18} />}
    </a>
  )
}