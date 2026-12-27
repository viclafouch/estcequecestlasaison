import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    tsconfigPaths: true
  },
  test: {
    env: {
      VITE_SITE_URL: 'https://site.test'
    },
    silent: false,
    expect: {
      requireAssertions: true
    },
    restoreMocks: true,
    unstubGlobals: true,
    unstubEnvs: true,
    sequence: { shuffle: { files: true, tests: true } }
  }
})
