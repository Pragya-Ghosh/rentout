import { navItems, site } from '../../data/site'
import { Container } from '../ui/Container'
import { Logo } from './Logo'
import styles from './Footer.module.css'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo light />
            <p>{site.location}</p>
          </div>
          <nav className={styles.links} aria-label="Footer">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className={styles.phone} href={site.phoneHref}>
            {site.phoneDisplay}
          </a>
        </div>
        <div className={styles.bottom}>
          <span>© {year} {site.name}</span>
          <span>{site.tagline}</span>
          <span>Owner-managed reservations · {site.phoneDisplay}</span>
        </div>
      </Container>
    </footer>
  )
}
