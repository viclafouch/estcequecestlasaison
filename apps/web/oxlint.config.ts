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
    '.tanstack/**',
    '.output/**',
    '.vercel/**',
    'src/routeTree.gen.ts'
  ]
})
