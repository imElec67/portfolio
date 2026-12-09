/**
 * Generates the static brand assets in the "dojo" theme:
 *   - public/og-image.png            1200×630 social sharing image
 *   - public/favicon.svg / .ico      favicons (+ 32px, 180px apple-touch, 192/512 manifest icons)
 *   - assets/images/landscape.webp   compressed hero background
 *
 * Run with `npm run assets` after changing the photo, the hero or the texts below.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const path = (p) => resolve(root, p)

const COLORS = { bg: '#1a1612', red: '#dc2626', amber: '#fbbf24', orange: '#f59e0b', text: '#f3f4f6', muted: '#d1d5db' }
const GRADIENT = `linear-gradient(135deg, ${COLORS.red} 0%, ${COLORS.orange} 100%)`

const fonts = [
  { name: 'Bungee', weight: 400, data: await readFile(path('node_modules/@fontsource/bungee/files/bungee-latin-400-normal.woff')) },
  { name: 'Montserrat', weight: 500, data: await readFile(path('node_modules/@fontsource/montserrat/files/montserrat-latin-500-normal.woff')) },
  { name: 'Montserrat', weight: 700, data: await readFile(path('node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff')) }
]

// Tiny hyperscript helper for satori's element tree.
const h = (type, style, ...children) => ({ type, props: { style, children: children.flat() } })
const img = (src, style) => ({ type: 'img', props: { src, style } })

const toPng = (svg, width) => new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng()

const gradientText = (text, style) =>
  h('div', { display: 'flex', backgroundImage: GRADIENT, backgroundClip: 'text', color: 'transparent', ...style }, text)

/* ---------------- Open Graph image ---------------- */
async function ogImage() {
  const photo = await sharp(path('assets/images/myself.jpeg')).resize(320, 320).jpeg({ quality: 90 }).toBuffer()
  const photoUri = `data:image/jpeg;base64,${photo.toString('base64')}`

  const tree = h(
    'div',
    {
      width: 1200,
      height: 630,
      display: 'flex',
      position: 'relative',
      backgroundColor: COLORS.bg,
      backgroundImage: `radial-gradient(circle at 15% 40%, rgba(220,38,38,0.28) 0%, transparent 55%), radial-gradient(circle at 90% 90%, rgba(251,191,36,0.18) 0%, transparent 50%)`,
      fontFamily: 'Montserrat',
      color: COLORS.text
    },
    // top gradient bar
    h('div', { position: 'absolute', top: 0, left: 0, width: 1200, height: 10, backgroundImage: GRADIENT }),
    // diamond accent
    h('div', { position: 'absolute', top: 50, right: 62, width: 26, height: 26, backgroundColor: COLORS.amber, transform: 'rotate(45deg)' }),
    h(
      'div',
      { display: 'flex', alignItems: 'center', padding: '0 72px', width: '100%', gap: 48 },
      h(
        'div',
        { display: 'flex', flexDirection: 'column', flex: 1 },
        h(
          'div',
          {
            display: 'flex',
            alignSelf: 'flex-start',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            border: '2px solid rgba(34,197,94,0.45)',
            backgroundColor: 'rgba(34,197,94,0.1)',
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: '#a7f3d0',
            marginBottom: 28
          },
          h('div', { width: 12, height: 12, borderRadius: 999, backgroundColor: '#22c55e' }),
          'OPEN TO OPPORTUNITIES'
        ),
        gradientText('MARIUS', { fontFamily: 'Bungee', fontSize: 108, lineHeight: 1, letterSpacing: 4 }),
        gradientText('LEDIG', { fontFamily: 'Bungee', fontSize: 108, lineHeight: 1.05, letterSpacing: 4 }),
        h('div', { display: 'flex', fontSize: 32, fontWeight: 700, marginTop: 26, whiteSpace: 'nowrap' }, 'Full Stack Developer & Entrepreneur'),
        h(
          'div',
          { display: 'flex', fontSize: 20, fontWeight: 500, color: COLORS.muted, marginTop: 12, whiteSpace: 'nowrap' },
          'Strasbourg, France  ·  Epitech Master 2  ·  Founder of Affluence Store'
        ),
        h(
          'div',
          { display: 'flex', gap: 12, marginTop: 30 },
          ['Node.js', 'Vue.js', 'MongoDB', 'Go'].map((t) =>
            h(
              'div',
              {
                display: 'flex',
                padding: '8px 18px',
                border: `2px solid rgba(220,38,38,0.55)`,
                backgroundColor: 'rgba(255,255,255,0.05)',
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.text
              },
              t
            )
          )
        )
      ),
      // portrait with the brutalist offset shadow used by the site's buttons
      h(
        'div',
        { display: 'flex', position: 'relative', width: 314, height: 314, flexShrink: 0 },
        h('div', { position: 'absolute', top: 14, left: 14, width: 300, height: 300, backgroundImage: GRADIENT }),
        img(photoUri, { position: 'absolute', top: 0, left: 0, width: 300, height: 300, border: `4px solid ${COLORS.bg}`, objectFit: 'cover' })
      )
    )
  )

  const svg = await satori(tree, { width: 1200, height: 630, fonts })
  await writeFile(path('public/og-image.png'), toPng(svg, 1200))
}

/* ---------------- Favicons ---------------- */
async function favicons() {
  const size = 512
  const tree = h(
    'div',
    {
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      backgroundColor: COLORS.bg,
      borderRadius: 96,
      border: `22px solid ${COLORS.red}`,
      backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(220,38,38,0.35) 0%, transparent 70%)'
    },
    gradientText('ML', { fontFamily: 'Bungee', fontSize: 250, lineHeight: 1, letterSpacing: -6, marginTop: 14 })
  )

  const svg = await satori(tree, { width: size, height: size, fonts })
  await writeFile(path('public/favicon.svg'), svg)

  const png = (w) => toPng(svg, w)
  await writeFile(path('public/favicon-32.png'), png(32))
  await writeFile(path('public/apple-touch-icon.png'), await sharp(png(180)).flatten({ background: COLORS.bg }).png().toBuffer())
  await writeFile(path('public/icon-192.png'), png(192))
  await writeFile(path('public/icon-512.png'), png(512))

  // favicon.ico = ICONDIR header + one entry per size, each embedding a PNG.
  const sizes = [16, 32, 48]
  const images = sizes.map(png)
  const header = Buffer.alloc(6 + 16 * sizes.length)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(sizes.length, 4)
  let offset = header.length
  sizes.forEach((s, i) => {
    const e = 6 + i * 16
    header.writeUInt8(s, e)
    header.writeUInt8(s, e + 1)
    header.writeUInt16LE(1, e + 4) // colour planes
    header.writeUInt16LE(32, e + 6) // bits per pixel
    header.writeUInt32LE(images[i].length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += images[i].length
  })
  await writeFile(path('public/favicon.ico'), Buffer.concat([header, ...images]))
}

/* ---------------- Hero background ---------------- */
async function hero() {
  await sharp(path('assets/images/landscape.png')).webp({ quality: 72, effort: 6 }).toFile(path('assets/images/landscape.webp'))
}

await Promise.all([ogImage(), favicons(), hero()])
console.log('Assets generated.')
