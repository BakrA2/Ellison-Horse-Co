import { ArrowRight, Check, Sparkle } from 'lucide-react'

const memberships = [
  {
    name: 'Saddle Up',
    sessions: 2,
    price: 200,
    perSession: 100,
    note: 'A low-commitment start',
    href: 'https://buy.stripe.com/7sYaEX5Y72hl3uDcbYc3m02',
    featured: false,
  },
  {
    name: 'Ranch Hand',
    sessions: 5,
    price: 450,
    perSession: 90,
    note: 'Build a steady rhythm',
    href: 'https://buy.stripe.com/7sY8wP0DN2hl6GP8ZMc3m03',
    featured: false,
  },
  {
    name: 'Ranch Regular',
    sessions: 10,
    price: 850,
    perSession: 85,
    note: 'Best value for committed riders',
    href: 'https://buy.stripe.com/4gMdR93PZbRV4yH1xkc3m04',
    featured: true,
  },
]

const membershipIncludes = [
  'Weekly or biweekly scheduling',
  'Arena or pasture riding',
  'Beginner to experienced riders',
  'Horse, tack, and instruction included',
]

function formatPrice(value: number) {
  return `$${value.toLocaleString('en-US')}`
}

function SubHeading({
  index,
  title,
  description,
  stacked = false,
}: {
  index: string
  title: string
  description: string
  stacked?: boolean
}) {
  return (
    <div
      className={`flex flex-col gap-4 border-b border-border pb-6 ${
        stacked ? '' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-serif text-lg italic text-accent">{index}</span>
        <h3 className="font-serif text-3xl tracking-tight sm:text-4xl">{title}</h3>
      </div>
      <p className={`max-w-md text-sm leading-relaxed text-muted-foreground ${stacked ? '' : 'md:text-right'}`}>
        {description}
      </p>
    </div>
  )
}

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Pricing</p>
          <h2 id="pricing-heading" className="font-serif text-4xl tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Simple, honest rates
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Pick the pace that fits your life. Every session includes a well-trained horse, all tack, and a
            guide who knows the ranch.
          </p>
        </div>

        <div id="memberships-pricing" className="mt-20 scroll-mt-24">
          <SubHeading
            index="01"
            title="Riding Memberships"
            description="For beginners and experienced riders who want to learn and ride weekly or biweekly, in the arena or pasture."
          />

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {memberships.map((plan) => (
              <li
                key={plan.name}
                className={`relative flex flex-col border p-8 ${
                  plan.featured
                    ? 'border-primary bg-foreground text-background'
                    : 'border-border bg-card text-card-foreground'
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-8 bg-primary px-3 py-1 text-[0.6rem] font-medium uppercase tracking-[0.25em] text-primary-foreground">
                    Best Value
                  </span>
                )}
                <p className="text-xs font-medium uppercase tracking-[0.25em]">{plan.name}</p>
                <p className={`mt-2 text-sm ${plan.featured ? 'text-background/70' : 'text-muted-foreground'}`}>
                  {plan.sessions}-session membership
                </p>
                <p className="mt-6 font-serif text-5xl tracking-tight">{formatPrice(plan.price)}</p>
                <p
                  className={`mt-2 text-xs uppercase tracking-[0.2em] ${
                    plan.featured ? 'text-background/70' : 'text-muted-foreground'
                  }`}
                >
                  {formatPrice(plan.perSession)} per session
                </p>
                <span
                  aria-hidden="true"
                  className={`my-6 block h-px w-10 ${plan.featured ? 'bg-background/40' : 'bg-foreground/40'}`}
                />
                <p className={`text-sm leading-relaxed ${plan.featured ? 'text-background/85' : 'text-muted-foreground'}`}>
                  {plan.note}
                </p>
                <a
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Join ${plan.name} — ${formatPrice(plan.price)} (opens Stripe in a new tab)`}
                  className={`mt-8 inline-flex items-center justify-between gap-3 px-6 py-4 text-xs font-medium uppercase tracking-[0.25em] transition-opacity hover:opacity-90 ${
                    plan.featured
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-foreground/40 hover:border-primary hover:text-primary'
                  }`}
                >
                  Join
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {membershipIncludes.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                <Check className="size-4 shrink-0 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-2 lg:gap-10">
          <div id="lessons-pricing" className="scroll-mt-24">
            <SubHeading
              stacked
              index="02"
              title="Riding Lessons"
              description="Try a ride or sharpen a skill, no commitment."
            />
            <dl className="mt-8 divide-y divide-border">
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt>
                  <span className="block text-sm font-medium uppercase tracking-[0.2em]">First Ride</span>
                  <span className="mt-1 block text-sm text-muted-foreground">One-on-one guided lesson</span>
                </dt>
                <dd className="font-serif text-3xl">{formatPrice(110)}</dd>
              </div>
            </dl>
            <a
              href="https://buy.stripe.com/cNidR92LVcVZfdl3Fsc3m01"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book First Ride — $110 (opens Stripe in a new tab)"
              className="mt-6 inline-flex items-center gap-3 bg-primary px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book First Ride
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div id="photo-pricing" className="scroll-mt-24">
            <SubHeading
              stacked
              index="03"
              title="Ranch Photo Shoots"
              description="Cowboy and cowgirl portraits. We provide the saddle, horses, and space."
            />
            <dl className="mt-8 divide-y divide-border">
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt>
                  <span className="block text-sm font-medium uppercase tracking-[0.2em]">Portrait Session</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Saddle, horses, and ranch space</span>
                </dt>
                <dd className="font-serif text-3xl">{formatPrice(350)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt>
                  <span className="block text-sm font-medium uppercase tracking-[0.2em]">Add a Photographer</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Optional add-on</span>
                </dt>
                <dd className="font-serif text-3xl">+{formatPrice(150)}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col items-start gap-3">
              <a
                href="https://buy.stripe.com/cNieVdaenbRV6GPek6c3m06"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book a photoshoot with photographer (opens Stripe in a new tab)"
                className="inline-flex items-center gap-3 bg-primary px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                With Photographer
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="https://buy.stripe.com/14A9ATgCL2hle9hcbYc3m05"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book a photoshoot without photographer (opens Stripe in a new tab)"
                className="inline-flex items-center gap-3 border border-foreground/40 px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:border-primary hover:text-primary"
              >
                Without Photographer
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div
          id="creators-pricing"
          className="mt-20 flex scroll-mt-24 flex-col gap-8 bg-foreground p-8 text-background md:flex-row md:items-center md:justify-between md:p-12"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <Sparkle className="size-4 fill-current text-primary" aria-hidden="true" />
              <p className="text-xs uppercase tracking-[0.3em] text-background/70">04 · Content Creation</p>
            </div>
            <h3 className="mt-4 font-serif text-3xl tracking-tight sm:text-4xl">Custom quotes for creators &amp; brands</h3>
            <p className="mt-4 leading-relaxed text-background/80">
              Activations, campaigns, and marketing projects for creators, influencers, and brands. Tell us
              your vision and we&apos;ll build a package around it.
            </p>
          </div>
          <a
            href="https://form.typeform.com/to/gcE3TUD2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Request a quote (opens in a new tab)"
            className="inline-flex shrink-0 items-center gap-3 bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Request a Quote
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
