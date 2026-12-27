import { createFileRoute } from '@tanstack/react-router'
import { buildMarkdownResponse } from '@/server/markdown-response'
import { toPagePathname } from '@/utils/markdown'

export const Route = createFileRoute('/{$page}.md')({
  server: {
    handlers: {
      GET: ({ params }) => {
        return buildMarkdownResponse(toPagePathname(params.page))
      }
    }
  }
})
