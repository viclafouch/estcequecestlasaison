import { execFile } from 'node:child_process'
import { mkdir, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { generateImage } from '@tanstack/ai'
import { geminiImage } from '@tanstack/ai-gemini'
import { matchIsExistingFile } from '#scripts/utils'
import { PRODUCE_LIST } from '#shared/services/produce-data'
import type { Produce } from '#shared/types'

const OUTPUT_DIR = './generated-images'
const DELAY_MS = 2000
const PNG_INSTEAD_OF_DEFAULT_JPEG = { mimeType: 'image/png' } as const

// oxlint-disable-next-line node/no-process-env -- the CLI reads the key that `node --env-file` loads
if (!process.env.GOOGLE_API_KEY && !process.env.GEMINI_API_KEY) {
  console.error('Missing GOOGLE_API_KEY environment variable.')
  console.error('Get your key at https://aistudio.google.com/apikey')
  console.error('Then add it to your .env.local file (see .env.example)')
  process.exit(1)
}

const adapter = geminiImage('gemini-nano-banana-3')

const rl = createInterface({ input: process.stdin, output: process.stdout })

function openInPreview(filePath: string) {
  execFile('open', [filePath])
}

function sleep(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

async function askValidation(itemName: string): Promise<boolean> {
  const answer = await rl.question(
    `\n  ${itemName} — Valider ? (o = oui / n = non, régénérer / s = skip définitivement) : `
  )
  const normalized = answer.trim().toLowerCase()

  if (normalized === 's') {
    console.log(`  → ${itemName} skippé définitivement`)

    return true
  }

  return normalized === 'o' || normalized === 'oui' || normalized === 'y'
}

function buildPrompt(item: Produce) {
  return `Product photography, studio shot: a single fresh ${item.name} centered on a rustic wooden cutting board. Shallow depth of field, blurred kitchen background. Only the ${item.name}, nothing else in the frame. No people, no hands, no text, no watermark. Soft natural window light from the left, clean minimalist composition, 8k resolution.`
}

type GenerateUntilValidParams = {
  item: Produce
  outputPath: string
  attempt: number
}

async function generateUntilValid({
  item,
  outputPath,
  attempt
}: GenerateUntilValidParams): Promise<'generated' | 'failed'> {
  const attemptLabel = attempt > 1 ? ` (tentative ${attempt})` : ''
  console.log(`\nGENERATING ${item.name}${attemptLabel}...`)

  const {
    images: [image]
  } = await generateImage({
    adapter,
    prompt: buildPrompt(item),
    threadId: item.slug,
    size: '1:1_1K',
    modelOptions: { imageConfig: PNG_INSTEAD_OF_DEFAULT_JPEG }
  })

  if (!image?.b64Json) {
    console.error(`  FAIL ${item.name} — pas d'image retournée`)

    return 'failed'
  }

  await writeFile(outputPath, Buffer.from(image.b64Json, 'base64'))
  console.log(`  ✓ Image sauvegardée → ${outputPath}`)
  openInPreview(outputPath)

  const isValid = await askValidation(item.name)

  if (isValid) {
    console.log(`  ✓ ${item.name} validé`)

    return 'generated'
  }

  console.log(`  ✗ ${item.name} rejeté, régénération...`)
  await unlink(outputPath)
  await sleep(DELAY_MS)

  return generateUntilValid({ item, outputPath, attempt: attempt + 1 })
}

async function generateWithValidation(item: Produce) {
  const outputPath = join(OUTPUT_DIR, `${item.slug}.png`)

  if (await matchIsExistingFile(outputPath)) {
    console.log(`SKIP ${item.name}`)

    return 'skipped'
  }

  return generateUntilValid({ item, outputPath, attempt: 1 })
}

await mkdir(OUTPUT_DIR, { recursive: true })

console.log(`${PRODUCE_LIST.length} produits à traiter\n`)
console.log('Chaque image sera ouverte dans Aperçu pour validation.')
console.log('  o = valider  |  n = régénérer  |  s = skip\n')

let generatedCount = 0
let skippedCount = 0
let failedCount = 0

for (const item of PRODUCE_LIST) {
  try {
    // oxlint-disable-next-line no-await-in-loop -- the user validates one image at a time in the terminal
    const result = await generateWithValidation(item)

    if (result === 'generated') {
      generatedCount += 1
      // oxlint-disable-next-line no-await-in-loop -- the pause paces the calls to the image API
      await sleep(DELAY_MS)
    } else if (result === 'skipped') {
      skippedCount += 1
    } else {
      failedCount += 1
    }
  } catch (error) {
    failedCount += 1
    const message = error instanceof Error ? error.message : String(error)
    console.error(`FAIL ${item.name} — ${message}`)
  }
}

rl.close()

console.log(
  `\nTerminé : ${generatedCount} générés, ${skippedCount} skippés, ${failedCount} échoués (${PRODUCE_LIST.length} total)`
)
