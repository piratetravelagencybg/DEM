import Image from 'next/image'
import Link from 'next/link'
import { WHOLE_HOME_OFFER } from '@/lib/whole-home'
import { virtualInteriorAnchor } from './VirtualInteriorPreview'
import styles from './WholeHomeOffer.module.css'

const { tiers } = WHOLE_HOME_OFFER
const exampleArea = 72
const exampleFurniturePrice = 12_000
const exampleTier = tiers.reduce<(typeof tiers)[number]>((current, tier) => tier.minimumArea <= exampleArea ? tier : current, tiers[0])
const exampleSavings = exampleFurniturePrice * exampleTier.discount / 100
const euro = new Intl.NumberFormat('bg-BG', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: true })

export default function WholeHomeOfferSection({ quoteHref }: { quoteHref?: string }) {
  return (
    <section id={quoteHref ? WHOLE_HOME_OFFER.sectionId : undefined} className={styles.feature} aria-labelledby="whole-home-offer-title">
      <div className="container-main">
        <div className={styles.offer}>
          <div className={styles.intro}>
            <figure className={styles.photo}>
              <Image
                src="/images/visualizations/02-home-hero-open-plan-kitchen-02.webp"
                alt="Примерен интериор с кухня, трапезария и дневна в общо пространство"
                fill
                sizes="(max-width: 959px) 100vw, 54vw"
              />
              <figcaption>Примерна 3D визуализация</figcaption>
            </figure>
            <div className={styles.introText}>
              <h2 id="whole-home-offer-title">Дизайн и мебели за целия дом</h2>
              <p>Проектираме целия интериор, изработваме мебелите по размер и ги монтираме на място.</p>
              {!quoteHref && (
                <Link className={styles.virtualLink} href={`${WHOLE_HOME_OFFER.servicePath}#${virtualInteriorAnchor}`}>
                  Виртуална разходка с очила от 2027 г.
                </Link>
              )}
            </div>
          </div>

          <div className={styles.details}>
            <h3 id="furniture-discount-title">Отстъпка при обща поръчка</h3>
            <p>При обща поръчка за интериорен проект и изработка от нас приспадаме отстъпката от цената на мебелите. Броим площта на помещенията в офертата.</p>

            <table className={styles.rates} aria-labelledby="furniture-discount-title">
              <thead>
                <tr>
                  <th scope="col">Площ в офертата</th>
                  <th scope="col">Отстъпка върху мебелите</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map(({ minimumArea, discount }, index) => {
                  const next = tiers[index + 1]
                  return (
                    <tr key={minimumArea}>
                      <th scope="row">{next ? `${minimumArea} до под ${next.minimumArea} м²` : `${minimumArea} м² и повече`}</th>
                      <td><strong>{discount}%</strong></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            <div className={styles.example}>
              <p>Пример за <strong>{exampleArea} м²</strong> и мебели за <strong>{euro.format(exampleFurniturePrice)}</strong></p>
              <p>С <strong>{exampleTier.discount}% отстъпка</strong> спестявате <strong>{euro.format(exampleSavings)}</strong>. Крайната цена на мебелите е <strong>{euro.format(exampleFurniturePrice - exampleSavings)}</strong>.</p>
            </div>

            <p className={styles.terms}>Отстъпката започва от {tiers[0].minimumArea} м². Интериорният проект, уредите, доставката и монтажът са отделни позиции.</p>
            {quoteHref ? (
              <a href={quoteHref} className={styles.cta}>Изпратете план за оферта</a>
            ) : (
              <Link href={WHOLE_HOME_OFFER.servicePath} className={styles.cta}>Вижте интериорния дизайн</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
