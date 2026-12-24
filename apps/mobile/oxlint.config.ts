import { defineConfig } from 'oxlint'
import {
  createNodeFilesOverride,
  hooks,
  imports,
  react,
  reactNative,
  typescript
} from '@viclafouch/oxc-config'

export default defineConfig({
  extends: [typescript, react, hooks, reactNative, imports],
  ignorePatterns: ['uniwind-types.d.ts'],
  rules: {
    'react-native/no-raw-text': [
      'error',
      {
        skip: ['NativeTabs.Trigger.Label']
      }
    ]
  },
  overrides: [createNodeFilesOverride(['metro.config.ts'])]
})
