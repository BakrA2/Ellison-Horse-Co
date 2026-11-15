'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'

const navLinks = [
  { label: 'Memberships', href: '/#memberships' },
  { label: 'Lessons', href: '/#lessons' },
  { label: 'Photo Shoots', href: '/#photo-shoots' },
  { label: 'Creators', href: '/#creators' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Customer Photos', href: '/customer-photos' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8">
        <a href="/#top" aria-label="Ellison Horse Co. home">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden min-[1150px]:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/80 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://form.typeform.com/to/gcE3TUD2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book your ride (opens in a new tab)"
            className="hidden bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90 sm:inline-block"
          >
            Book Your Ride
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="p-2 text-foreground min-[1150px]:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border min-[1150px]:hidden">
          <ul className="flex flex-col px-5 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-medium uppercase tracking-[0.2em] text-foreground/80 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="https://form.typeform.com/to/gcE3TUD2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book your ride (opens in a new tab)"
                onClick={() => setOpen(false)}
                className="block bg-primary px-6 py-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground"
              >
                Book Your Ride
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
