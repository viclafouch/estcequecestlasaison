import { mkdir, readdir } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'
import { matchIsExistingFile } from '#scripts/utils'

const INPUT_DIR = './generated-images'
const WEB_OUTPUT_DIR = './apps/web/public/images/produce'
const MOBILE_OUTPUT_DIR = './apps/mobile/assets/produce'
const WEB_SMALL_SIZE = 256
const WEB_LARGE_SIZE = 512
const WEB_SIZES = [WEB_SMALL_SIZE, WEB_LARGE_SIZE]
const MOBILE_SIZE = 1024
const WEBP_QUALITY = 80

type GeneratedTarget = {
  label: string
  outputPath: string
  size: number
}

async function findMissingTargets(slug: string): Promise<GeneratedTarget[]> {
  const targets: GeneratedTarget[] = [
    ...WEB_SIZES.map((size) => {
      return {
        label: `web ${size}w`,
        outputPath: join(WEB_OUTPUT_DIR, `${slug}-${size}w.webp`),
        size
      }
    }),
    {
      label: `mobile ${MOBILE_SIZE}w`,
      outputPath: join(MOBILE_OUTPUT_DIR, `${slug}.webp`),
      size: MOBILE_SIZE
    }
  ]

  const missingTargets = await Promise.all(
    targets.map(async (target) => {
      return (await matchIsExistingFile(target.outputPath)) ? [] : [target]
    })
  )

  return missingTargets.flat()
}

async function processFile(file: string) {
  const slug = parse(file).name
  const inputPath = join(INPUT_DIR, file)
  const targets = await findMissingTargets(slug)

  if (targets.length === 0) {
    return 'skipped' as const
  }

  await Promise.all(
    targets.map((target) => {
      return sharp(inputPath)
        .resize(target.size, target.size, { fit: 'cover' })
        .webp({ quality: WEBP_QUALITY })
        .toFile(target.outputPath)
    })
  )

  const labels = targets.map((target) => {
    return target.label
  })
  console.log(`OK ${slug} (${labels.join(', ')})`)

  return 'generated' as const
}

async function optimizeImages() {
  await mkdir(WEB_OUTPUT_DIR, { recursive: true })
  await mkdir(MOBILE_OUTPUT_DIR, { recursive: true })

  const files = await readdir(INPUT_DIR)
  const pngFiles = files.filter((file) => {
    return file.endsWith('.png')
  })

  console.log(`Found ${pngFiles.length} PNG files\n`)

  const results = await Promise.all(
    pngFiles.map((file) => {
      return processFile(file)
    })
  )
  const generatedCount = results.filter((result) => {
    return result === 'generated'
  }).length
  const skippedCount = results.length - generatedCount

  console.log(
    `\nDone: ${generatedCount} optimized, ${skippedCount} skipped, ${pngFiles.length} total`
  )
}

try {
  await optimizeImages()
} catch (error) {
  console.error(error)
}
