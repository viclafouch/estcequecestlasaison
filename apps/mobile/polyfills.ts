function toSorted<Item>(
  this: Item[],
  compareFn?: (left: Item, right: Item) => number
) {
  // oxlint-disable-next-line unicorn/no-array-sort -- toSorted is what this polyfill defines, and the sort runs on a copy
  return [...this].sort(compareFn)
}

export function installToSortedPolyfill() {
  // oxlint-disable-next-line no-extend-native -- a polyfill of the Hermes builds that lack toSorted has to fill the native prototype
  Array.prototype.toSorted ||= toSorted
}
