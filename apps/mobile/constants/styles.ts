import { Platform, type ViewStyle } from 'react-native'

export const squircle = {
  borderCurve: 'continuous'
} as const satisfies Pick<ViewStyle, 'borderCurve'>

const FIRST_IOS_VERSION_WITH_TOOLBAR = 26

export const HAS_TOOLBAR_SUPPORT =
  Platform.OS === 'ios' &&
  Number(Platform.Version) >= FIRST_IOS_VERSION_WITH_TOOLBAR
