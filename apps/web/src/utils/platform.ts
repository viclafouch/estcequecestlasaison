export function matchIsMacPlatform() {
  return (
    typeof navigator !== 'undefined' && /Mac|iPhone/u.test(navigator.userAgent)
  )
}
