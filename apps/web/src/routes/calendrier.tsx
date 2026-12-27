import { createFileRoute } from '@tanstack/react-router'
import { CalendarPageContent } from '@/components/calendar-page'
import { SiteHeader } from '@/components/site-header'
import { CALENDAR_ALL_CONFIG } from '@/constants/calendar'
import { calendarOptions } from '@/constants/queries'
import {
  calendarBreadcrumbJsonLd,
  calendarItemListJsonLd,
  seo
} from '@/lib/seo'
import { markdownMiddleware } from '@/server/markdown.middleware'

const CalendarPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />
      <CalendarPageContent
        title={CALENDAR_ALL_CONFIG.title}
        description={CALENDAR_ALL_CONFIG.description}
      />
    </div>
  )
}

export const Route = createFileRoute('/calendrier')({
  server: { middleware: [markdownMiddleware] },
  loader: async ({ context: { queryClient } }) => {
    return queryClient.query({
      ...calendarOptions(),
      staleTime: 'static'
    })
  },
  head: ({ loaderData }) => {
    const { title, description, keywords, pathname, breadcrumbs } =
      CALENDAR_ALL_CONFIG

    return {
      ...seo({ title, description, keywords, pathname, hasMarkdown: true }),
      scripts: [
        calendarBreadcrumbJsonLd(breadcrumbs),
        calendarItemListJsonLd({
          items: loaderData?.produceList ?? [],
          listName: title,
          pathname
        })
      ].map((schema) => {
        return { type: 'application/ld+json', children: schema }
      })
    }
  },
  component: CalendarPage
})
