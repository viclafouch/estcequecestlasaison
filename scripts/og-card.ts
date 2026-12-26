import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { matchIsExistingFile } from '#scripts/utils'
import { ALL_MONTHS } from '#shared/helpers/date'
import type { Produce } from '#shared/types'

const PRODUCE_IMAGES_DIR = './apps/web/public/images/produce'
const LOGO_PATH = './apps/web/public/logo.png'
export const OG_WIDTH = 1200
export const OG_HEIGHT = 630
const PRODUCE_IMAGE_SIZE = 280

const GRAY_50 = '#f9fafb'
const GRAY_200 = '#e5e7eb'
const GRAY_400 = '#9ca3af'
const GRAY_500 = '#6b7280'
const GRAY_800 = '#1f2937'
const GRAY_900 = '#111827'
const EMERALD_500 = '#10b981'

const MONTH_LABELS = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Aoû',
  'Sep',
  'Oct',
  'Nov',
  'Déc'
]

export type SatoriNode = {
  type: string
  props: Record<string, unknown>
}

function div(
  style: Record<string, unknown>,
  children?: string | SatoriNode | (string | SatoriNode)[]
): SatoriNode {
  return { type: 'div', props: { style, children } }
}

async function loadProduceImageAsBase64(slug: string) {
  const imagePath = join(PRODUCE_IMAGES_DIR, `${slug}-512w.webp`)
  const isExisting = await matchIsExistingFile(imagePath)

  if (!isExisting) {
    return null
  }

  const pngBuffer = await sharp(imagePath)
    .resize(PRODUCE_IMAGE_SIZE, PRODUCE_IMAGE_SIZE, { fit: 'cover' })
    .png()
    .toBuffer()

  return `data:image/png;base64,${pngBuffer.toString('base64')}`
}

function getSeasonMonths(produce: Produce) {
  return new Set(
    ALL_MONTHS.filter((month) => {
      return produce.seasons[month]
    })
  )
}

function buildMonthBar(seasonMonths: Set<number>) {
  const monthNodes = MONTH_LABELS.map((label, index) => {
    const isInSeason = seasonMonths.has(index + 1)

    return div(
      {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
        height: 44,
        borderRadius: 8,
        fontSize: 16,
        fontWeight: 600,
        backgroundColor: isInSeason ? EMERALD_500 : GRAY_200,
        color: isInSeason ? 'white' : GRAY_400
      },
      label
    )
  })

  return div({ display: 'flex', gap: 8, padding: '12px 56px' }, monthNodes)
}

function buildImageColumn(imageBase64: string) {
  return div(
    {
      display: 'flex',
      width: PRODUCE_IMAGE_SIZE,
      height: PRODUCE_IMAGE_SIZE,
      borderRadius: 24,
      overflow: 'hidden',
      marginLeft: 40,
      flexShrink: 0
    },
    {
      type: 'img',
      props: {
        src: imageBase64,
        width: PRODUCE_IMAGE_SIZE,
        height: PRODUCE_IMAGE_SIZE
      }
    }
  )
}

function buildTextColumn(produce: Produce) {
  const typeLabel = produce.type === 'fruit' ? 'Fruit' : 'Légume'

  return div(
    {
      display: 'flex',
      flexDirection: 'column',
      flex: 1
    },
    [
      div(
        { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 },
        [
          div(
            {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: EMERALD_500,
              color: 'white',
              borderRadius: 9999,
              padding: '6px 20px',
              fontSize: 20,
              fontWeight: 600
            },
            typeLabel
          )
        ]
      ),
      div(
        {
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          flex: 1
        },
        [
          div(
            {
              fontSize: 72,
              fontWeight: 700,
              color: GRAY_900,
              lineHeight: 1.1,
              letterSpacing: -1
            },
            produce.name
          ),
          div(
            { fontSize: 28, color: GRAY_500, lineHeight: 1.3 },
            "Est-ce que c'est la saison ?"
          )
        ]
      )
    ]
  )
}

export async function buildProduceImage(produce: Produce) {
  const seasonMonths = getSeasonMonths(produce)
  const imageBase64 = await loadProduceImageAsBase64(produce.slug)

  const contentChildren = [
    buildTextColumn(produce),
    ...(imageBase64 ? [buildImageColumn(imageBase64)] : [])
  ]

  return div(
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: GRAY_50,
      fontFamily: 'Inter'
    },
    [
      div(
        {
          display: 'flex',
          flex: 1,
          padding: '48px 56px 32px'
        },
        contentChildren
      ),
      buildMonthBar(seasonMonths),
      div(
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 56px',
          borderTop: `1px solid ${GRAY_200}`
        },
        [
          div({ display: 'flex', alignItems: 'center', gap: 8 }, [
            div({
              width: 28,
              height: 28,
              borderRadius: 9999,
              backgroundColor: EMERALD_500,
              display: 'flex'
            }),
            div(
              { fontSize: 20, fontWeight: 600, color: GRAY_800 },
              'estcequecestlasaison.fr'
            )
          ]),
          div({ fontSize: 18, color: GRAY_500 }, 'Calendrier de saisonnalité')
        ]
      )
    ]
  )
}

export async function buildDefaultImage() {
  const logoBuffer = await readFile(LOGO_PATH)
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`

  const pillNames = ['Pomme', 'Carotte', 'Fraise', 'Tomate', 'Poireau']

  const pills = pillNames.map((name) => {
    return div(
      {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '10px 24px',
        borderRadius: 9999,
        backgroundColor: EMERALD_500,
        color: 'white',
        fontSize: 20,
        fontWeight: 600
      },
      name
    )
  })

  const logoNode: SatoriNode = {
    type: 'img',
    props: { src: logoBase64, width: 600, height: 216 }
  }

  return div(
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'white',
      fontFamily: 'Inter'
    },
    [
      div(
        {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24
        },
        [
          logoNode,
          div(
            { fontSize: 28, color: GRAY_500 },
            'Fruits et légumes de saison en France'
          )
        ]
      ),
      div({ display: 'flex', gap: 12, marginTop: 40 }, pills)
    ]
  )
}
