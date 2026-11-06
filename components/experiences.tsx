import Image from 'next/image'
import { ArrowRight, Sparkle } from 'lucide-react'

const experiences = [
  {
    id: 'memberships',
    title: 'Riding Memberships',
    description: 'Learn and ride weekly or biweekly, in the arena or pasture. Beginners to experienced.',
    from: 'From $200',
    href: '#memberships-pricing',
    image: '/images/horseback-riding.jpg',
    alt: 'A rider on a white horse kicking up dust in a dirt arena',
    position: 'object-[75%_center]',
  },
  {
    id: 'lessons',
    title: 'Riding Lessons',
    description: 'A single guided session to try riding or sharpen your skills.',
    from: '$110 / session',
    href: '#lessons-pricing',
    image: '/images/wine-rides.jpg',
    alt: 'A cowboy in a navy western shirt standing beside a white horse at the ranch fence',
    position: 'object-[30%_center]',
  },
  {
    id: 'photo-shoots',
    title: 'Ranch Photo Shoots',
    description: 'Cowboy and cowgirl portraits. We provide the saddle, horses, and space.',
    from: 'From $350',
    href: '#photo-pricing',
    image: '/images/photo-shoots.jpg',
    alt: 'Portrait of a cowboy in a black hat and black western shirt with aviators clipped to his pocket',
    position: 'object-center',
  },
  {
    id: 'creators',
    title: 'Content Creation',
    description: 'Activations and marketing projects for creators, influencers, and brands.',
    from: 'Custom quote',
    href: '#creators-pricing',
    image: '/images/content-creation.jpg',
    alt: 'A cowboy walking past a saddled white horse in dappled sunlight',
    position: 'object-[15%_center]',
  },
]
//IMG_0870.jpg
export function Experiences() {
  return (
    <section id="experiences" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="flex items-center gap-4 text-accent" aria-hidden="true">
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
          <li>Learn</li>
          <li>Ride</li>
          <li>Create</li>
        </ul>
      </div>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {experiences.map((exp) => (
          <li key={exp.id} id={exp.id} className="scroll-mt-24">
            <a
              href={exp.href}
              className="group flex h-full flex-col border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={exp.image}
                  alt={exp.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className={`object-cover ${exp.position} transition-transform duration-700 group-hover:scale-105`}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-medium uppercase tracking-[0.2em]">{exp.title}</h3>
                  <ArrowRight
                    className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                <p className="mt-auto pt-6 font-serif text-lg italic text-primary">{exp.from}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
