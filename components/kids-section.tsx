import Image from 'next/image'
import { ArrowRight, Heart, ShieldCheck, Users } from 'lucide-react'

const pillars = [
  { icon: ShieldCheck, label: 'Safety First' },
  { icon: Users, label: 'Experienced Instructors' },
  { icon: Heart, label: 'A Welcoming Environment' },
]

export function KidsSection() {
  return (
    <section id="kids" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28">
      <div className="relative isolate overflow-hidden border border-border">
        <Image
          src="/images/kids.png"
          alt="A young girl in a riding helmet on a pony, guided by a smiling instructor"
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="-z-10 object-cover object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f5ebd0]/95 via-[#f5ebd0]/85 to-[#f5ebd0]/30 md:bg-gradient-to-r md:from-[#f5ebd0] md:via-[#f5ebd0]/85 md:to-transparent"
        />

        <div className="max-w-lg p-8 pb-56 md:p-14 md:pb-14">
          <h2 className="flex items-center gap-3 font-serif text-3xl uppercase tracking-tight sm:text-4xl">
            {"Kids' Riding Experiences"}
            <ArrowRight className="size-6 shrink-0 text-primary" aria-hidden="true" />
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-foreground/80">
            Safe, fun, and confidence-building experiences for young riders.
          </p>
          <span aria-hidden="true" className="mt-6 block h-px w-10 bg-foreground/40" />

          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            {pillars.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon className="size-5 text-primary" aria-hidden="true" />
                <span className="max-w-36 text-[0.65rem] uppercase leading-tight tracking-[0.2em]">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#book"
            className="mt-10 inline-flex items-center gap-3 bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Learn More
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
