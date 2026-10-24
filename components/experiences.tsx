import Image from 'next/image'
import { ArrowRight, Sparkle } from 'lucide-react'

const experiences = [
  {
    id: 'riding',
    title: 'Horseback Riding',
    description: "Scenic guided rides through Dallas's breathtaking landscapes.",
    image: '/images/horseback-riding.png',
    alt: 'A woman in a cowboy hat on horseback looking out at a prairie sunset',
  },
  {
    id: 'wine-rides',
    title: 'Wine Rides',
    description: 'A scenic ride, followed by a relaxed wine moment after dismount. (Never while riding.)',
    image: '/images/wine-rides.png',
    alt: 'Two friends in cowboy hats toasting red wine at a barrel table at sunset',
  },
  {
    id: 'photo-shoots',
    title: 'Photo Shoots',
    description: 'Professional photo shoots in a stunning natural setting.',
    image: '/images/photo-shoots.png',
    alt: 'A woman in a flowing wine-red gown posing beside a horse in a golden field',
  },
  {
    id: 'creators',
    title: 'Creator Experiences',
    description: 'Unique experiences for creators, brands, and storytellers.',
    image: '/images/creators.png',
    alt: 'A camera operator filming a rider on horseback at golden hour',
  },
]

export function Experiences() {
  return (
    <section id="experiences" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex items-center gap-4 text-primary" aria-hidden="true">
        <span className="h-px flex-1 bg-border" />
        <Sparkle className="size-4 fill-current" />
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="mt-10 flex flex-col items-center gap-6 text-center md:relative">
        <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Ellison Horse Co.</p>
        <h2 className="font-serif text-4xl tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Choose your experience
        </h2>
        <ul className="flex gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground md:absolute md:right-0 md:top-1/2 md:flex-col md:gap-1 md:text-left">
          <li>Nature</li>
          <li>People</li>
          <li>Extraordinary Moments</li>
        </ul>
      </div>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {experiences.map((exp) => (
          <li key={exp.id} id={exp.id} className="scroll-mt-24">
            <a
              href="#book"
              className="group flex h-full flex-col border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={exp.image}
                  alt={exp.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-medium uppercase tracking-[0.2em]">{exp.title}</h3>
                  <ArrowRight
                    className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                <span aria-hidden="true" className="mt-auto block h-px w-10 bg-foreground/40 pt-px" />
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
