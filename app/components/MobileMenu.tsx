'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

// Phone-only menu (the desktop links hide below 820px). Opens a panel under the
// header; closes on a link tap, Escape, or a tap outside. Focus returns to the button.
const LINKS = [
  { href: '/#how', label: 'How it works' },
  { href: '/#seal', label: 'The Seal' },
  { href: '/#for', label: "Who it's for" },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#faq', label: 'FAQ' },
]

export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus() }
    }
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  // Close first, then scroll ourselves: hiding the panel in the same tap can
  // cancel the browser's own jump to the section.
  function go(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const id = href.split('#')[1]
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      history.replaceState(null, '', '#' + id)
    })
  }

  return (
    <div className="mmenu">
      <button
        ref={btn}
        type="button"
        className="mmenu__btn"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`mmenu__icon${open ? ' is-open' : ''}`} aria-hidden="true"><span /><span /></span>
        {open ? 'Close' : 'Menu'}
      </button>
      <div ref={panel} id="mobile-menu" className="mmenu__panel" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</Link></li>
            ))}
          </ul>
          <Link className="btn btn--primary mmenu__join" href="/#join" onClick={(e) => go(e, '/#join')}>Join the beta</Link>
        </nav>
      </div>
    </div>
  )
}
