import Image from 'next/image'

const photos = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4460-2zpgFMHN4FXcHgiJSuzKHkk7ZgpY8L.jpg',
    alt: 'Two guests standing with a white horse in the sunny ranch arena.',
    width: 1209,
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4465-FKxt7B6JRo6lErGry8NOFNb3rc8l98.jpg',
    alt: 'Two guests in cowboy hats posing beside a white horse in the arena.',
    width: 1209,
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4479-bPZq7HpICej3dq2k7Oi3qUz2qXv9Yh.jpg',
    alt: 'A rider on a white horse sharing a moment with a guest sitting on the ranch fence.',
    width: 1209,
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_6211-RcbQPdial1fND4i0qV7kkUopjSkXPj.jpg',
    alt: 'Three guests posing together beside saddled horses at the ranch.',
    width: 1077,
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_6891-jma1RUp9eJhIKTdSkMS99VZ1qddvZS.jpg',
    alt: 'Two guests standing beside brown horses in a green pasture under a blue sky.',
    width: 1209,
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/RenderedImage-83YYYvxPsm6ZrdFIdTsX0TsGl35edS.jpg',
    alt: 'Two smiling guests with a black-and-white horse beside a white ranch fence.',
    width: 1209,
  },
]

export function CustomerPhotoGallery() {
  return (
    <section aria-label="Customer photo gallery" className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8">
      {photos.map((photo, index) => (
        <figure key={photo.src} className="overflow-hidden rounded-sm bg-secondary">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={1612}
            sizes="(max-width: 1152px) 50vw, 528px"
            loading={index < 2 ? 'eager' : 'lazy'}
            className="aspect-[3/4] w-full object-cover"
          />
        </figure>
      ))}
    </section>
  )
}
