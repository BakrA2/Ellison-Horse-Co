import Image from 'next/image'
import { ArrowRight, CalendarDays, MapPinned, Users } from 'lucide-react'

const pillars = [
  { icon: CalendarDays, label: 'Weekly or Biweekly' },
  { icon: MapPinned, label: 'Arena or Pasture' },
  { icon: Users, label: 'Beginner to Experienced' },
]

export function MembershipBanner() {
  return (
    <section id="membership-banner" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 md:px-8 md:pb-28">
      <div className="relative isolate overflow-hidden border border-border">
        <Image
          src="/images/kids.jpg"
          alt="A rider opening the arena gate while leading a calm white horse"
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="-z-10 object-cover object-[80%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f5f0e6]/95 via-[#f5f0e6]/85 to-[#f5f0e6]/30 md:bg-gradient-to-r md:from-[#f5f0e6] md:via-[#f5f0e6]/85 md:to-transparent"
        />

        <div className="max-w-lg p-8 pb-56 md:p-14 md:pb-14">
          <h2 className="flex items-center gap-3 font-serif text-3xl uppercase tracking-tight sm:text-4xl">
            Ride Every Week
            <ArrowRight className="size-6 shrink-0 text-accent" aria-hidden="true" />
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-foreground/80">
            Memberships turn a one-time ride into real horsemanship. Learn the fundamentals, build trust with
            your horse, and make the ranch part of your routine.
          </p>
          <span aria-hidden="true" className="mt-6 block h-px w-10 bg-foreground/40" />

          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
            {pillars.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon className="size-5 text-accent" aria-hidden="true" />
                <span className="max-w-36 text-[0.65rem] uppercase leading-tight tracking-[0.2em]">{label}</span>
              </li>
            ))}
          </ul>

          <a
            href="#memberships-pricing"
            className="mt-10 inline-flex items-center gap-3 bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            View Memberships
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
