import Image from 'next/image'
import styles from './InteriorDesign.module.css'

export const virtualInteriorAnchor = 'virtualna-realnost'

export default function VirtualInteriorPreview({ quoteHref }: { quoteHref: string }) {
  return (
    <section id={virtualInteriorAnchor} className={styles.virtual} aria-labelledby="virtual-interior-title">
      <div className="container-main">
        <div className={styles.virtualLayout}>
          <div className={styles.virtualCopy}>
            <p className={styles.virtualDate}>Виртуална реалност от 2027 г.</p>
            <h2 id="virtual-interior-title" className={styles.storyTitle}>Разходете се в бъдещия си дом</h2>
            <p className={styles.storyIntro}>С очила за виртуална реалност ще видите как ще изглежда домът ви, сякаш сте в него. Ще можете да разгледате стаите и да прецените разпределението, мебелите и осветлението, преди да одобрите проекта.</p>
            <a href={quoteHref}>Обсъдете проекта си</a>
          </div>
          <figure className={styles.virtualPhoto}>
            <Image
              src="/images/visualizations/vr-interior-2027.webp"
              alt="Жена с очила за виртуална реалност в интериор с мебели от орех"
              fill
              sizes="(max-width: 767px) 100vw, 55vw"
            />
            <figcaption>Илюстрация на виртуалния оглед</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
