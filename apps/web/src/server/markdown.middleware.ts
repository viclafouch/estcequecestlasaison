import { createMiddleware } from '@tanstack/react-start'
import {
  acceptsMarkdown,
  applyMarkdownHeaders
} from '@vercel/agent-readability'
import { buildMarkdownResponse } from './markdown-response'

export const markdownMiddleware = createMiddleware().server(
  async ({ next, request, pathname }) => {
    const isSearch = new URL(request.url).searchParams.has('q')

    if (acceptsMarkdown(request) && !isSearch) {
      return buildMarkdownResponse(pathname)
    }

    const result = await next()
    applyMarkdownHeaders(result.response.headers)

    return result
  }
)
