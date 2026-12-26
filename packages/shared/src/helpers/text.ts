function toSearchText(text: string) {
  return text.normalize('NFD').replaceAll(/\p{M}/gu, '').toLowerCase().trim()
}

export function matchTextIncludes(text: string, query: string) {
  return toSearchText(text).includes(toSearchText(query))
}
