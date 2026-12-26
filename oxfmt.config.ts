import { defineConfig } from 'oxfmt'
import { oxfmtConfig } from '@viclafouch/oxc-config/formatting'

export default defineConfig({
  ...oxfmtConfig,
  ignorePatterns: [
    ...oxfmtConfig.ignorePatterns,
    // Written by TanStack Router
    'apps/web/src/routeTree.gen.ts',
    // Written by Uniwind
    'apps/mobile/uniwind-types.d.ts'
  ]
})
