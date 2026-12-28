// 建置的最后一步，npm run build 会自动执行：
//   1. 产生给 Google 看的 sitemap.xml、robots.txt，有填 AdSense 编号时再加 ads.txt
//   2. 检查每一页的链接和图片都找得到。有坏掉的就停下来，不会上线
import fs from 'node:fs'
import path from 'node:path'
import { adsenseId, siteUrl } from '../src/config.ts'

const dist = path.resolve(import.meta.dirname, '../dist')
const files = fs.readdirSync(dist, { recursive: true, encoding: 'utf8' }).map((file) => '/' + file.replaceAll(path.sep, '/'))
const pages = files.filter((file) => file.endsWith('.html'))

// ---------- 1. 产生档案 ----------
const urls = pages
  .filter((page) => page !== '/404.html')
  .map((page) => siteUrl + page.replace(/index\.html$/, ''))
  .sort()

fs.writeFileSync(
  dist + '/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
)
fs.writeFileSync(dist + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`)

if (adsenseId) {
  if (!/^ca-pub-\d{16}$/.test(adsenseId)) stop(['config.ts 的 adsenseId 不对，应该是 ca-pub- 后面 16 个数字'])
  fs.writeFileSync(dist + '/ads.txt', `google.com, ${adsenseId.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`)
}

// ---------- 2. 检查链接 ----------
const problems: string[] = []

for (const page of pages) {
  const html = fs.readFileSync(dist + page, 'utf8')

  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (link.startsWith('#')) {
      if (!html.includes(`id="${link.slice(1)}"`)) problems.push(`${page} 里没有这一章：${link}`)
    } else if (link.startsWith('/')) {
      const file = decodeURI(link.split(/[?#]/)[0])
      if (!files.includes(file.endsWith('/') ? file + 'index.html' : file)) problems.push(`${page} 里的链接找不到：${link}`)
    }
  }
}

if (problems.length) stop(problems)
console.log(`✔ 完成：${pages.length} 页，链接和图片都找得到`)

function stop(messages: string[]) {
  console.error('✖ ' + messages.join('\n✖ '))
  process.exit(1)
}
