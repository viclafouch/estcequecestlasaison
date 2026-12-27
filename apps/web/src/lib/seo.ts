import type {
  BreadcrumbList,
  FAQPage,
  ItemList,
  Thing,
  WithContext
} from 'schema-dts'
import {
  type Month,
  type Produce,
  getMonthName,
  matchIsInSeasonAllYear
} from '@estcequecestlasaison/shared'
import { getSeasonRangeLabel } from '@estcequecestlasaison/shared/season-label'
import { SITE_NAME } from '@/constants/site'
import { clientEnv } from '@/env'
import { buildMarkdownPathname, MARKDOWN_MEDIA_TYPE } from '@/utils/markdown'

const OG_IMAGE_WIDTH = 1200
const OG_IMAGE_HEIGHT = 630
const DEFAULT_OG_IMAGE = '/images/og/default.png'

type SeoParams = {
  title: string
  description?: string
  image?: string
  imageAlt?: string
  keywords?: string
  pathname?: string
  hasMarkdown?: boolean
}

export function buildUrl(pathname: string) {
  try {
    return new URL(pathname, clientEnv.VITE_SITE_URL).href
  } catch {
    return clientEnv.VITE_SITE_URL
  }
}

function buildOgImageUrl(image: string | undefined) {
  const imagePath = image ?? DEFAULT_OG_IMAGE

  if (imagePath.startsWith('http')) {
    return imagePath
  }

  return new URL(imagePath, clientEnv.VITE_SITE_URL).href
}

export function seo({
  title,
  description,
  keywords,
  image,
  imageAlt,
  pathname = '/',
  hasMarkdown = false
}: SeoParams) {
  const url = buildUrl(pathname)
  const ogImage = buildOgImageUrl(image)
  const ogImageAlt = imageAlt ?? `${title} - ${SITE_NAME}`

  const baseMeta = [
    { title },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:title', content: title },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: 'fr_FR' },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:width', content: String(OG_IMAGE_WIDTH) },
    { property: 'og:image:height', content: String(OG_IMAGE_HEIGHT) },
    { property: 'og:image:alt', content: ogImageAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:image', content: ogImage },
    { name: 'twitter:image:alt', content: ogImageAlt }
  ]

  const descriptionMeta = description
    ? [
        { name: 'description', content: description },
        { property: 'og:description', content: description },
        { name: 'twitter:description', content: description }
      ]
    : []

  const keywordsMeta = keywords ? [{ name: 'keywords', content: keywords }] : []

  const meta = [...baseMeta, ...descriptionMeta, ...keywordsMeta]
  const links = [
    { rel: 'canonical', href: url },
    { rel: 'alternate', hrefLang: 'fr', href: url },
    ...(hasMarkdown
      ? [
          {
            rel: 'alternate',
            type: MARKDOWN_MEDIA_TYPE,
            href: buildUrl(buildMarkdownPathname(pathname))
          }
        ]
      : [])
  ]

  return { meta, links }
}

function getSeasonStatusLabel(produce: Produce, month: Month) {
  if (matchIsInSeasonAllYear(produce)) {
    return "Disponible toute l'année"
  }

  const intensity = produce.seasons[month]

  if (intensity === 'peak') {
    return 'En pleine saison'
  }

  if (intensity === 'partial') {
    return 'Début ou fin de saison'
  }

  return 'Hors saison'
}

function getVitaminsLabel(vitamins: string[]) {
  if (vitamins.length === 0) {
    return ''
  }

  return `Riche en vitamines ${vitamins.join(', ')}`
}

type ProduceSeoParams = {
  produce: Produce
  month: Month
}

function getSeoTitleSuffix(produce: Produce, month: Month, monthName: string) {
  if (matchIsInSeasonAllYear(produce)) {
    return "disponible toute l'année"
  }

  const intensity = produce.seasons[month]

  if (intensity === 'peak') {
    return `en pleine saison en ${monthName}`
  }

  if (intensity === 'partial') {
    return `en saison en ${monthName}`
  }

  return `hors saison en ${monthName}`
}

function getSeoDescriptionIntro(
  produce: Produce,
  month: Month,
  monthName: string
) {
  if (matchIsInSeasonAllYear(produce)) {
    return `${produce.name} est disponible toute l'année`
  }

  if (produce.seasons[month]) {
    return `${produce.name} est en saison en ${monthName}`
  }

  return `${produce.name} est hors saison en ${monthName}`
}

export function produceSeo({ produce, month }: ProduceSeoParams) {
  const seasonRange = getSeasonRangeLabel(produce)
  const vitaminsLabel = getVitaminsLabel(produce.nutrition.vitamins)
  const typeLabel = produce.type === 'fruit' ? 'fruit' : 'légume'
  const monthName = getMonthName(month)
  const isInSeason =
    matchIsInSeasonAllYear(produce) || Boolean(produce.seasons[month])

  const descriptionCta = isInSeason
    ? `Calendrier, nutrition et conseils pour bien choisir ce ${typeLabel}.`
    : `Découvrez les alternatives de saison et le calendrier complet de ce ${typeLabel}.`

  const descriptionParts = [
    getSeoDescriptionIntro(produce, month, monthName),
    matchIsInSeasonAllYear(produce) ? null : `Saison : ${seasonRange}`,
    vitaminsLabel,
    descriptionCta
  ].filter(Boolean)

  const result = seo({
    title: `${produce.name} : ${getSeoTitleSuffix(produce, month, monthName)}`,
    description: `${descriptionParts.join('. ')}.`,
    keywords: `${produce.name.toLowerCase()}, saison ${produce.name.toLowerCase()}, est-ce que c'est la saison ${produce.name.toLowerCase()}, ${typeLabel} de saison, calendrier saisonnalité ${produce.name.toLowerCase()}`,
    pathname: `/${produce.slug}`,
    hasMarkdown: true,
    image: `/images/og/${produce.slug}.png`,
    imageAlt: `${produce.name} - ${typeLabel} de saison`
  })

  return {
    ...result,
    links: [
      ...result.links,
      {
        rel: 'preload',
        as: 'image',
        type: 'image/webp',
        href: `/images/produce/${produce.slug}-512w.webp`
      }
    ]
  }
}

function buildBreadcrumbList(produce: Produce): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: buildUrl('/')
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: produce.name,
        item: buildUrl(`/${produce.slug}`)
      }
    ]
  }
}

function buildProductThing(produce: Produce): WithContext<Thing> {
  const seasonRange = getSeasonRangeLabel(produce)
  const typeLabel = produce.type === 'fruit' ? 'Fruit' : 'Légume'
  const vitaminsLabel = getVitaminsLabel(produce.nutrition.vitamins)

  const descriptionParts = [
    `${produce.name} - ${typeLabel} de saison`,
    `Saison : ${seasonRange}`,
    `${produce.nutrition.calories} kcal pour 100g`,
    vitaminsLabel,
    produce.nutrition.benefits
  ].filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'Thing',
    name: produce.name,
    description: `${descriptionParts.join('. ')}.`,
    url: buildUrl(`/${produce.slug}`),
    image: buildUrl(`/images/produce/${produce.slug}-512w.webp`)
  }
}

type BreadcrumbItem = {
  name: string
  pathname: string
}

export function calendarBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const breadcrumb: WithContext<BreadcrumbList> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      return {
        '@type': 'ListItem' as const,
        position: index + 1,
        name: item.name,
        item: buildUrl(item.pathname)
      }
    })
  }

  return JSON.stringify(breadcrumb)
}

type CalendarItemListParams = {
  items: Pick<Produce, 'slug' | 'name'>[]
  listName: string
  pathname: string
}

export function calendarItemListJsonLd({
  items,
  listName,
  pathname
}: CalendarItemListParams) {
  const itemList: WithContext<ItemList> = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    url: buildUrl(pathname),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => {
      return {
        '@type': 'ListItem' as const,
        position: index + 1,
        name: item.name,
        url: buildUrl(`/${item.slug}`)
      }
    })
  }

  return JSON.stringify(itemList)
}

export function produceJsonLd({ produce, month }: ProduceSeoParams) {
  const statusLabel = getSeasonStatusLabel(produce, month)
  const seasonRange = getSeasonRangeLabel(produce)
  const vitaminsLabel = getVitaminsLabel(produce.nutrition.vitamins)

  const answerParts = [
    `${produce.name} : ${statusLabel.toLowerCase()}`,
    `Saison : ${seasonRange}`,
    vitaminsLabel,
    produce.nutrition.benefits
  ].filter(Boolean)

  const faqSchema: WithContext<FAQPage> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `${produce.name} : est-ce que c'est la saison ?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${answerParts.join('. ')}.`
        }
      }
    ]
  }

  const schemas: WithContext<BreadcrumbList | FAQPage | Thing>[] = [
    faqSchema,
    buildBreadcrumbList(produce),
    buildProductThing(produce)
  ]

  return schemas.map((schema) => {
    return JSON.stringify(schema)
  })
}
