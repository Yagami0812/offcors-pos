import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const distDir = path.resolve(process.cwd(), 'dist')
const serverEntry = path.resolve(process.cwd(), 'dist-server', 'entry-server.js')

const { render } = await import(pathToFileURL(serverEntry).href)

const pages = [
  { file: 'index.html', page: 'home' },
  { file: 'features.html', page: 'features' },
  { file: 'how-to-buy.html', page: 'how-to-buy' },
  { file: 'faq.html', page: 'faq' },
  { file: 'terms.html', page: 'terms' },
  { file: 'setup.html', page: 'setup' },
  { file: 'changelog.html', page: 'changelog' },
  { file: '404.html', page: 'not-found' },
  { file: 'tl.html', page: 'tl' },
]

for (const { file, page } of pages) {
  const filePath = path.join(distDir, file)
  const html = fs.readFileSync(filePath, 'utf8')
  const markup = render(page)
  const token = `<div id="root" data-page="${page}"></div>`
  if (!html.includes(token)) {
    throw new Error(`placeholder not found in ${file}`)
  }
  const next = html.replace(token, `<div id="root" data-page="${page}">${markup}</div>`)
  fs.writeFileSync(filePath, next)
  console.log(`prerendered ${file}`)
}