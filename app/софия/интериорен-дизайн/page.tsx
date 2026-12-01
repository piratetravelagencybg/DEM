import type { Metadata } from 'next'
import SofiaServiceLanding from '@/components/ui/SofiaServiceLanding'
import InteriorDesignHero from '@/components/ui/InteriorDesignHero'
import InteriorDesignPricing from '@/components/ui/InteriorDesignPricing'
import { projects } from '@/lib/projects'
import { completePageMetadata } from '@/lib/seo'
import { SITE_CONFIG } from '@/lib/site-config'
import { WHOLE_HOME_OFFER } from '@/lib/whole-home'

const PAGE_URL = 'https://domexpertmebel.com/софия/интериорен-дизайн/'
const TITLE = 'Интериорен дизайн София – цени от 25 €/кв.м | Дом Експерт'
const DESCRIPTION = 'Интериорен дизайн на апартамент в София с изработка на мебелите в собствен цех. От 25 €/кв.м, минимум 30 кв.м. 3D визуализация на всяко помещение.'

export const metadata: Metadata = completePageMetadata({
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'website',
    locale: 'bg_BG',
    siteName: 'Дом Експерт Мебел',
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/images/og/home.webp', width: 1200, height: 630, alt: 'Интериорен дизайн в София' }],
  },
})

const { pricePerSqm, minimumSqm, currency } = SITE_CONFIG.pricing.interiorDesign
const sofiaCaseStudies = new Set([
  'kuhnya-ramkovi-frontove-vitrini',
  'plazgasht-garderob-osvetena-kolona',
  'tv-stena-osveteni-nishi',
])

const faq = [
  {
    question: 'Колко струва интериорен дизайн в София?',
    answer: `Интериорният дизайн е от ${pricePerSqm} ${currency}/кв.м при минимум ${minimumSqm} кв.м. Точната оферта зависи от броя на помещенията и обхвата и я даваме след оглед.`,
  },
  {
    question: 'Колко струва интериорен дизайн на апартамент от 60 кв.м?',
    answer: `При цена от ${pricePerSqm} ${currency}/кв.м проектът за 60 кв.м започва от ${pricePerSqm * 60} ${currency}. Окончателната сума зависи от това дали проектираме всички помещения и колко детайлна документация е нужна.`,
  },
  {
    question: 'Колко време отнема интериорният проект?',
    answer: `Зависи от обема и сложността: за едно помещение обикновено ${SITE_CONFIG.timelines.interiorDesignRoom}, за апартамент — ${SITE_CONFIG.timelines.interiorDesignApartment}.`,
  },
  {
    question: 'Изработвате ли и мебелите от проекта?',
    answer: 'Да. Мебелите по поръчка от интериорния проект изработваме в собствената ни работилница в Благоевград, а нашият екип ги доставя и монтира в София. Така проектът и изпълнението са в едни ръце.',
  },
  {
    question: 'Може ли да работим дистанционно?',
    answer: 'Голяма част от работата — концепцията, 3D визуализациите и корекциите — върви дистанционно по снимки, план и размери. Преди изработката на мебелите правим оглед на обекта в София (50 €, приспадат се при поръчка).',
  },
  {
    question: 'Какво включва интериорният дизайн?',
    answer: 'Функционално разпределение, избор на материали и цветове, осветление и 3D визуализации на всяко помещение.',
  },
]

const sections = [
  {
    title: 'Започваме по план, замерваме на адрес в София',
    paragraphs: [
      'Можете да изпратите план на апартамента, снимки и приблизителни размери, преди да се видим на адрес. При огледа в София проверяваме нишите, отворите и изводите за уреди, за да потвърдим финалните размери преди изработка.',
      'Ако предстои довършителен ремонт, кажете ни кога ще са готови настилките и изводите. Така можем да съгласуваме замерването и монтажа с графика на обекта.',
    ],
  },
  {
    title: 'Доставка и монтаж на адрес',
    paragraphs: [
      'Уточняваме достъпа до сградата, размера на асансьора и мястото за разтоварване. Това е важно за дълги плотове, цели панели и гардероби до тавана. Изработваме мебелите в Благоевград, а доставката и монтажа в София уговаряме след потвърждение на размерите и готовността на жилището.',
    ],
  },
]

const steps = [
  { title: 'План и разговор', description: 'Изпращате план, снимки и какво очаквате от пространството.' },
  { title: 'Концепция', description: 'Разпределение, материали, цветове и осветление.' },
  { title: '3D визуализации', description: 'Виждате всяко помещение и коригираме детайлите.' },
  { title: 'Оглед в София', description: 'Потвърждаваме размерите на обекта — 50 €, приспадат се.' },
  { title: 'Мебели по поръчка', description: 'Изработка в цеха ни в Благоевград и монтаж.' },
]

const links = [
  {
    href: '/услуги/интериорен-дизайн/',
    label: 'Интериорен дизайн',
    description: 'Какво включва услугата и цени.',
  },
  {
    href: WHOLE_HOME_OFFER.href,
    label: 'Отстъпка при проект и мебели',
    description: 'Площ, условия и пример за цялостно обзавеждане в една оферта.',
  },
  {
    href: '/софия/3d-проект/',
    label: '3D проект за София',
    description: '3D проект на отделна мебел или кухня.',
  },
  {
    href: '/3d-проекти/',
    label: '3D проекти',
    description: 'Визуализации от наши проекти.',
  },
  {
    href: '/за-дизайнери/',
    label: 'За дизайнери и архитекти',
    description: 'Изработка по ваш проект или чертеж.',
  },
]

export default function SofiaInteriorDesignPage() {
  return (
    <SofiaServiceLanding
      pageUrl={PAGE_URL}
      breadcrumbLabel="Интериорен дизайн"
      eyebrow="Интериорен дизайн · София"
      title="Интериорен дизайн в София – проект и мебели по поръчка"
      hero={<InteriorDesignHero city="София" quoteHref="#zapitvane" />}
      intro={`Правим интериорен дизайн на жилища в София заедно с изработката на мебелите по поръчка. Цената е от ${pricePerSqm} ${currency}/кв.м при минимум ${minimumSqm} кв.м и включва функционално разпределение, материали, цветове, осветление и 3D визуализация на всяко помещение.`}
      facts={[
        `От ${pricePerSqm} ${currency}/кв.м, минимум ${minimumSqm} кв.м`,
        '3D визуализация на всяко помещение',
        'Мебелите се изработват в собствения ни цех',
        'Оглед в София 50 € — приспада се при поръчка',
      ]}
      ctaLabel="Изпратете плана на жилището"
      formTitle="Запитване за интериорен дизайн"
      formText="Изпратете снимка на плана или помещенията. Посочете площта и какво искате да обзаведем."
      formService="Интериорен дизайн"
      schema={{
        name: 'Интериорен дизайн в София',
        serviceType: 'Интериорен дизайн',
        description: 'Интериорен дизайн на жилища в София с 3D визуализации и изработка на мебелите по поръчка в собствена работилница.',
      }}
      guide={{
        eyebrow: 'Интериорен дизайн',
        title: 'Интериорен дизайн на апартамент в София',
        intro: 'Виждате разпределението и мебелите в 3D, преди да одобрите материалите и офертата за изработка.',
        sections,
        steps,
        links,
      }}
      projects={{
        title: 'Завършени поръчки в София',
        intro: 'Реални снимки след монтаж от различни жилища в София.',
        items: projects.filter((project) => sofiaCaseStudies.has(project.slug)),
      }}
      faqTitle="Въпроси за интериорен дизайн в София"
      faq={faq}
      finalTitle="Вижте жилището си, преди да започне ремонтът"
      finalText="Изпратете ни план и снимки. Ще предложим обхват на проекта и оферта."
    >
      <InteriorDesignPricing title="Цени за интериорен дизайн в София" city="София" />
    </SofiaServiceLanding>
  )
}
