import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { format } from 'prettier'
import sharp from 'sharp'
import { galleryProjects } from '../src/data/gallery.js'

const output = new URL('../src/data/galleryImageWidths.json', import.meta.url)
const sources = new Set(
  galleryProjects.flatMap(project => [project.thumbnail, ...project.images.map(image => image.src)])
)
const widthOverrides = {}
const errors = []

async function imageWidth(source) {
  const file = new URL(`../public${source}`, import.meta.url)
  const { width } = await sharp(fileURLToPath(file)).metadata()
  if (!width) throw new Error(`Could not read the width of ${source}`)
  return width
}

for (const source of [...sources].sort()) {
  try {
    const [full, medium] = await Promise.all([
      imageWidth(source),
      imageWidth(source.replace(/\.webp$/, '-900.webp')),
      imageWidth(source.replace(/\.webp$/, '-thumb.webp'))
    ])
    if (full !== 1600 || medium !== 900) widthOverrides[source] = [full, medium]
  } catch (error) {
    errors.push(`${source}: ${error.message}`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else {
  const generated = await format(JSON.stringify(widthOverrides), { parser: 'json' })
  if (process.argv.includes('--check')) {
    if ((await readFile(output, 'utf8')) !== generated) {
      console.error('Gallery image widths are out of date. Run npm run gallery:metadata.')
      process.exitCode = 1
    } else {
      console.log(`Validated full, medium and thumbnail files for ${sources.size} gallery images.`)
    }
  } else {
    await writeFile(output, generated)
    console.log(
      `Recorded width overrides for ${Object.keys(widthOverrides).length} gallery images.`
    )
  }
}
