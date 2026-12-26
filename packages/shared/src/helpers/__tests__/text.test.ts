import { describe, expect, it } from 'vitest'
import { matchTextIncludes } from '../text'

describe('matchTextIncludes', () => {
  it.each([
    { text: 'Pêche', query: 'pec', isFound: true },
    { text: 'Épinard', query: ' EPI ', isFound: true },
    { text: 'Pomme', query: 'pec', isFound: false }
  ])('answers $isFound for "$query" in $text', ({ text, query, isFound }) => {
    expect(matchTextIncludes(text, query)).toBe(isFound)
  })
})
