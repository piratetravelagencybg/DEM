import Image from 'next/image'
import Link from 'next/link'
import { getImageCredit } from '@/lib/image-credits'
import { WHOLE_HOME_OFFER } from '@/lib/whole-home'
import VirtualInteriorPreview from './VirtualInteriorPreview'
import styles from './InteriorDesign.module.css'

const deliverables = [
  {
    title: 'План на помещенията',
    image: '/images/stock/floor-plan-unsplash.webp',
    alt: 'Ръка чертае план на жилище',
    text: 'На плана виждате къде ще са мебелите, уредите и проходите. Съобразяваме размерите с вратите, прозорците и изводите.',
  },
  {
    title: 'Материали и осветление',
    image: '/images/stock/material-samples-pexels.webp',
    alt: 'Мостри на материали и цветове за интериор',
    text: 'Виждате как се съчетават настилките, плотовете и цветовете. Уточняваме светлината за работа, почивка и акценти.',
  },
  {
    title: '3D визуализации',
    image: '/images/visualizations/11-modern-kitchen-gold-accents-01.webp',
    alt: 'Примерна 3D визуализация на кухня с остров',
    text: 'Разглеждате стаите от няколко ъгъла. Обсъждаме промени, преди да изберем окончателните материали и размери.',
    caption: 'Примерна 3D визуализация',
  },
  {
    title: 'Чертежи и оферта',
    image: '/images/stock/assembly-tools-pexels.webp',
    alt: 'Чертеж на мебел и инструменти за монтаж',
    text: 'Получавате чертежи, размери и списък с материали. При изработка от нас даваме цена за мебелите във всяко помещение.',
  },
]

const rooms = [
  {
    title: 'Кухня и трапезария',
    image: '/images/visualizations/05-modern-kitchen-oak-01.webp',
    alt: 'Кухня в дървесни тонове с осветен работен плот',
    text: 'Подреждаме мивката, котлоните, хладилника и работния плот според начина, по който готвите. Съобразяваме чекмеджетата с миялната, мястото за високи уреди и достъпа до контактите. Ако искате остров, проверяваме проходите от двете му страни и мястото за столове. В общо помещение съгласуваме цветовете и височините на мебелите с трапезарията.',
    link: { href: '/услуги/кухни-по-поръчка/', label: 'Кухни по поръчка' },
  },
  {
    title: 'Дневна',
    image: '/images/visualizations/04-home-hero-open-plan-kitchen-04.webp',
    alt: 'Дневна с мека мебел в отворено пространство към кухнята',
    text: 'Разполагаме дивана и ТВ зоната спрямо прозорците, така че да се движите удобно и екранът да не попада в най-силния отблясък. Планираме контактите, скритото окабеляване, библиотеката и затвореното съхранение. При малка дневна използваме дължината на стените и подбираме размери на мебелите, които оставят място за преминаване.',
    link: { href: '/услуги/дневни-по-поръчка/', label: 'Мебели за дневна' },
  },
  {
    title: 'Спалня, гардеробна и антре',
    image: '/images/visualizations/20-modern-wardrobe-walk-in-01.webp',
    alt: 'Гардеробна с открити рафтове, чекмеджета и осветление',
    text: 'В спалнята проверяваме мястото около леглото, отварянето на гардеробите и достъпа до нощното осветление. Разпределяме лостовете, рафтовете и чекмеджетата според дрехите и вещите ви. За антрето предвиждаме удобна зона за обуване и места за якета, обувки и багаж. При тесен проход сравняваме плъзгащи врати, по-плитки шкафове и открити ниши.',
    link: { href: '/услуги/спални-по-поръчка/', label: 'Спални по поръчка' },
  },
]

const steps = [
  {
    title: 'Изпращате план и приоритети',
    text: 'За първия разговор стигат градът, приблизителна квадратура, план или снимки и списък с помещения. Споделете и кои мебели запазвате, имате ли закупени уреди и в какъв период искате да започне монтажът. Ако започваме дистанционно, уточняваме какви размери са нужни за първите варианти.',
  },
  {
    title: 'Уточняваме концепцията и бюджета',
    text: 'Предлагаме разпределение, материали и цветова посока. Решаваме кои елементи са важни за ежедневието и къде по-семпло изпълнение покрива същата нужда. Например можем да предвидим по-устойчив плот за кухнята и да използваме същия дървесен декор в кухнята и дневната, за да свържем визуално зоните.',
  },
  {
    title: 'Одобрявате 3D проекта и офертата',
    text: 'Разглеждаме всяка стая и проверяваме основните решения по мебели, осветление и съхранение. След избора на материали уточняваме отделно цената на интериорния проект и цената на мебелите. При обща поръчка проверяваме площта за пакетната отстъпка и описваме начислената сума в офертата.',
  },
  {
    title: 'Замерваме, изработваме и монтираме',
    text: 'Преди производство проверяваме реалните размери, изводите и монтажните условия на място. Изработваме мебелите в работилницата ни в Благоевград. Съгласуваме доставката с готовността на обекта и казваме какво трябва да е приключило преди монтажа, например настилки, боядисване или подготовка на изводи.',
  },
]

function DesignImage({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className={styles.storyPhoto}>
      <Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, 50vw" />
      <figcaption>Примерна 3D визуализация</figcaption>
    </figure>
  )
}

export default function InteriorDesignStory({ quoteHref }: { quoteHref: string }) {
  return (
    <div data-interior-design-story>
      <section className={styles.opening} aria-labelledby="design-opening-title">
        <div className={`container-main ${styles.openingLayout}`}>
          <div>
            <h2 id="design-opening-title" className={styles.storyTitle}>Започваме от вашия план</h2>
            <p className={styles.storyIntro}>Разказвате ни как ползвате дома си. Заедно решаваме къде да са мебелите, осветлението и местата за съхранение.</p>
            <dl className={styles.openingChoices}>
              <div>
                <dt>За ново жилище</dt>
                <dd>Изпратете архитектурния план. Ще уточним мебелите, уредите и осветлението, докато изводите още могат да се местят.</dd>
              </div>
              <div>
                <dt>При обновяване</dt>
                <dd>Започваме със снимки и размери. Кажете кои мебели искате да запазите и кои стаи да променим първо.</dd>
              </div>
            </dl>
          </div>
          <DesignImage src="/images/visualizations/07-modern-kitchen-island-01.webp" alt="Разпределение на кухня с остров и свободни проходи" />
        </div>
      </section>

      <section className={styles.scope} aria-labelledby="design-scope-title">
        <div className="container-main">
          <div className={styles.scopeHeading}>
            <h2 id="design-scope-title" className={styles.storyTitle}>Какво получавате с проекта</h2>
            <p className={styles.storyIntro}>Уточнявате разпределението и вида на жилището, преди да започне изработката.</p>
          </div>
          <ul className={styles.scopeCards}>
            {deliverables.map(({ title, image, alt, text, caption }) => {
              const credit = getImageCredit(image)
              return (
                <li className={styles.scopeCard} key={title}>
                  <figure className={styles.scopeImage}>
                    <Image src={image} alt={alt} fill sizes="(max-width: 599px) 118px, (max-width: 959px) 50vw, 25vw" />
                  </figure>
                  <div className={styles.scopeCardCopy}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    {credit ? (
                      <a className={styles.scopeCredit} href={credit.sourceUrl} target="_blank" rel="noreferrer">{credit.label}</a>
                    ) : caption && <span className={styles.scopeCredit}>{caption}</span>}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <VirtualInteriorPreview quoteHref={quoteHref} />

      <section className={styles.rooms} aria-labelledby="design-rooms-title">
        <div className="container-main">
          <h2 id="design-rooms-title" className={styles.storyTitle}>По решение за всяко помещение</h2>
          <p className={styles.storyIntro}>При отворени помещения планираме заедно кухнята, дневната и трапезарията. В останалата част от дома използваме същата палитра и адаптираме мебелите към нуждите на всяка стая.</p>
          <div className={styles.roomGrid}>
            {rooms.map(({ title, image, alt, text, link }) => (
              <article className={styles.room} key={title}>
                <DesignImage src={image} alt={alt} />
                <div className={styles.roomBody}>
                  <h3>{title}</h3>
                  <p className={styles.storyText}>{text}</p>
                  <p className={styles.storyText}><Link href={link.href}>{link.label}</Link></p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="design-process-title">
        <div className={`container-main ${styles.processLayout}`}>
          <div>
            <h2 id="design-process-title" className={styles.storyTitle}>От първия план до монтажа</h2>
            <div className={styles.storyIntro}>
              <p>Можете да възложите интериорния проект самостоятелно или да поръчате мебелите от одобрения проект. При обща поръчка за проект и изработка вижте <a href={`#${WHOLE_HOME_OFFER.sectionId}`}>отстъпките за цялостно обзавеждане</a> според площта на включените помещения.</p>
              <p>Организираме оглед и монтаж в Благоевград, София и региона. За имот в Банско или Разлог вижте как протича <Link href="/услуги/обзавеждане-на-ваканционни-апартаменти/">обзавеждането на ваканционен апартамент</Link>. Ако жилището е в столицата, на страницата <Link href="/софия/интериорен-дизайн/">интериорен дизайн в София</Link> има конкретна информация за огледа и изпълнението там.</p>
            </div>
          </div>
          <ol className={styles.processList}>
            {steps.map(({ title, text }) => <li key={title}><h3>{title}</h3><p className={styles.storyText}>{text}</p></li>)}
          </ol>
        </div>
      </section>
    </div>
  )
}
