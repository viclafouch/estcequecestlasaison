import type { Transition } from 'motion/react'

const STANDARD_EASING_X1 = 0.4
const STANDARD_EASING_X2 = 0.2

export const STANDARD_EASING = [
  STANDARD_EASING_X1,
  0,
  STANDARD_EASING_X2,
  1
] as const satisfies Transition['ease']

export const SCALE_TRANSITION = {
  duration: 0.2,
  ease: STANDARD_EASING
} as const satisfies Transition

export const INSTANT_TRANSITION = {
  duration: 0
} as const satisfies Transition
