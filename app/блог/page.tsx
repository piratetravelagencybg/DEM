import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Badge from '@/components/ui/Badge'
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema'
import SectionHeader from '@/components/ui/SectionHeader'
import {
  blogPosts,
  formatBlogDate,
  type BlogImage,
  type BlogPost,
} from '@/data/blog-posts'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Блог за мебели и интериор | Дом Експерт Мебел',
  description:
    'Практични съвети за кухни, гардероби, готови мебели, измерване, материали и обзавеждане. Научете как да планирате правилния избор и поръчка.',
  path: '/блог/',
  image: '/images/og/home.webp',
  imageAlt: 'Блог на Дом Експерт Мебел',
})

function ImageCaption({ image }: { image: BlogImage }) {
  if (image.kind === 'stock' && image.sourceUrl) {
    return (
      <a
        href={image.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-white/40 underline-offset-2 hover:text-white"
      >
        {image.caption}
      </a>
    )
  }

  return <span>{image.caption}</span>
}

function PostMedia({
  post,
  priority = false,
  sizes,
  featured = false,
}: {
  post: BlogPost
  priority?: boolean
  sizes: string
  featured?: boolean
}) {
  const image = post.heroImage

  return (
    <figure className="flex min-w-0 flex-col bg-charcoal">
      <Link
        href={`/блог/${post.slug}/`}
        aria-label={`Прочетете: ${post.title}`}
        className={
          featured
            ? 'group/image relative min-h-64 flex-1 overflow-hidden lg:min-h-[360px]'
            : 'group/image relative aspect-video overflow-hidden'
        }
      >
        <Image
          src={image.src}
          alt={image.caption ? `${image.alt}. ${image.caption}` : image.alt}
          fill
          className="object-cover transition-transform duration-500 group-hover/image:scale-[1.03]"
          sizes={sizes}
          priority={priority}
        />
      </Link>
      {image.caption && (
        <figcaption className="px-4 py-2 font-body text-[11px] leading-relaxed text-white/75">
          <ImageCaption image={image} />
        </figcaption>
      )}
    </figure>
  )
}

const blogCollectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': 'https://domexpertmebel.com/блог/#blog',
  url: 'https://domexpertmebel.com/блог/',
  name: 'Блог на Дом Експерт Мебел',
  inLanguage: 'bg-BG',
  publisher: { '@id': 'https://domexpertmebel.com/#organization' },
  isPartOf: { '@id': 'https://domexpertmebel.com/#website' },
  blogPost: blogPosts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    url: `https://domexpertmebel.com/блог/${post.slug}/`,
    datePublished: post.date,
    dateModified: post.dateModified || post.date,
  })),
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  if (!featured) return null

  return (
    <div className="bg-cream pt-24 section-py">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema).replace(/</g, '\\u003c') }}
      />
      <BreadcrumbSchema items={[
        { name: 'Начало', url: 'https://domexpertmebel.com/' },
        { name: 'Блог', url: 'https://domexpertmebel.com/блог/' },
      ]} />
      <div className="container-main">
        <SectionHeader
          level={1}
          eyebrow="Блог"
          title="Практични съвети за мебели и обзавеждане"
          subtitle="Подробни ръководства за планиране, размери, материали, мебели по поръчка и избор на готово обзавеждане."
        />

        <article className="mb-10 grid overflow-hidden rounded-card bg-warm-white shadow-sm lg:grid-cols-2">
          <PostMedia
            post={featured}
            priority
            featured
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="flex flex-col justify-center p-7 sm:p-9">
            <Badge variant="walnut" className="mb-4 self-start">
              {featured.category}
            </Badge>
            <h2 className="mb-3 font-display text-2xl font-semibold text-charcoal lg:text-3xl">
              <Link
                href={`/блог/${featured.slug}/`}
                className="transition-colors hover:text-walnut"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="mb-5 font-body leading-relaxed text-warm-gray">
              {featured.description}
            </p>
            <p className="mb-5 font-body text-xs text-warm-gray">
              <time dateTime={featured.date}>{formatBlogDate(featured.date)}</time>
              {' · '}
              {featured.readingTimeMinutes} мин четене
            </p>
            <Link
              href={`/блог/${featured.slug}/`}
              className="font-body text-sm font-semibold text-walnut hover:underline"
            >
              Прочетете статията →
            </Link>
          </div>
        </article>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col overflow-hidden rounded-card bg-warm-white shadow-sm transition-shadow hover:shadow-md"
            >
              <PostMedia
                post={post}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
              <div className="flex flex-1 flex-col p-5">
                <Badge variant="default" className="mb-3 self-start text-xs">
                  {post.category}
                </Badge>
                <h2 className="mb-2 line-clamp-2 font-display text-lg font-semibold text-charcoal">
                  <Link
                    href={`/блог/${post.slug}/`}
                    className="transition-colors hover:text-walnut"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mb-4 line-clamp-3 flex-1 font-body text-sm leading-relaxed text-warm-gray">
                  {post.description}
                </p>
                <p className="font-body text-xs text-warm-gray">
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  {' · '}
                  {post.readingTimeMinutes} мин четене
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
