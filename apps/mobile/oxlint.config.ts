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
    ],
    // Each of these fails in silence or on a phone only
    'react/forbid-component-props': [
      'error',
      {
        forbid: [
          {
            propName: 'className',
            disallowedFor: ['Image', 'Ionicons'],
            message:
              'Uniwind ignores a component that is not from React Native: use the one of constants/styled.ts.'
          },
          {
            propName: 'tintColor',
            disallowedFor: ['NativeTabs'],
            message:
              'A saturated colour clashes with the glass of iOS 26: keep the tint of the system.'
          }
        ]
      }
    ],
    // One plain import of HeroUI Native puts its whole library in the bundle, and FlashList crashes on a scroll worklet
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: 'heroui-native',
            message:
              'Import the component by its path, as heroui-native/button: this one loads the whole library.'
          },
          {
            name: 'react-native-reanimated',
            importNames: ['useAnimatedScrollHandler'],
            message:
              'FlashList calls onScroll from JavaScript, where a worklet crashes: use useScrollOffset.'
          }
        ]
      }
    ]
  },
  overrides: [
    createNodeFilesOverride(['metro.config.ts']),
    {
      // The entry of the app: the polyfills load before the router reads any route, until React Native 0.89 brings toSorted
      files: ['index.ts'],
      rules: {
        'import/first': 'off',
        'import/no-unassigned-import': 'off'
      }
    }
  ]
})
