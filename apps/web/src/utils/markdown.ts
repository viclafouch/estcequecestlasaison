export const MARKDOWN_MEDIA_TYPE = 'text/markdown'
export const LLMS_PATHNAME = '/llms.txt'

const INDEX_PATHNAME = '/index'

export const buildMarkdownPathname = (pathname: string) => {
  return `${pathname === '/' ? INDEX_PATHNAME : pathname}.md`
}

export const toPagePathname = (markdownName: string) => {
  const pathname = `/${markdownName}`

  return pathname === INDEX_PATHNAME ? '/' : pathname
}
