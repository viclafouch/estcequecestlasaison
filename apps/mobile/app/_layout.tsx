import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { ReducedMotionConfig, ReduceMotion } from 'react-native-reanimated'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Stack } from 'expo-router'
import { hideAsync, preventAutoHideAsync } from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { type HeroUINativeConfig, HeroUINativeProvider } from 'heroui-native'
import {
  init as initSentry,
  wrap as wrapWithSentry
} from '@sentry/react-native'
import { installToSortedPolyfill } from '@/polyfills'
import { initializeReviewTracking } from '@/utils/review-tracker'
import '@/global.css'

export { ErrorBoundary } from 'expo-router'

// oxlint-disable-next-line react/only-export-components -- Expo Router reads the initial route from the exports of the layout
export const unstable_settings = {
  initialRouteName: '(tabs)'
}

installToSortedPolyfill()

initSentry({
  dsn: __DEV__
    ? undefined
    : 'https://1c1e24beedf3453198675e6889636014@o4510925983514624.ingest.de.sentry.io/4511128496439376',
  tracesSampleRate: 0.2,
  enableAutoPerformanceTracing: true,
  enableAppStartTracking: true
})

void preventAutoHideAsync()

const heroUIConfig: HeroUINativeConfig = {
  devInfo: { stylingPrinciples: false }
}

const RootLayout = () => {
  React.useEffect(() => {
    initializeReviewTracking()
    void hideAsync()
  }, [])

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView className="flex-1">
        <HeroUINativeProvider config={heroUIConfig}>
          <ReducedMotionConfig mode={ReduceMotion.System} />
          <Stack
            screenOptions={{
              animation: 'slide_from_right',
              headerBackButtonDisplayMode: 'minimal'
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="[slug]" options={{ headerShown: false }} />
            <Stack.Screen name="product/[slug]" options={{ title: '' }} />
            <Stack.Screen name="faq" options={{ title: 'FAQ' }} />
          </Stack>
          {/* oxlint-disable-next-line react/style-prop-object -- the `style` of the Expo StatusBar is a named theme, not a style object */}
          <StatusBar style="dark" />
        </HeroUINativeProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  )
}

const RootLayoutWithSentry = wrapWithSentry(RootLayout)

// oxlint-disable-next-line import/no-default-export -- Expo Router reads a route from its default export
export default RootLayoutWithSentry
