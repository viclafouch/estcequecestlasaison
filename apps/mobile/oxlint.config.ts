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
  ignorePatterns: [
    // Written by Uniwind
    'uniwind-types.d.ts'
  ],
  rules: {
    // The native tab bar draws the text of this label itself, with no <Text>
    'react-native/no-raw-text': [
      'error',
      {
        skip: ['NativeTabs.Trigger.Label']
      }
    ]
  },
  overrides: [createNodeFilesOverride(['metro.config.ts'])]
})
