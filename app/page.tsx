import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Experiences } from '@/components/experiences'
import { MembershipBanner } from '@/components/kids-section'
import { TheBreak } from '@/components/the-break'
import { Pricing } from '@/components/pricing'
import { BookingCta, SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Experiences />
        <MembershipBanner />
        <TheBreak />
        <Pricing />
        <BookingCta />
      </main>
      <SiteFooter />
    </>
  )
}
