'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { nav, site } from '@/lib/site'
import { Logo } from './Logo'

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" aria-label="LocumStaff home" onClick={() => setOpen(false)}><Logo animate /></Link>
        <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a href={site.login}>Log in</a>
          <a className="btn btn-gold btn-small" href={site.register}>Register</a>
        </nav>
      </div>
    </header>
  )
}
