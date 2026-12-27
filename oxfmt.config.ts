import { defineConfig } from 'oxfmt'
import { oxfmtConfig } from '@viclafouch/oxc-config/formatting'

export default defineConfig({
  ...oxfmtConfig,
  ignorePatterns: [
    ...oxfmtConfig.ignorePatterns,
    // Written by Uniwind
    'apps/mobile/uniwind-types.d.ts'
  ],
  overrides: [
    {
      // The theme of the web app, whose classes the mobile app does not share
      files: ['apps/web/**'],
      options: {
        sortTailwindcss: {
          stylesheet: './apps/web/src/styles.css',
          functions: ['cn', 'cva']
        }
      }
    }
  ]
})
