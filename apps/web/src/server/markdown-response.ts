import {
  applyMarkdownHeaders,
  createNotFoundResponse
} from '@vercel/agent-readability'
import { CDN_CACHE_FOR_ONE_HOUR } from '@/constants/http'
import { MARKDOWN_MEDIA_TYPE } from '@/utils/markdown'
import { renderMarkdownPage, renderNotFoundPage } from './markdown-pages'

export const buildMarkdownResponse = (pathname: string) => {
  const page = renderMarkdownPage(pathname)

  if (!page) {
    return createNotFoundResponse(pathname, { markdown: renderNotFoundPage() })
  }

  const headers = new Headers({
    'Content-Type': `${MARKDOWN_MEDIA_TYPE}; charset=utf-8`,
    'Cache-Control': CDN_CACHE_FOR_ONE_HOUR
  })
  applyMarkdownHeaders(headers, { canonicalUrl: page.url })

  return new Response(page.markdown, { headers })
}
