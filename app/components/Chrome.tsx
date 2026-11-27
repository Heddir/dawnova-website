import Link from 'next/link'
import { Logo } from './brand'
import { SETTINGS, whatsappLink } from '../site-config'
import MobileMenu from './MobileMenu'

export function Header() {
  return (
    <header className="header">
      <div className="wrap header__in">
        <Link href="/" className="header__brand" aria-label="Dawnova home">
          <Logo height={30} />
        </Link>
        <nav className="nav" aria-label="Main">
          <Link className="nav__link" href="/#how">How it works</Link>
          <Link className="nav__link" href="/#seal">The Seal</Link>
          <Link className="nav__link" href="/#for">Who it&apos;s for</Link>
          <Link className="nav__link" href="/#pricing">Pricing</Link>
          <Link className="nav__link" href="/#faq">FAQ</Link>
          <Link className="btn btn--primary btn--sm" href="/#join">Join the beta</Link>
          <MobileMenu />
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  const { socials } = SETTINGS
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Logo height={28} />
            <p className="muted" style={{ marginTop: 12 }}>Every sale, proven.</p>
          </div>
          <div>
            <h3>Product</h3>
            <ul>
              <li><Link href="/#how">How it works</Link></li>
              <li><Link href="/#seal">The Seal</Link></li>
              <li><Link href="/#for">Who it&apos;s for</Link></li>
              <li><Link href="/#pricing">Pricing</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3>Talk to us</h3>
            <ul>
              {SETTINGS.whatsappNumber && <li><a href={whatsappLink('Hello Dawnova')} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
              {SETTINGS.contactEmail && <li><a href={`mailto:${SETTINGS.contactEmail}`}>{SETTINGS.contactEmail}</a></li>}
              {socials.instagram && <li><a href={socials.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
              {socials.x && <li><a href={socials.x} target="_blank" rel="noopener noreferrer">X</a></li>}
              {socials.linkedin && <li><a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>© {year} Dawnova Technologies. Made in Nigeria.</span>
          <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  )
}
