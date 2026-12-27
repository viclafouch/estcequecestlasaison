import { AccessibilityInfo, Platform } from 'react-native'

export function announceOnIos(message: string) {
  if (Platform.OS === 'ios') {
    AccessibilityInfo.announceForAccessibilityWithOptions(message, {
      queue: true
    })
  }
}
