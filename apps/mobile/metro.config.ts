import { withUniwindConfig } from 'uniwind/metro'
import { getSentryExpoConfig } from '@sentry/react-native/metro.js'

const config = getSentryExpoConfig(import.meta.dirname, {
  autoWrapExpoRouterErrorBoundary: true
})

export default withUniwindConfig(config, {
  cssEntryFile: './global.css'
})
