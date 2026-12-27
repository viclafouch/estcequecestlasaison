import {
  ALL_MONTHS,
  getCurrentMonth,
  getMonthName,
  type Month,
  type Produce
} from '@estcequecestlasaison/shared'
import {
  getDefaultProduceBadge,
  getSeasonDisplay,
  getSeasonRangeLabel,
  SEASON_STATUS_LABELS
} from '@estcequecestlasaison/shared/season-label'
import {
  getGroupedProduce,
  getProductBySlug,
  PRODUCE_LIST
} from '@estcequecestlasaison/shared/services'
import { CALENDAR_ALL_CONFIG } from '@/constants/calendar'
import { FAQ_ITEMS } from '@/constants/faq'
import { SITE_NAME_DISPLAY } from '@/constants/site'
import { buildUrl } from '@/lib/seo'
import { buildMarkdownPathname, LLMS_PATHNAME } from '@/utils/markdown'

type MarkdownPage = {
  title: string
  description: string
  pathname: string
  body: string
}

const TRAILING_SLASH = /(?<=.)\/$/u

const PRODUCE_TYPE_LABELS = {
  fruit: 'Fruit',
  vegetable: 'Légume'
} as const satisfies Record<Produce['type'], string>

const buildMarkdownUrl = (pathname: string) => {
  return buildUrl(buildMarkdownPathname(pathname))
}

const toSeasonLine = (produce: Produce) => {
  return `- [${produce.name}](${buildMarkdownUrl(`/${produce.slug}`)}): ${getSeasonRangeLabel(produce)}`
}

const toSeasonList = (produceList: Produce[]) => {
  return produceList.map(toSeasonLine).join('\n')
}

const toMonthLine = (produce: Produce, month: Month) => {
  return `- ${getMonthName(month)} : ${SEASON_STATUS_LABELS[produce.seasons[month] ?? 'off']}`
}

const buildHomePage = (): MarkdownPage => {
  const month = getCurrentMonth()
  const monthName = getMonthName(month)
  const { inSeason, comingNextMonth } = getGroupedProduce({
    searchQuery: '',
    category: 'all',
    month
  })

  return {
    title: `Fruits et légumes de saison en France en ${monthName}`,
    description: `Les fruits et légumes de saison en France métropolitaine en ${monthName}, et ceux qui arrivent le mois prochain.`,
    pathname: '/',
    body: [
      `## De saison en ${monthName}`,
      toSeasonList(inSeason),
      '## De saison le mois prochain',
      toSeasonList(comingNextMonth)
    ].join('\n\n')
  }
}

const buildCalendarPage = (): MarkdownPage => {
  return {
    title: CALENDAR_ALL_CONFIG.title,
    description: CALENDAR_ALL_CONFIG.description,
    pathname: CALENDAR_ALL_CONFIG.pathname,
    body: ALL_MONTHS.map((month) => {
      const { inSeason } = getGroupedProduce({
        searchQuery: '',
        category: 'all',
        month
      })
      const names = inSeason.map(({ name }) => {
        return name
      })

      return `## ${getMonthName(month)}\n\n${names.join(', ')}`
    }).join('\n\n')
  }
}

const buildFaqPage = (): MarkdownPage => {
  return {
    title: 'Questions fréquentes',
    description: `Les réponses aux questions sur ${SITE_NAME_DISPLAY}, ses données et le projet.`,
    pathname: '/faq',
    body: FAQ_ITEMS.map(({ question, answer }) => {
      return `## ${question}\n\n${answer}`
    }).join('\n\n')
  }
}

const buildProducePage = (slug: string): MarkdownPage | null => {
  const result = getProductBySlug({ slug })

  if (!result) {
    return null
  }

  const { produce, currentMonth, alternatives } = result
  const { nutrition } = produce
  const monthName = getMonthName(currentMonth)
  const { label, detail } = getSeasonDisplay({
    produce,
    month: currentMonth,
    badge: getDefaultProduceBadge({ produce, month: currentMonth })
  })
  const status = detail === null ? label : `${label} (${detail})`

  return {
    title: `${produce.name} : est-ce que c'est la saison ?`,
    description: `En ${monthName}, en France : ${status}.`,
    pathname: `/${produce.slug}`,
    body: [
      [
        `- Type : ${PRODUCE_TYPE_LABELS[produce.type]}`,
        `- Saison : ${getSeasonRangeLabel(produce)}`,
        `- Origine : ${produce.origin}`,
        `- Calories : ${nutrition.calories} kcal pour 100 g`,
        `- Vitamines : ${nutrition.vitamins.join(', ')}`,
        `- Bienfaits : ${nutrition.benefits}`,
        `- Bien choisir : ${produce.buyingTip}`,
        `- Conservation : ${produce.conservation}`
      ].join('\n'),
      '## Calendrier',
      ALL_MONTHS.map((month) => {
        return toMonthLine(produce, month)
      }).join('\n'),
      ...(alternatives.length > 0
        ? [
            '## De saison en ce moment, à la place',
            alternatives
              .map(({ name, slug: alternativeSlug }) => {
                return `- [${name}](${buildMarkdownUrl(`/${alternativeSlug}`)})`
              })
              .join('\n')
          ]
        : [])
    ].join('\n\n')
  }
}

const toRoutedPathname = (pathname: string) => {
  return pathname.toLowerCase().replace(TRAILING_SLASH, '')
}

const findPage = (pathname: string) => {
  switch (pathname) {
    case '/':
      return buildHomePage()
    case '/calendrier':
      return buildCalendarPage()
    case '/faq':
      return buildFaqPage()
    default:
      return buildProducePage(pathname.slice(1))
  }
}

export const renderNotFoundPage = () => {
  return `# Page introuvable\n\nToutes les pages du site : ${buildUrl(LLMS_PATHNAME)}\n`
}

export const renderMarkdownPage = (pathname: string) => {
  const page = findPage(toRoutedPathname(pathname))

  if (!page) {
    return null
  }

  const url = buildUrl(page.pathname)
  const markdown = [
    [
      '---',
      `title: ${JSON.stringify(page.title)}`,
      `description: ${JSON.stringify(page.description)}`,
      `url: ${url}`,
      '---'
    ].join('\n'),
    `> Toutes les pages du site : ${buildUrl(LLMS_PATHNAME)}`,
    `# ${page.title}`,
    page.description,
    page.body
  ].join('\n\n')

  return { markdown: `${markdown}\n`, url }
}

const toProduceSection = (type: Produce['type']) => {
  const produceList = PRODUCE_LIST.filter((produce) => {
    return produce.type === type
  }).toSorted((left, right) => {
    return left.name.localeCompare(right.name, 'fr')
  })

  return toSeasonList(produceList)
}

export const renderLlmsTxt = () => {
  const sections = [
    `# ${SITE_NAME_DISPLAY}`,
    '> Dit si un fruit ou un légume est de saison en France métropolitaine, mois par mois. Gratuit et sans compte, sur le web et sur iPhone.',
    "Les saisons sont les mêmes chaque année. Chaque lien mène à la version Markdown d'une page. Son champ `url` donne l'adresse de la page à montrer à une personne.",
    '## Pages',
    [
      `- [De saison ce mois-ci](${buildMarkdownUrl('/')}): les produits de saison en ce moment, et ceux du mois prochain`,
      `- [Calendrier](${buildMarkdownUrl('/calendrier')}): les produits de saison, pour chacun des douze mois`,
      `- [Questions fréquentes](${buildMarkdownUrl('/faq')}): les sources des données et le sens des indicateurs`
    ].join('\n'),
    '## Fruits',
    toProduceSection('fruit'),
    '## Légumes',
    toProduceSection('vegetable')
  ]

  return `${sections.join('\n\n')}\n`
}
