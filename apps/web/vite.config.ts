import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

const IMMUTABLE_CACHE = {
  'Cache-Control': 'public, max-age=31536000, immutable'
}

const REACT_CHUNK = {
  name: 'react',
  test: /\/node_modules\/(?:react|react-dom|scheduler)\//u
}

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin'
}

export default defineConfig({
  envDir: '../../',
  resolve: {
    tsconfigPaths: true
  },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [REACT_CHUNK]
            }
          }
        }
      }
    }
  },
  server: {
    fs: {
      strict: 'extended'
    }
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      importProtection: {
        client: {
          // The produce data stays on the server, the pages get it from the server functions
          specifiers: ['@estcequecestlasaison/shared/services']
        }
      }
    }),
    nitro({
      routeRules: {
        '/**': { headers: SECURITY_HEADERS },
        '/images/**': { headers: { ...SECURITY_HEADERS, ...IMMUTABLE_CACHE } },
        '/fonts/**': { headers: { ...SECURITY_HEADERS, ...IMMUTABLE_CACHE } },
        '/.well-known/apple-app-site-association': {
          headers: { ...SECURITY_HEADERS, 'Content-Type': 'application/json' }
        },
        '/.well-known/assetlinks.json': {
          headers: { ...SECURITY_HEADERS, 'Content-Type': 'application/json' }
        }
      }
    }),
    viteReact()
  ]
})
