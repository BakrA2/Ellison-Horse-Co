const stats = [
  { value: 'Minutes', label: 'from downtown Dallas' },
  { value: 'All levels', label: 'first-timers welcome' },
  { value: 'Golden hour', label: 'sunset rides available' },
]

export function TheBreak() {
  return (
    <section aria-labelledby="break-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-28">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary-foreground/70">Why we ride</p>
          <h2
            id="break-heading"
            className="mt-6 font-serif text-4xl leading-tight tracking-tight text-balance sm:text-5xl"
          >
            The break from life <span className="italic">you need.</span>
          </h2>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-primary-foreground/85">
            No screens. No schedule. Just wide Texas sky, the warmth of a horse beneath you, and the
            people you came with. Every Ellison ride is guided, unhurried, and designed to help you
            slow down and actually feel the moment.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-primary-foreground/20 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-xl sm:text-2xl">{stat.value}</span>
                  <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.2em] text-primary-foreground/70">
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
