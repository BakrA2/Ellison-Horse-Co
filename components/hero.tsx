import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Three riders on horseback crossing a golden Texas field at sunset with the Dallas skyline behind them"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[65%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-black/5"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/50 to-transparent"
      />

      <div className="mx-auto flex min-h-[85svh] max-w-7xl flex-col justify-center px-5 py-24 md:px-8">
        <div className="max-w-xl text-[#f5ebd0]">
          <p className="text-xs uppercase tracking-[0.35em] text-[#f5ebd0]/85">Ellison Horse Co.</p>
          <span aria-hidden="true" className="mt-5 block h-px w-10 bg-[#f5ebd0]/60" />

          <h1 className="mt-8 font-serif text-5xl uppercase leading-[0.95] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Dallas Horse Riding
          </h1>
          <p className="mt-5 font-serif text-2xl italic leading-snug sm:text-3xl">
            The break from life you need.
          </p>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#f5ebd0]/85">
            Horseback riding, wine rides, photo shoots, and creator experiences in Dallas. Trade the
            traffic and the inbox for open fields, golden light, and the steady rhythm of a horse.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#experiences"
              className="inline-flex items-center gap-3 border border-[#f5ebd0]/20 bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore the Experience
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#book"
              className="inline-flex items-center gap-3 border border-[#f5ebd0]/60 px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-[#f5ebd0] transition-colors hover:bg-[#f5ebd0] hover:text-primary"
            >
              Book Your Ride
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
