import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import satori, { type Font } from 'satori'
import sharp from 'sharp'
import {
  buildDefaultImage,
  buildProduceImage,
  OG_HEIGHT,
  OG_WIDTH,
  type SatoriNode
} from '#scripts/og-card'
import { matchIsExistingFile } from '#scripts/utils'
import { PRODUCE_LIST } from '#shared/services/produce-data'

const OUTPUT_DIR = './apps/web/public/images/og'

const INTER_REGULAR_URL =
  'https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf'
const INTER_SEMIBOLD_URL =
  'https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYMZg.ttf'
const INTER_BOLD_URL =
  'https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf'

async function generatePng(element: SatoriNode, fonts: Font[]) {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- satori renders plain { type, props } objects but types its input as a ReactNode
  const svg = await satori(element as Parameters<typeof satori>[0], {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts
  })

  return sharp(Buffer.from(svg)).png({ quality: 90 }).toBuffer()
}

async function loadFonts() {
  const [interRegular, interSemiBold, interBold] = await Promise.all([
    fetch(INTER_REGULAR_URL).then((response) => {
      return response.arrayBuffer()
    }),
    fetch(INTER_SEMIBOLD_URL).then((response) => {
      return response.arrayBuffer()
    }),
    fetch(INTER_BOLD_URL).then((response) => {
      return response.arrayBuffer()
    })
  ])

  return [
    { name: 'Inter', data: interRegular, weight: 400, style: 'normal' },
    { name: 'Inter', data: interSemiBold, weight: 600, style: 'normal' },
    { name: 'Inter', data: interBold, weight: 700, style: 'normal' }
  ] satisfies Font[]
}

type GenerateImageParams = {
  outputPath: string
  element: SatoriNode
  fonts: Font[]
  label: string
}

async function generateImageIfMissing({
  outputPath,
  element,
  fonts,
  label
}: GenerateImageParams) {
  if (await matchIsExistingFile(outputPath)) {
    console.log(`SKIP ${label}`)

    return 'skipped' as const
  }

  try {
    const png = await generatePng(element, fonts)
    await writeFile(outputPath, png)
    console.log(`OK ${label}`)

    return 'generated' as const
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error(`FAIL ${label} - ${message}`)

    return 'failed' as const
  }
}

async function run() {
  console.log('Fetching fonts...')
  const fonts = await loadFonts()
  console.log('Fonts loaded\n')

  await mkdir(OUTPUT_DIR, { recursive: true })

  const defaultResult = await generateImageIfMissing({
    outputPath: join(OUTPUT_DIR, 'default.png'),
    element: await buildDefaultImage(),
    fonts,
    label: 'default'
  })

  const produceResults = await Promise.all(
    PRODUCE_LIST.map(async (produce) => {
      return generateImageIfMissing({
        outputPath: join(OUTPUT_DIR, `${produce.slug}.png`),
        element: await buildProduceImage(produce),
        fonts,
        label: produce.name
      })
    })
  )

  const results = [defaultResult, ...produceResults]
  const generatedCount = results.filter((result) => {
    return result === 'generated'
  }).length
  const skippedCount = results.filter((result) => {
    return result === 'skipped'
  }).length

  console.log(
    `\nDone: ${generatedCount} generated, ${skippedCount} skipped, ${results.length} total`
  )
}

try {
  await run()
} catch (error) {
  console.error(error)
}
