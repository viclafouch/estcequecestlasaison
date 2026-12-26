import Fuse from 'fuse.js'
import produceJson from '#src/data/produce.json' with { type: 'json' }
import type { Produce } from '#src/types'

// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- TypeScript widens the literals of a JSON import to string, and this JSON ships with the package
export const PRODUCE_LIST = produceJson as Produce[]

const fuseInstance = new Fuse(PRODUCE_LIST, {
  keys: ['name'],
  threshold: 0.3,
  ignoreDiacritics: true
})

export function searchProduce(query: string) {
  const trimmed = query.trim()

  if (!trimmed) {
    return []
  }

  return fuseInstance.search(trimmed).map((result) => {
    return result.item
  })
}
