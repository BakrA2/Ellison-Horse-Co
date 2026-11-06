const stats = [
  { value: 'All levels', label: 'beginner to experienced' },
  { value: 'Weekly', label: 'or biweekly sessions' },
  { value: 'Arena', label: '& open pasture' },
]

export function TheBreak() {
  return (
    <section aria-labelledby="break-heading" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-28">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-background/70">Why we ride</p>
          <h2
            id="break-heading"
            className="mt-6 font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl"
          >
            The break from life <span className="italic text-primary">you need.</span>
          </h2>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-background/85">
            No screens. No schedule. Just wide Texas sky, the warmth of a horse beneath you, and the
            people you came with. Every Ellison session is guided, unhurried, and designed to help you
            grow as a rider while you slow down and actually feel the moment.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-background/20 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-xl sm:text-2xl">{stat.value}</span>
                  <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.2em] text-background/70">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
