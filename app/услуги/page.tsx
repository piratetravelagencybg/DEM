import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import CTABar from '@/components/home/CTABar'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import services from '@/data/services.json'
import { getImageDisclosure } from '@/lib/image-credits'
import { createPageMetadata } from '@/lib/seo'
import CityLinks, { SOFIA_SERVICE_LINKS } from '@/components/ui/CityLinks'

export const metadata: Metadata = createPageMetadata({
  title: 'Услуги — Мебели по поръчка | Дом Експерт Мебел',
  description: 'Кухни, гардероби, спални, дневни и офис мебели по поръчка в Благоевград, София и региона. Оглед 50 €, приспадат се, монтаж и 5 г. гаранция на корпуса.',
  path: '/услуги/',
  image: '/images/og/kitchens.webp',
  imageAlt: 'Мебели по поръчка',
})

const servicesCollectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': 'https://domexpertmebel.com/услуги/#collection',
  url: 'https://domexpertmebel.com/услуги/',
  name: 'Услуги – мебели по поръчка',
  description: 'Кухни, гардероби, спални, дневни и офис мебели по поръчка, 3D проект, интериорен дизайн и монтаж.',
  isPartOf: { '@id': 'https://domexpertmebel.com/#website' },
  about: { '@id': 'https://domexpertmebel.com/#business' },
  mainEntity: {
    '@type': 'ItemList',
    name: 'Услуги на Дом Експерт Мебел',
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      url: `https://domexpertmebel.com/услуги/${service.slug}/`,
    })),
  },
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesCollectionSchema).replace(/</g, '\\u003c') }}
      />
      <BreadcrumbSchema items={[
        { name: 'Начало', url: 'https://domexpertmebel.com/' },
        { name: 'Услуги', url: 'https://domexpertmebel.com/услуги/' },
      ]} />
      <div className="pt-24 section-py bg-cream">
        <div className="container-main">
          <SectionHeader
            level={1}
            eyebrow="Какво правим"
            title="Нашите услуги"
            subtitle="От кухни до офис мебели — оглед — 50 €, приспадат се, платен 3D проект с приспадане при поръчка и професионален монтаж."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => {
              const disclosure = getImageDisclosure(s.image)

              return (
                <Link
                  key={s.id}
                  href={`/услуги/${s.slug}/`}
                  className="group card overflow-hidden"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={s.image}
                      alt={disclosure ? `${s.title} — ${disclosure.toLocaleLowerCase('bg-BG')}` : s.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    {disclosure && (
                      <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 font-body text-[0.75rem] text-white backdrop-blur-md">
                        {disclosure}
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="font-display font-semibold text-charcoal text-xl mb-2 group-hover:text-walnut transition-colors">
                      {s.title}
                    </h2>
                    <p className="font-body text-warm-gray text-sm mb-4">{s.shortDescription}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {s.features.map((f) => (
                        <span key={f} className="text-xs bg-cream text-warm-gray px-2 py-1 rounded-full font-body">
                          {f}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-walnut text-sm font-medium font-body">
                      Научи повече <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              )
            })}
            <Link href="/услуги/обзавеждане-на-обекти/салони-за-красота/" className="group card overflow-hidden">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src="/portfolio/3d-proekt-salon-za-krasota/3d-vizualizatsiya-salon-za-krasota-obsht-izgled-1.webp"
                  alt="3D визуализация на салон за красота — общ изглед"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 font-body text-[0.75rem] text-white backdrop-blur-md">
                  3D визуализация
                </span>
              </div>
              <div className="p-6">
                <h2 className="font-display font-semibold text-charcoal text-xl mb-2 group-hover:text-walnut transition-colors">
                  Мебели за салони за красота
                </h2>
                <p className="font-body text-warm-gray text-sm mb-4">Рецепции, фризьорски станции, маникюрни бюра и шкафове по 3D проект.</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Рецепции', 'Фризьорски станции', 'Маникюрни бюра'].map((f) => (
                    <span key={f} className="text-xs bg-cream text-warm-gray px-2 py-1 rounded-full font-body">
                      {f}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-walnut text-sm font-medium font-body">
                  Научи повече <ArrowRight size={14} />
                </span>
              </div>
            </Link>
            {[
              {
                href: '/услуги/мебели-за-баня/',
                title: 'Мебели за баня',
                text: 'Шкаф под мивка, колони и шкафове за пералня по точни размери и около изводите.',
              },
              {
                href: '/услуги/обзавеждане-на-ваканционни-апартаменти/',
                title: 'Обзавеждане на ваканционни апартаменти',
                text: 'Цял апартамент в един 3D проект — за Банско, Разлог и Сандански.',
              },
            ].map((card) => (
              <Link key={card.href} href={card.href} className="group card flex flex-col justify-between p-6">
                <div>
                  <h2 className="font-display font-semibold text-charcoal text-xl mb-2 group-hover:text-walnut transition-colors">
                    {card.title}
                  </h2>
                  <p className="font-body text-warm-gray text-sm mb-4">{card.text}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-walnut text-sm font-medium font-body">
                  Научи повече <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <CityLinks title="Мебели по поръчка в градовете, които обслужваме" extra={SOFIA_SERVICE_LINKS} />
      <CTABar />
    </>
  )
}
