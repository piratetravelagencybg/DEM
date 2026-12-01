import Image from 'next/image'
import Link from 'next/link'
import { interiorDesignPriceAnchor } from './InteriorDesignPricing'
import styles from './InteriorDesign.module.css'

export default function InteriorDesignHero({ city, quoteHref }: { city?: 'София'; quoteHref: string }) {
  const image = city
    ? '/images/visualizations/11-modern-kitchen-gold-accents-01.webp'
    : '/images/visualizations/19-modern-bedroom-neutral-01.webp'

  return (
    <section className={styles.hero} aria-labelledby="interior-design-title">
      <Image
        src={image}
        alt={city ? '3D визуализация на кухня с остров и топли дървесни тонове' : '3D визуализация на спалня с вградени гардероби и дневна светлина'}
        fill
        priority
        sizes="100vw"
        className={styles.heroPhoto}
      />
      <div className={`container-main ${styles.heroInner}`}>
        <nav className={styles.breadcrumb} aria-label="Навигация в сайта">
          <Link href="/">Начало</Link>
          <span aria-hidden="true">/</span>
          <Link href={city ? '/софия/' : '/услуги/'}>{city ?? 'Услуги'}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Интериорен дизайн</span>
        </nav>
        <h1 id="interior-design-title" className={styles.heroTitle}>
          <span>Интериорен дизайн</span>{' '}
          <span>{city ? `в ${city}` : 'на жилища'}</span>
        </h1>
        <p className={styles.heroSummary}>
          {city
            ? 'Интериорен проект и мебели по поръчка за вашето жилище в София. От първия план до монтажа работите с един екип.'
            : 'Обмисляме разпределението, материалите и мебелите като един проект. Виждате жилището си в 3D, преди да започне изработката.'}
        </p>
        <div className={styles.heroActions}>
          <a href={quoteHref} className={styles.heroPrimary}>Изпратете план</a>
          <a href={`#${interiorDesignPriceAnchor}`} className={styles.heroSecondary}>Вижте цените</a>
        </div>
      </div>
      <p className={styles.heroCaption}>Примерна 3D визуализация</p>
    </section>
  )
}
