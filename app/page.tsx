import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import ServicesGrid from '@/components/home/ServicesGrid'
import AboutSection from '@/components/home/AboutSection'
import Visualization3D from '@/components/home/Visualization3D'
import Kalkulator3D from '@/components/home/Kalkulator3D'
import ProcessSteps from '@/components/home/ProcessSteps'
import ProjectsGallery from '@/components/home/ProjectsGallery'
import CatalogPreview from '@/components/home/CatalogPreview'
import GoogleReviews from '@/components/home/GoogleReviews'
import GoogleBusinessProfile from '@/components/home/GoogleBusinessProfile'
import CTABar from '@/components/home/CTABar'
import LocalBusinessSchema from '@/components/seo/LocalBusinessSchema'
import SiteSchema from '@/components/seo/SiteSchema'
import ServiceLinks from '@/components/ui/ServiceLinks'
import QuickFactsSection from '@/components/ui/QuickFacts'
import CityLinks, { SOFIA_SERVICE_LINKS } from '@/components/ui/CityLinks'
import WholeHomeOfferSection from '@/components/ui/WholeHomeOfferSection'
import { getAllMbxProducts } from '@/lib/mbx'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Мебели Благоевград и София – по поръчка и готови | Дом Експерт Мебел',
  description: 'Мебели в Благоевград и София: кухни, гардероби и спални по поръчка с 3D проект, плюс готови мебели. 5 г. гаранция на корпуса. Оглед 50 € – приспада се.',
  path: '/',
  imageAlt: 'Мебели по поръчка от Дом Експерт Мебел',
})

export default function HomePage() {
  const catalogPreview = getAllMbxProducts().slice(0, 6)

  return (
    <>
      <SiteSchema />
      <LocalBusinessSchema />
      <Hero />
      <ServicesGrid />
      <ProjectsGallery />
      <GoogleReviews />
      <AboutSection />
      <Kalkulator3D />
      <WholeHomeOfferSection />
      <ProcessSteps />
      <Visualization3D />
      <QuickFactsSection />
      <ServiceLinks title="Услуги по поръчка" background="var(--color-warm-white)" />
      <CityLinks title="Мебели по поръчка в градовете, които обслужваме" extra={SOFIA_SERVICE_LINKS} background="var(--color-cream)" />
      <GoogleBusinessProfile />
      <CatalogPreview products={catalogPreview} />
      <CTABar />
    </>
  )
}
