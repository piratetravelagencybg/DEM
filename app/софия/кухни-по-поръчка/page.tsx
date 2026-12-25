import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ChevronDown, Phone } from 'lucide-react'
import QuoteForm from '@/components/ui/QuoteForm'
import ServiceGuide from '@/components/ui/ServiceGuide'
import ProjectCards from '@/components/ui/ProjectCards'
import GoogleReviews from '@/components/home/GoogleReviews'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import FAQSchema from '@/components/seo/FAQSchema'
import ServiceSchema from '@/components/seo/ServiceSchema'
import { projectsByCity } from '@/lib/projects'
import { completePageMetadata } from '@/lib/seo'

const PAGE_URL = 'https://domexpertmebel.com/софия/кухни-по-поръчка/'
// Rates used in the published price guide linked below.
const chipboardPerMeter = 700
const mdfPerMeter = 1000
const TITLE = `Кухни по поръчка в София от ${chipboardPerMeter} €/л.м. | Реални проекти`
const DESCRIPTION = 'Вижте реализирани кухни в София и примерни цени с ДДС. Предлагаме 3D проект, собствена изработка и монтаж. Изпратете снимки и размери за ориентир.'
const PRICE_GUIDE_PATH = '/блог/kolko-struva-kuhnya-po-poruchka-sofia-2026/'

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
    images: [{ url: '/images/og/kitchens.webp', width: 1200, height: 630, alt: 'Кухня по поръчка за София' }],
  },
})

const featuredKitchenNotes: Partial<Record<string, string>> = {
  'sinya-kuhnya-osveten-ostrov': 'Остров с осветени ниши и LED лента над работния плот.',
  'lineyna-kuhnya-byalo-darvesen-dekor': 'Шкафове до тавана, повдигащи се врати и тясна изтегляща се количка.',
  'aglova-kuhnya-byalo-bezhovo': 'Ъглова подредба със сушилник над мивката и чекмеджета.',
}
const sofiaKitchens = projectsByCity('София').flatMap((project) => {
  const description = featuredKitchenNotes[project.slug]
  return description && project.status === 'realized' && project.imageType === 'photo'
    ? [{ ...project, description }]
    : []
})

const currency = '€'
const budgetExamples = [
  { title: 'Права кухня с фронтове от ПДЧ', meters: 2.4, rate: chipboardPerMeter },
  { title: 'Г-образна кухня с фронтове от МДФ', meters: 4, rate: mdfPerMeter },
]
const formatNumber = new Intl.NumberFormat('bg-BG').format

const faqItems = [
  {
    question: 'Колко струва 3D проект на кухня за София?',
    answer: '3D проектът на кухня е от 100 € и цената зависи от размера на кухнята. Сумата се приспада изцяло, ако поръчате изработката при нас.',
  },
  {
    question: 'Колко време отнема кухня по поръчка за София?',
    answer: 'Изработката е 4–6 седмици след одобрение на 3D проекта и материалите. Денят за доставка и монтаж в София уговаряме отделно за всеки проект.',
  },
  {
    question: 'Трябва ли оглед, за да започнем?',
    answer: 'Не веднага. Можем да започнем с дистанционен 3D проект по вашите снимки и размери. Преди производството правим оглед на адреса в София (50 €, приспадат се), за да потвърдим размерите и изводите.',
  },
  {
    question: 'Колко струва кухня по поръчка в София?',
    answer: `За кухня с фронтове от ПДЧ публикуваният ни ориентир е ${formatNumber(chipboardPerMeter)} ${currency} на линеен метър с ДДС. Крайната цена зависи от размерите, модулите, плота и механизмите. В писмената оферта уточняваме условията за уредите, доставката и монтажа.`,
  },
  {
    question: 'Кой монтира кухнята в София?',
    answer: 'Доставката и монтажът се извършват от нашия екип — същият, който проектира и изработва кухнята. Условията се уговарят за всеки проект и влизат в офертата.',
  },
  {
    question: 'Кога да започнем проекта, ако апартаментът е в ремонт?',
    answer: 'Изпратете ни плана, преди да са готови изводите за вода, ток и аспирация. Така можем да съгласуваме позициите им с мивката, котлоните и уредите. Преди изработка потвърждаваме точните размери на място, а монтажа уговаряме според готовността на помещението.',
  },
  {
    question: 'Каква е гаранцията на кухнята?',
    answer: 'Изработените от нас кухни са с 5 години гаранция на корпуса.',
  },
]

const steps = [
  { title: 'Снимки и размери', description: 'Изпращате снимки на кухнята, размерите и позициите на вода, ток и аспирация.' },
  { title: '3D проект', description: 'Подготвяме 3D проект на кухнята — от 100 €, приспада се при поръчка.' },
  { title: 'Оглед в София', description: 'Потвърждаваме размерите и изводите на място — 50 €, също се приспадат.' },
  { title: 'Изработка', description: 'Кухнята се изработва в нашия цех в Благоевград за 4–6 седмици.' },
  { title: 'Монтаж', description: 'Нашият екип доставя и монтира кухнята в уговорения ден.' },
]

const sections = [
  {
    title: 'Разпределение според помещението',
    paragraphs: [
      'При права кухня планираме съхранението по височина. При ъглова проверяваме как се отварят съседните шкафове и съдомиялната. При остров и П-образна кухня гледаме да остане място за минаване и за отваряне на чекмеджетата.',
      'В 3D проекта отбелязваме прозорците, радиаторите и изводите. Така още по плана виждаме дали например отвореният прозорец пресича смесителя или вратата на уред заема прохода.',
    ],
    bullets: [
      'Позиции на уредите, мивката и аспирацията',
      'Височина на работния плот и горните шкафове',
      'Колони за фурна и хладилник, ъглови решения',
    ],
  },
  {
    title: 'Материали: корпуси, фронтове и плот',
    paragraphs: [
      'Корпусите обикновено се изработват от ПДЧ, а за фронтовете избираме между ПДЧ, МДФ с фолио, боядисан МДФ или гланц според визията, бюджета и поддръжката. Около мивката и съдомиялната държим на кантове и материали, подходящи за влага.',
      'Плотът е отделно решение — от ламиниран до камък и кварц — и влияе съществено на цената. Сравнение на материалите има в статията за МДФ и ПДЧ.',
    ],
    bullets: [
      'Корпус и фронтове според натоварването',
      'Плот според начина на готвене и бюджета',
      'Механизми за чекмеджета, панти и подемни врати',
    ],
  },
]

const guideLinks = [
  {
    href: PRICE_GUIDE_PATH,
    label: 'Колко струва кухня в София през 2026',
    description: 'Цени на л.м. с ДДС и примерни сметки.',
  },
  {
    href: '/блог/kuhnya-panelen-apartament-sofia/',
    label: 'Кухня за панелен апартамент',
    description: 'Размери, подредба, щранг и вентилация.',
  },
  {
    href: '/блог/mdf-ili-pdch-za-kuhnya/',
    label: 'МДФ или ПДЧ за кухня',
    description: 'Кой материал къде работи по-добре.',
  },
  {
    href: '/блог/mehanizmi-za-kuhnya-kakvo-da-proverim/',
    label: 'Механизми за кухня',
    description: 'Какво да проверите при пантите и чекмеджетата.',
  },
  {
    href: '/блог/kakvo-vklyuchva-3d-proekt-na-kuhnya/',
    label: 'Какво включва 3D проектът',
    description: 'Какво ще видите преди изработка.',
  },
  {
    href: '/блог/kuhnya-s-ostrov-kolko-myasto-e-neobhodimo/',
    label: 'Кухня с остров',
    description: 'Колко място е необходимо за остров.',
  },
  {
    href: '/услуги/кухни-по-поръчка/',
    label: 'Кухни по поръчка',
    description: 'Видове кухни, процес и срокове.',
  },
  {
    href: '/софия/интериорен-дизайн/',
    label: 'Интериорен дизайн в София',
    description: 'Един проект за кухнята, дневната и останалите помещения.',
  },
  {
    href: '/софия/',
    label: 'Мебели по поръчка в София',
    description: 'Гардероби, спални и всички квартали на София.',
  },
]

const facts = [
  '3D проект на кухня от 100 € — приспада се при поръчка',
  'Оглед в София 50 € — приспада се при поръчка',
  'Изработка 4–6 седмици след одобрение',
  '5 години гаранция на корпуса',
]

export default function SofiaKitchensPage() {
  return (
    <>
      <ServiceSchema
        name="Кухни по поръчка в София"
        url={PAGE_URL}
        city="София"
        serviceType="Кухни по поръчка"
        description="Проектиране с 3D проект, изработка в собствена работилница в Благоевград, доставка и монтаж на кухни по поръчка в София и Софийска област."
      />
      <FAQSchema items={faqItems} />
      <BreadcrumbSchema items={[
        { name: 'Начало', url: 'https://domexpertmebel.com/' },
        { name: 'Мебели София', url: 'https://domexpertmebel.com/софия/' },
        { name: 'Кухни по поръчка София', url: PAGE_URL },
      ]} />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #F5F0E8 0%, #EDE4D6 55%, #E6D8C3 100%)',
          paddingTop: '7rem',
          paddingBottom: 'var(--section-py)',
        }}
      >
        <div aria-hidden="true" style={{
          position: 'absolute', top: '-80px', right: '-60px',
          width: '450px', height: '450px', borderRadius: '50%',
          background: 'rgba(139,111,71,0.10)', filter: 'blur(65px)', pointerEvents: 'none',
        }} />

        <div className="container-main relative">
          <nav className="flex flex-wrap items-center gap-2 font-body mb-8" style={{ fontSize: '0.78rem', color: '#9B9490' }}>
            <Link href="/" style={{ color: '#785E3A' }} className="hover:underline underline-offset-2">Начало</Link>
            <span>/</span>
            <Link href="/софия/" style={{ color: '#785E3A' }} className="hover:underline underline-offset-2">Мебели София</Link>
            <span>/</span>
            <span style={{ color: '#3C2A18', fontWeight: 500 }}>Кухни по поръчка</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h1 className="font-display font-bold text-charcoal leading-[1.05]" style={{ fontSize: 'var(--text-h1)' }}>
                Кухни по поръчка в София
              </h1>
              <p className="font-body text-warm-gray leading-relaxed" style={{ fontSize: '1.05rem' }}>
                Проектираме в 3D, изработваме кухнята по вашите размери в собствения си цех и я монтираме на адрес в София.
              </p>

              <div className="flex flex-wrap gap-3">
                <a href="#zapitvane" className="btn-primary inline-flex items-center gap-2">
                  Изпратете снимки и размери
                </a>
                <a href="tel:+359876081199" className="btn-outline inline-flex items-center gap-2" aria-label="Обадете се на 0876 081 199">
                  <Phone size={16} aria-hidden="true" /> 0876 081 199
                </a>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 font-body text-sm font-medium text-walnut-dark">
                <a href="#primeri-za-ceni" className="underline underline-offset-2">Примерни цени</a>
                <a href="#realizirani-kuhni" className="underline underline-offset-2">Реализирани кухни</a>
              </div>

              <ul className="space-y-2">
                {facts.map((fact) => (
                  <li
                    key={fact}
                    className="flex items-center gap-3"
                    style={{
                      padding: '10px 14px', borderRadius: 12,
                      background: 'rgba(255,255,255,0.72)',
                      border: '1px solid rgba(139,111,71,0.13)',
                    }}
                  >
                    <CheckCircle size={15} style={{ color: '#785E3A', flexShrink: 0 }} aria-hidden="true" />
                    <span className="font-body text-charcoal" style={{ fontSize: '0.88rem', fontWeight: 500 }}>{fact}</span>
                  </li>
                ))}
              </ul>

            </div>

            <div id="zapitvane" style={{ scrollMarginTop: '6rem' }}>
              <div
                className="bg-white rounded-2xl p-8"
                style={{ border: '1px solid #EDE5DA', boxShadow: '0 4px 32px rgba(0,0,0,0.06)' }}
              >
                <h2 className="font-display font-semibold text-charcoal text-xl mb-2">Запитване за кухня</h2>
                <p className="font-body text-warm-gray text-sm mb-6">
                  Прикачете снимки или план и посочете приблизителните размери. Ще обсъдим ориентировъчен бюджет и следващата стъпка.
                </p>
                <QuoteForm defaultCity="София" defaultService="Кухня по поръчка" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="realizirani-kuhni" className="section-py scroll-mt-24 bg-cream">
        <div className="container-main">
          <div className="mb-8 max-w-3xl">
            <h2 className="section-title text-left">Реализирани кухни в София</h2>
            <p className="mt-4 font-body leading-relaxed text-warm-gray">
              Сравнете три кухни, които сме монтирали в София. Снимките показват как сме подредили шкафовете, уредите и работния плот при различни разпределения.
            </p>
          </div>
          <ProjectCards items={sofiaKitchens} />
          <p className="mt-6 font-body text-sm text-warm-gray">
            За сравнение вижте и{' '}
            <Link href="/проекти/kuhnya-s-ostrov-sofia/" className="font-medium text-walnut-dark underline underline-offset-2">
              3D визуализацията на кухня с остров в София
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="primeri-za-ceni" className="section-py scroll-mt-24 bg-warm-white">
        <div className="container-main max-w-3xl">
          <h2 className="section-title text-left">Колко струва кухня по поръчка в София</h2>
          <div className="mt-4 space-y-5 font-body leading-relaxed text-warm-gray">
            <p>
              По публикувания ни ценови ориентир кухня с фронтове от ПДЧ е {formatNumber(chipboardPerMeter)} {currency}/л.м. с ДДС, а вариант с МДФ е {formatNumber(mdfPerMeter)} {currency}/л.м. с ДДС. Линейните метри се измерват по дължината на долния ред шкафове.
            </p>
            <ul className="grid gap-4 sm:grid-cols-2" aria-label="Примерни бюджети с ДДС">
              {budgetExamples.map(({ title, meters, rate }) => (
                <li key={title} className="rounded-2xl border border-sand bg-white p-5 text-charcoal">
                  <p className="font-semibold">{title}</p>
                  <p className="mt-2 text-sm text-warm-gray">{formatNumber(meters)} л.м. × {formatNumber(rate)} {currency}</p>
                  <p className="mt-1 text-xl font-semibold">около {formatNumber(meters * rate)} {currency} с ДДС</p>
                </li>
              ))}
            </ul>
            <p>
              Сметките са ориентировъчни. В писмената оферта описваме конкретните модули, плот и механизми и уточняваме какво е включено за уредите, доставката и монтажа.
            </p>
            <p>
              Вижте{' '}
              <Link href={PRICE_GUIDE_PATH} className="font-medium text-walnut-dark underline underline-offset-2">
                подробните сметки за кухни в София
              </Link>
              .
            </p>
            <a href="#zapitvane" className="btn-primary inline-flex">Изпратете снимки и размери за ориентир</a>
          </div>
        </div>
      </section>

      <ServiceGuide
        eyebrow="Кухни по поръчка"
        title="Как изглежда кухня по поръчка за София"
        intro="Добрата кухня започва от точните размери и честния разговор за това как готвите. Ето кои решения взимаме заедно в 3D проекта."
        sections={sections}
        steps={steps}
        links={guideLinks}
      />

      <GoogleReviews />

      {/* ── FAQ ── */}
      <section className="section-py" style={{ backgroundColor: 'var(--color-cream)' }}>
        <div className="container-main max-w-3xl">
          <div className="text-center mb-10">
            <span className="eyebrow-pill">Въпроси и отговори</span>
            <h2 className="font-display font-bold heading-gradient" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)' }}>
              Въпроси за кухни по поръчка в София
            </h2>
          </div>
          <div className="space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group cursor-pointer"
                style={{ background: 'white', borderRadius: 16, border: '1px solid #EDE5DA', overflow: 'hidden' }}
              >
                <summary
                  className="flex items-center justify-between font-display font-semibold text-charcoal list-none"
                  style={{ fontSize: '1rem', padding: '18px 22px' }}
                >
                  {item.question}
                  <ChevronDown size={18} className="text-walnut group-open:rotate-180 transition-transform flex-shrink-0 ml-3" />
                </summary>
                <div style={{ borderTop: '1px solid #EDE5DA', padding: '16px 22px 20px' }}>
                  <p className="font-body text-warm-gray leading-relaxed" style={{ fontSize: '0.9rem' }}>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="section-py" style={{ backgroundColor: 'var(--color-warm-white)' }}>
        <div
          className="container-main max-w-3xl text-center rounded-2xl bg-white"
          style={{ border: '1px solid #EDE5DA', padding: 'clamp(1.75rem, 5vw, 3rem)', boxShadow: '0 4px 32px rgba(0,0,0,0.06)' }}
        >
          <h2 className="font-display font-bold heading-gradient" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)' }}>
            Вижте кухнята си в 3D, преди да я поръчате
          </h2>
          <p className="font-body text-warm-gray leading-relaxed mt-4 mx-auto" style={{ maxWidth: '36rem', fontSize: '1rem' }}>
            Изпратете размерите и снимки на помещението. 3D проектът е от 100 € и се приспада при поръчка.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <a href="tel:+359876081199" className="btn-primary inline-flex items-center gap-2">
              <Phone size={16} /> 0876 081 199
            </a>
            <a href="#zapitvane" className="btn-outline inline-flex items-center gap-2">
              Изпратете запитване
            </a>
          </div>
          <p className="font-body text-warm-gray mt-6" style={{ fontSize: '0.85rem' }}>
            Търсите гардероб или спалня? Вижте{' '}
            <Link href="/софия/" className="text-walnut font-medium underline underline-offset-2 hover:no-underline">
              мебели по поръчка в София
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
