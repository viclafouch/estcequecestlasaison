import { describe, expect, it } from 'vitest'
import { searchProduce } from '../produce-data'

describe('searchProduce', () => {
  it.each([
    { query: 'pec', name: 'Pêche' },
    { query: 'mur', name: 'Mûre' },
    { query: 'epi', name: 'Épinard' },
    { query: 'pêche', name: 'Pêche' }
  ])('finds $name with "$query"', ({ query, name }) => {
    const names = searchProduce(query).map((produce) => {
      return produce.name
    })

    expect(names).toContain(name)
  })

  it('finds nothing for an empty query', () => {
    expect(searchProduce('  ')).toStrictEqual([])
  })
})
