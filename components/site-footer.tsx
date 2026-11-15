import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'

export function BookingCta() {
  return (
    <section id="book" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center md:py-28">
        <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Reserve your saddle</p>
        <h2 className="mt-6 font-serif text-4xl tracking-tight text-balance sm:text-5xl">
          Ride beyond the ordinary.
        </h2>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
          Tell us whether you&apos;re after a membership, a lesson, a photo shoot, or a creator project,
          plus a preferred date. We&apos;ll take care of the horses, the tack, and everything in between.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="https://form.typeform.com/to/gcE3TUD2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book your ride (opens in a new tab)"
            className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Book Your Ride
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="tel:+12145550123"
            className="inline-flex items-center gap-3 border border-foreground/40 px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] transition-colors hover:border-primary hover:text-primary"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-[#050505] text-[#f5f0e6]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:items-center md:px-8">
        <Logo className="md:items-start" />
        <ul className="flex flex-col gap-3 text-sm text-[#f5f0e6]/80">
          <li className="flex items-center gap-3">
            <MapPin className="size-4" aria-hidden="true" /> Dallas, Texas
          </li>
          <li>
            <a href="tel:+12145550123" className="flex items-center gap-3 hover:text-[#f5f0e6]">
              <Phone className="size-4" aria-hidden="true" /> (214) 555-0123
            </a>
          </li>
          <li>
            <a href="mailto:hello@ellisonhorse.co" className="flex items-center gap-3 hover:text-[#f5f0e6]">
              <Mail className="size-4" aria-hidden="true" /> hello@ellisonhorse.co
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/imariellison/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#f5f0e6]"
            >
              Instagram: @imariellison
            </a>
          </li>
          <li>
            <a
              href="https://www.tiktok.com/@cowboyimaricristian"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#f5f0e6]"
            >
              TikTok: @cowboyimaricristian
            </a>
          </li>
        </ul>
        <p className="text-xs uppercase tracking-[0.2em] text-[#f5f0e6]/60 md:text-right">
          &copy; {new Date().getFullYear()} Ellison Horse Co.
        </p>
      </div>
    </footer>
  )
}
