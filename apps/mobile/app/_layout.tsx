import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Stack } from 'expo-router'
import { hideAsync, preventAutoHideAsync } from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import {
  type HeroUINativeConfigRaw,
  HeroUINativeProviderRaw
} from 'heroui-native/provider-raw'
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
  anchor: '(tabs)'
}

installToSortedPolyfill()

initSentry({
  dsn: __DEV__
    ? undefined
    : 'https://1c1e24beedf3453198675e6889636014@o4510925983514624.ingest.de.sentry.io/4511128496439376',
  tracesSampleRate: 0.2
})

void preventAutoHideAsync()

const heroUIConfig: HeroUINativeConfigRaw = {
  devInfo: { stylingPrinciples: false },
  textProps: { maxFontSizeMultiplier: 1.5 }
}

const RootLayout = () => {
  React.useEffect(() => {
    initializeReviewTracking()
    void hideAsync()
  }, [])

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView className="flex-1">
        <HeroUINativeProviderRaw config={heroUIConfig}>
          <Stack
            screenOptions={{
              animation: 'slide_from_right',
              headerBackButtonDisplayMode: 'minimal'
            }}
          >
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false, title: 'Accueil' }}
            />
            <Stack.Screen name="[slug]" options={{ headerShown: false }} />
            <Stack.Screen name="product/[slug]" options={{ title: '' }} />
            <Stack.Screen name="faq" options={{ title: 'FAQ' }} />
          </Stack>
          {/* oxlint-disable-next-line react/style-prop-object -- the `style` of the Expo StatusBar is a named theme, not a style object */}
          <StatusBar style="dark" />
        </HeroUINativeProviderRaw>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  )
}

const RootLayoutWithSentry = wrapWithSentry(RootLayout)

export default RootLayoutWithSentry
