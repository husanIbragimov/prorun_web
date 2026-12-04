import { LOGO_PATH } from '@/shared/components/logo-path'

/** Instagram Stories oʻlchami (9:16) */
export const STORY_WIDTH = 1080
export const STORY_HEIGHT = 1920

export type StoryTheme = 'dark' | 'light'

export interface StoryContent {
  theme: StoryTheme
  title: string
  /** "Roʻyxat ochiq" kabi holat yorligʻi */
  status: string
  date: string | null
  distances: string[]
  /** Pastdagi chaqiruv: "Roʻyxatdan oʻting" */
  cta: string
  /** Koʻrinadigan manzil: "prorun.uz/competitions/82" */
  url: string
  /** Foto boʻlmaganda logotip ostidagi shior */
  tagline: string
  coverUrl: string | undefined
}

const PADDING = 80
const CONTENT_WIDTH = STORY_WIDTH - PADDING * 2
const FONT = 'Inter, ui-sans-serif, system-ui, sans-serif'
// Logotip yoʻli koordinatalari (logo-path.ts, viewBox 0 0 96 39.777)
const LOGO_OFFSET = { x: 512.883, y: 208.397 }
const LOGO_RATIO = 96 / 39.777
const CHIP = { height: 80, gap: 16, maxRows: 2, font: `700 38px ${FONT}` }

/**
 * Musobaqa uchun Instagram story rasmini (1080×1920 PNG) chizadi.
 * Ranglar dizayn tokenlaridan (index.css) olinadi — qoʻlda hex yozilmaydi.
 */
export async function renderCompetitionStory(content: StoryContent): Promise<Blob> {
  const [cover] = await Promise.all([loadImage(content.coverUrl), loadFonts(content)])
  const colors = readColors(content.theme)

  const canvas = document.createElement('canvas')
  canvas.width = STORY_WIDTH
  canvas.height = STORY_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D is not supported')

  ctx.fillStyle = colors.background
  ctx.fillRect(0, 0, STORY_WIDTH, STORY_HEIGHT)

  // Yuqori va pastki ~220px ni Instagram oʻz paneli bilan yopadi — muhim matn oʻrtada.
  // Fotosiz variantda logotip panelning oʻzida katta chiziladi, tepada takrorlanmaydi
  if (cover) {
    drawLogo(ctx, PADDING, 116, 72, colors.brand)
    ctx.font = `600 34px ${FONT}`
    ctx.fillStyle = colors.muted
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText('prorun.uz', STORY_WIDTH - PADDING, 152)
    ctx.textAlign = 'left'
  }

  // Avval matn oʻlchanadi: uzun sarlavha va koʻp masofada rasm qisqaradi, matn CTA ga tegmaydi
  const cta = { y: 1610, height: 136 }
  const title = fitText(ctx, content.title, CONTENT_WIDTH, { maxLines: 3, from: 92, to: 60, weight: 800 })
  const chipRows = layoutChips(ctx, content.distances, CHIP.maxRows)
  const textHeight =
    title.lines.length * title.size * 1.12 +
    (content.date ? 80 : 0) +
    (chipRows.length > 0 ? 40 + chipRows.length * (CHIP.height + CHIP.gap) - CHIP.gap : 0)
  const photoHeight = Math.min(820, Math.max(480, cta.y - 64 - textHeight - 88 - 240))
  const photo = { x: PADDING, y: 240, width: CONTENT_WIDTH, height: photoHeight, radius: 56 }
  ctx.save()
  roundedRect(ctx, photo.x, photo.y, photo.width, photo.height, photo.radius)
  ctx.clip()
  if (cover) {
    drawCover(ctx, cover, photo)
  } else {
    // Rasm yoʻq yoki CORS ruxsat bermadi — brend rangidagi panel, markazda oq logotip va shior
    ctx.fillStyle = colors.primary
    ctx.fillRect(photo.x, photo.y, photo.width, photo.height)
    const logoWidth = Math.min(640, photo.width - 160)
    const logoHeight = logoWidth / LOGO_RATIO
    // Pastdagi holat yorligʻi uchun joy qoldirib, yuqoriroqda markazlanadi
    const blockTop = photo.y + (photo.height - 116 - logoHeight - 96) / 2
    drawLogo(ctx, photo.x + (photo.width - logoWidth) / 2, blockTop, logoHeight, colors.white)
    ctx.font = `600 40px ${FONT}`
    ctx.fillStyle = colors.white
    ctx.globalAlpha = 0.9
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText(truncate(ctx, content.tagline, photo.width - 120), photo.x + photo.width / 2, blockTop + logoHeight + 48)
    ctx.textAlign = 'left'
    ctx.globalAlpha = 1
  }
  ctx.restore()

  drawPill(ctx, content.status, photo.x + 40, photo.y + photo.height - 40 - 76, {
    height: 76,
    font: `700 34px ${FONT}`,
    fill: cover ? colors.primary : colors.ink,
    text: colors.white,
  })

  let y = photo.y + photo.height + 88
  ctx.font = `800 ${title.size}px ${FONT}`
  ctx.fillStyle = colors.text
  ctx.textBaseline = 'top'
  for (const line of title.lines) {
    ctx.fillText(line, PADDING, y)
    y += title.size * 1.12
  }

  if (content.date) {
    y += 28
    ctx.fillStyle = colors.brand
    ctx.beginPath()
    ctx.arc(PADDING + 12, y + 22, 12, 0, Math.PI * 2)
    ctx.fill()
    ctx.font = `600 42px ${FONT}`
    ctx.fillStyle = colors.secondaryText
    ctx.fillText(truncate(ctx, content.date, CONTENT_WIDTH - 44), PADDING + 44, y)
    y += 52
  }

  if (chipRows.length > 0) y += 40
  for (const row of chipRows) {
    let x = PADDING
    for (const chip of row) {
      drawPill(ctx, chip.label, x, y, { height: CHIP.height, font: CHIP.font, stroke: colors.chipBorder, text: colors.text })
      x += chip.width + CHIP.gap
    }
    y += CHIP.height + CHIP.gap
  }

  ctx.fillStyle = colors.primary
  roundedRect(ctx, PADDING, cta.y, CONTENT_WIDTH, cta.height, 36)
  ctx.fill()
  ctx.fillStyle = colors.white
  ctx.textBaseline = 'middle'
  ctx.font = `800 46px ${FONT}`
  ctx.fillText(truncate(ctx, content.cta, CONTENT_WIDTH - 96), PADDING + 48, cta.y + 50)
  ctx.font = `500 32px ${FONT}`
  ctx.globalAlpha = 0.85
  ctx.fillText(truncate(ctx, content.url, CONTENT_WIDTH - 96), PADDING + 48, cta.y + 98)
  ctx.globalAlpha = 1

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Story render failed'))), 'image/png')
  })
}

/** Masofa chiplarini qatorlarga taqsimlaydi; sigʻmaganlari tashlab ketiladi */
function layoutChips(ctx: CanvasRenderingContext2D, labels: string[], maxRows: number) {
  ctx.font = CHIP.font
  const rows: { label: string; width: number }[][] = []
  let rowWidth = 0
  for (const label of labels) {
    const width = ctx.measureText(label).width + 64
    const row = rows.at(-1)
    if (row && rowWidth + CHIP.gap + width <= CONTENT_WIDTH) {
      row.push({ label, width })
      rowWidth += CHIP.gap + width
    } else {
      if (rows.length === maxRows) break
      rows.push([{ label, width }])
      rowWidth = width
    }
  }
  return rows
}

/** Dark — saytning toʻq bloklari (footer) kabi, light — oq kartochka kabi */
function readColors(theme: StoryTheme) {
  const style = getComputedStyle(document.documentElement)
  const token = (name: string) => style.getPropertyValue(name).trim()
  const ink = token('--color-ink')
  const white = token('--primary-foreground')
  const shared = { ink, white, primary: token('--primary'), brand: token('--color-brand') }
  return theme === 'dark'
    ? {
        ...shared,
        background: ink,
        text: white,
        secondaryText: token('--color-on-ink'),
        muted: token('--color-on-ink-muted'),
        chipBorder: token('--color-ink-border'),
      }
    : {
        ...shared,
        background: token('--card'),
        text: ink,
        secondaryText: ink,
        muted: token('--muted-foreground'),
        chipBorder: token('--input'),
      }
}

/** Inter shrifti yuklanmaguncha canvas tizim shriftida chizadi — oldindan yuklab olamiz */
async function loadFonts(content: StoryContent) {
  const sample = [content.title, content.tagline, content.status, content.date, content.cta, ...content.distances].join(' ')
  await Promise.all(['500', '600', '700', '800'].map((weight) => document.fonts.load(`${weight} 40px Inter`, sample).catch(() => [])))
}

/** Rasm boshqa domendan boʻlsa, CORS sarlavhasi boʻlmasa canvas "ifloslanadi" — bunday holda rasmsiz chizamiz */
function loadImage(src: string | undefined): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null)
  return new Promise((resolve) => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })
}

function drawCover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, box: { x: number; y: number; width: number; height: number }) {
  // object-fit: cover
  const scale = Math.max(box.width / image.naturalWidth, box.height / image.naturalHeight)
  const width = box.width / scale
  const height = box.height / scale
  const sx = (image.naturalWidth - width) / 2
  const sy = (image.naturalHeight - height) / 2
  ctx.drawImage(image, sx, sy, width, height, box.x, box.y, box.width, box.height)
}

function drawLogo(ctx: CanvasRenderingContext2D, x: number, y: number, height: number, color: string) {
  const scale = height / 39.777
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  ctx.translate(LOGO_OFFSET.x, LOGO_OFFSET.y)
  ctx.fillStyle = color
  ctx.fill(new Path2D(LOGO_PATH))
  ctx.restore()
  return height * LOGO_RATIO
}

interface PillStyle {
  height: number
  font: string
  text: string
  fill?: string
  stroke?: string
}

function drawPill(ctx: CanvasRenderingContext2D, label: string, x: number, y: number, style: PillStyle) {
  ctx.font = style.font
  const width = ctx.measureText(label).width + 64
  roundedRect(ctx, x, y, width, style.height, style.height / 2)
  if (style.fill) {
    ctx.fillStyle = style.fill
    ctx.fill()
  }
  if (style.stroke) {
    ctx.strokeStyle = style.stroke
    ctx.lineWidth = 3
    ctx.stroke()
  }
  ctx.fillStyle = style.text
  ctx.textBaseline = 'middle'
  ctx.fillText(label, x + 32, y + style.height / 2 + 1)
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
}

/** Sarlavha `maxLines` qatorga sigʻguncha shrift kichraytiriladi, baribir sigʻmasa — oxiri "…" bilan kesiladi */
function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  { maxLines, from, to, weight }: { maxLines: number; from: number; to: number; weight: number },
) {
  let size = from
  let lines: string[] = []
  for (; size >= to; size -= 4) {
    ctx.font = `${weight} ${size}px ${FONT}`
    lines = wrap(ctx, text, maxWidth)
    if (lines.length <= maxLines) return { size, lines }
  }
  size = to
  ctx.font = `${weight} ${size}px ${FONT}`
  lines = wrap(ctx, text, maxWidth)
  const visible = lines.slice(0, maxLines)
  visible[maxLines - 1] = truncate(ctx, `${visible[maxLines - 1]}…`, maxWidth)
  return { size, lines: visible }
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

function truncate(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  if (ctx.measureText(text).width <= maxWidth) return text
  let result = text.replace(/…$/, '')
  while (result.length > 1 && ctx.measureText(`${result}…`).width > maxWidth) result = result.slice(0, -1)
  return `${result.trimEnd()}…`
}
