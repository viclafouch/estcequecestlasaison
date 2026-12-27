import { describe, expect, it } from 'vitest'
import { toPagePathname } from '@/utils/markdown'
import { renderLlmsTxt } from '../markdown-pages'
import { buildMarkdownResponse } from '../markdown-response'

const SITE_URL = 'https://site.test'
const HTTP_OK = 200
const HTTP_NOT_FOUND = 404

const readMarkdownPathnames = (markdown: string) => {
  return [...markdown.matchAll(/\]\((?<url>[^)]+)\)/gu)].map((match) => {
    const { origin, pathname } = new URL(match.groups?.url ?? '')
    expect(origin).toBe(SITE_URL)

    return pathname
  })
}

describe('buildMarkdownResponse', () => {
  it('names the page to show a person, for the caches and for the search engines', () => {
    const { status, headers } = buildMarkdownResponse('/pomme')

    expect(status).toBe(HTTP_OK)
    expect(headers.get('Content-Type')).toBe('text/markdown; charset=utf-8')
    expect(headers.get('Vary')).toBe('Accept')
    expect(headers.get('Link')).toBe(`<${SITE_URL}/pomme>; rel="canonical"`)
  })

  it.each(['/Pomme', '/pomme/', '/FAQ', '/calendrier/', '/'])(
    'finds %s, as the page does',
    (pathname) => {
      expect(buildMarkdownResponse(pathname).status).toBe(HTTP_OK)
    }
  )

  it('answers a missing page with a 404 that leads to the index', async () => {
    const response = buildMarkdownResponse('/licorne')

    expect(response.status).toBe(HTTP_NOT_FOUND)
    await expect(response.text()).resolves.toContain(`${SITE_URL}/llms.txt`)
  })
})

describe('renderLlmsTxt', () => {
  it('leads to pages that all exist', () => {
    const pathnames = readMarkdownPathnames(renderLlmsTxt())
    const missing = pathnames.filter((pathname) => {
      const name = pathname.slice(1).replace(/\.md$/u, '')

      return buildMarkdownResponse(toPagePathname(name)).status !== HTTP_OK
    })

    expect(pathnames).toContain('/pomme.md')
    expect(missing).toStrictEqual([])
  })

  it('gives every product its season', () => {
    expect(renderLlmsTxt()).not.toMatch(/\): *$/mu)
  })
})
