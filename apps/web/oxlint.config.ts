import { defineConfig } from 'oxlint'
import {
  typescript,
  react,
  hooks,
  jsxA11y,
  tanstackQuery,
  tanstackStart,
  imports
} from '@viclafouch/oxc-config'

const [, reactRestrictedImports] = react.rules['no-restricted-imports']

export default defineConfig({
  extends: [
    typescript,
    react,
    hooks,
    jsxA11y,
    tanstackQuery,
    tanstackStart,
    imports
  ],
  ignorePatterns: [
    // Written by TanStack Router
    'src/routeTree.gen.ts'
  ],
  overrides: [
    {
      // Vercel keeps a page for an hour: read outside the loader, the month could differ between the cached HTML and the browser
      files: ['src/components/**', 'src/hooks/**'],
      rules: {
        'no-restricted-imports': [
          'error',
          {
            ...reactRestrictedImports,
            paths: [
              {
                name: '@estcequecestlasaison/shared',
                importNames: ['getCurrentMonth'],
                message: 'Take the month from the loader of the route.'
              }
            ]
          }
        ]
      }
    }
  ]
})
