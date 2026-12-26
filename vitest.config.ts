import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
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
