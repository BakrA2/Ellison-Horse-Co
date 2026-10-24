import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Experiences } from '@/components/experiences'
import { KidsSection } from '@/components/kids-section'
import { TheBreak } from '@/components/the-break'
import { BookingCta, SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Experiences />
        <KidsSection />
        <TheBreak />
        <BookingCta />
      </main>
      <SiteFooter />
    </>
  )
}
