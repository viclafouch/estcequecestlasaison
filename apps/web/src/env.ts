import { z } from 'zod/mini'
import { createEnv } from '@t3-oss/env-core'

export const clientEnv = createEnv({
  clientPrefix: 'VITE_',
  client: {
    VITE_SITE_URL: z.url()
  },
  shared: {
    PROD: z.boolean()
  },
  runtimeEnv: import.meta.env,
  emptyStringAsUndefined: true
})
