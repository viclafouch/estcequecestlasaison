import process from 'node:process'

const PAGES_WITHOUT_MARKDOWN = new Set([
  '/cgu',
  '/confidentialite',
  '/mentions-legales'
])

const ACCEPT = {
  browser: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  agent: 'text/markdown, text/html, */*'
} as const satisfies Record<string, string>

type ReadAsParams = {
  visitor: keyof typeof ACCEPT
  pathname: string
}

const readAs = async ({ visitor, pathname }: ReadAsParams) => {
  const response = await fetch(`http://localhost:3000${pathname}`, {
    headers: { Accept: ACCEPT[visitor] }
  })

  return {
    status: response.status,
    mediaType: response.headers.get('Content-Type')?.split(';')[0],
    vary: response.headers.get('Vary') ?? '',
    body: await response.text()
  }
}

const HTTP_OK = 200
const MARKDOWN_LINK =
  /<link rel="alternate" type="text\/markdown" href="(?<address>[^"]+)"/u

const listComplaints = async (pathname: string) => {
  const [page, markdown] = await Promise.all([
    readAs({ visitor: 'browser', pathname }),
    readAs({ visitor: 'agent', pathname })
  ])
  const address = MARKDOWN_LINK.exec(page.body)?.groups?.address
  const linked = address
    ? await readAs({ visitor: 'browser', pathname: new URL(address).pathname })
    : null

  const checks = [
    [page.mediaType === 'text/html', 'a browser does not get HTML'],
    [markdown.mediaType === 'text/markdown', 'an agent gets no Markdown'],
    [
      page.vary.includes('Accept') && markdown.vary.includes('Accept'),
      'no Vary: Accept, a cache would give one format for the other'
    ],
    [linked?.status === HTTP_OK, 'the HTML leads to no Markdown version'],
    [!/\bno(?:image)?ai\b/u.test(page.body), 'asks AI tools to stay away']
  ] as const

  return checks.flatMap(([isHeld, complaint]) => {
    return isHeld ? [] : [`${pathname}: ${complaint}`]
  })
}

const sitemap = await readAs({ visitor: 'browser', pathname: '/sitemap.xml' })
const pathnames = [...sitemap.body.matchAll(/<loc>(?<address>[^<]+)<\/loc>/gu)]
  .map((match) => {
    return new URL(match.groups?.address ?? '').pathname
  })
  .filter((pathname) => {
    return !PAGES_WITHOUT_MARKDOWN.has(pathname)
  })

const complaintsByPage = await Promise.all(pathnames.map(listComplaints))
const complaints = complaintsByPage.flat()

if (pathnames.length === 0) {
  complaints.push('the sitemap holds no page')
}

if (complaints.length > 0) {
  process.stderr.write(`${complaints.join('\n')}\n`)
  process.exitCode = 1
} else {
  process.stdout.write(`${pathnames.length} pages read by an agent.\n`)
}
