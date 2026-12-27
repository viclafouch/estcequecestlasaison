import { createFileRoute } from '@tanstack/react-router'
import { CDN_CACHE_FOR_ONE_HOUR } from '@/constants/http'
import { renderLlmsTxt } from '@/server/markdown-pages'

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: () => {
        return new Response(renderLlmsTxt(), {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': CDN_CACHE_FOR_ONE_HOUR
          }
        })
      }
    }
  }
})
