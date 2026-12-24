import { useEffect, useState } from 'react'
import { navItems, site } from '../../data/site'
import { useScrolled } from '../../hooks/useScrolled'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { Icon } from '../ui/Icon'
import { Logo } from './Logo'
import styles from './Header.module.css'

export function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header className={[styles.header, solid && styles.solid].filter(Boolean).join(' ')}>
      <Container className={styles.bar}>
        <Logo light={!solid} />

        <nav className={styles.nav} aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button href="#book" variant={solid ? 'dark' : 'gold'} className={styles.cta}>
            Book Now
          </Button>
          <button
            type="button"
            className={styles.toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        className={[styles.drawer, open && styles.drawerOpen].filter(Boolean).join(' ')}
        hidden={!open}
      >
        <nav aria-label="Mobile">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <Button
          href="#book"
          variant="gold"
          className={styles.drawerCta}
          onClick={() => setOpen(false)}
        >
          Book Now
        </Button>
        <a className={styles.drawerPhone} href={site.phoneHref}>
          <Icon name="phone" size={18} /> {site.phoneDisplay}
        </a>
      </div>
    </header>
  )
}