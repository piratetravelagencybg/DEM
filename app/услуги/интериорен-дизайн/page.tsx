import type { Metadata } from 'next'
import Link from 'next/link'
import InteriorDesignHero from '@/components/ui/InteriorDesignHero'
import InteriorDesignPricing from '@/components/ui/InteriorDesignPricing'
import InteriorDesignStory from '@/components/ui/InteriorDesignStory'
import Projects3DShowcase from '@/components/ui/Projects3DShowcase'
import ServicePageTemplate from '@/components/ui/ServicePageTemplate'
import WholeHomeOfferSection from '@/components/ui/WholeHomeOfferSection'
import services from '@/data/services.json'
import { createPageMetadata } from '@/lib/seo'
import { SITE_CONFIG } from '@/lib/site-config'
import { WHOLE_HOME_OFFER } from '@/lib/whole-home'

const service = services.find((item) => item.id === 'interior-design')!
const { pricePerSqm, currency, minimumSqm } = SITE_CONFIG.pricing.interiorDesign
const description = `Интериорен дизайн от ${pricePerSqm} ${currency}/кв.м и цялостно обзавеждане с мебели по поръчка. Вижте цената на проекта и отстъпката при обща поръчка.`
const quoteHref = '#zapitване'

export const metadata: Metadata = createPageMetadata({
  title: 'Интериорен дизайн и цялостно обзавеждане | Дом Експерт',
  description,
  path: WHOLE_HOME_OFFER.servicePath,
  image: '/images/og/interior-design.webp',
  imageAlt: 'Примерна 3D визуализация за интериорен дизайн на жилище',
})

const faq = [
  {
    question: 'Колко струва интериорният дизайн?',
    answer: `Цената започва от ${pricePerSqm} ${currency} на квадратен метър при минимум ${minimumSqm} кв.м. След като уточним помещенията и необходимата документация, ще получите конкретна цена.`,
  },
  {
    question: 'Може ли да поръчам проект само за част от жилището?',
    answer: `Да. Можем да проектираме избрани помещения при минимална площ на проекта от ${minimumSqm} кв.м. За една кухня или отделна мебел предлагаме самостоятелен 3D проект за мебели.`,
  },
  {
    question: 'Колко време отнема интериорният проект?',
    answer: `Ориентировъчно ${SITE_CONFIG.timelines.interiorDesignRoom} за едно помещение и ${SITE_CONFIG.timelines.interiorDesignApartment} за апартамент. След уточняване на обхвата и корекциите потвърждаваме срок за вашия проект.`,
  },
  {
    question: 'Изработвате ли мебелите след одобряване на проекта?',
    answer: 'Да. След като одобрите проекта, подаваме отделна оферта по помещения и договаряме изработката, доставката и монтажа. При обща поръчка за проект и мебели можете да ползвате пакетна отстъпка според площта.',
  },
]

export default function InteriorDesignPage() {
  return (
    <ServicePageTemplate
      title={service.title}
      subtitle={description}
      heroImage={service.image}
      hero={<InteriorDesignHero quoteHref={quoteHref} />}
      features={service.features}
      faq={faq}
      slug={service.slug}
      quote={{
        title: 'Изпратете план на жилището',
        description: 'Посочете града, площта, помещенията и желания срок. Ако разполагате с план, прикачете го като снимка, за да обсъдим обхвата и да подготвим оферта.',
      }}
    >
      <InteriorDesignStory quoteHref={quoteHref} />
      <InteriorDesignPricing title="Цени за интериорен дизайн" />
      <div className="container-main pb-8 text-center">
        <Link href="/софия/интериорен-дизайн/" className="font-body font-medium text-walnut-dark underline underline-offset-4">
          Интериорен дизайн в София и примери от завършени поръчки
        </Link>
      </div>
      <WholeHomeOfferSection quoteHref={quoteHref} />
      <Projects3DShowcase />
    </ServicePageTemplate>
  )
}
