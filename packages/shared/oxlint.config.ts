import { defineConfig } from 'oxlint'
import { imports, typescript, vitest } from '@viclafouch/oxc-config'

export default defineConfig({
  extends: [typescript, vitest, imports]
})
