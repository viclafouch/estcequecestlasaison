import { defineConfig } from 'oxlint'
import {
  createNodeFilesOverride,
  imports,
  typescript
} from '@viclafouch/oxc-config'

export default defineConfig({
  extends: [typescript, imports],
  ignorePatterns: ['.agents/**', '.claude/**'],
  overrides: [createNodeFilesOverride(['scripts/**'])]
})
