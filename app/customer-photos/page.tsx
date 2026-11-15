import type { Metadata } from 'next'
import { CustomerPhotoGallery } from '@/components/customer-photo-gallery'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Customer Photos | Ellison Horse Co.',
  description:
    'Good horses. Great company. Unforgettable memories. See our customers enjoying life at the ranch with Ellison Horse Co. in Dallas, Texas.',
}

export default function CustomerPhotosPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-20">
        <header className="mb-10 text-center md:mb-14">
          <h1 className="font-serif text-4xl tracking-tight text-balance sm:text-5xl md:text-6xl">
            Customer Photos
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Good horses. Great company. Unforgettable memories.
          </p>
        </header>
        <CustomerPhotoGallery />
      </main>
      <SiteFooter />
    </>
  )
}
