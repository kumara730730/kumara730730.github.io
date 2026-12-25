const { chromium } = require('playwright-core'),
  { AxeBuilder } = require('@axe-core/playwright')
const fs = require('fs'),
  z = require('zlib'),
  path = require('path')
// Run with a loopback origin and a unique output prefix. See 00_baseline_metrics.md.
const [url, stem] = process.argv.slice(2)
if (!url || new URL(url).hostname !== '127.0.0.1' || !stem || !/^[a-z0-9_-]+$/i.test(stem)) {
  throw Error('Expected a loopback URL and alphanumeric output prefix')
}
const file = path.join(require('os').tmpdir(), stem)
const routes = ['/', '/#projects', '/#work/f1-specialist', '/#work/watch-ai']
async function go() {
  const browser = await chromium.launch({ channel: 'chrome' }),
    out = [],
    checked = {}
  try {
    for (const [i, route] of routes.entries()) {
      const ctx = await browser.newContext({
        viewport: { width: 1366, height: 768 },
        reducedMotion: 'reduce',
      })
      const pg = await ctx.newPage()
      const requests = [],
        errors = [],
        tasks = []
      await pg.route('https://api.github.com/**', (r) => r.fulfill({ status: 403, body: '{}' }))
      pg.on('pageerror', (e) => errors.push(e.message.slice(0, 70)))
      pg.on('response', (r) => {
        if (!r.url().startsWith('http://127.0.0.1')) return
        const u = new URL(r.url()),
          typ = r.request().resourceType()
        const item = { p: u.pathname, t: typ, s: r.status(), n: 0, g: 0 }
        requests.push(item)
        tasks.push(
          r
            .body()
            .then((b) => {
              item.n = b.length
              item.g = z.gzipSync(b, { level: 9 }).length
            })
            .catch(() => {}),
        )
      })
      const response = await pg.goto(url + route)
      await pg.waitForTimeout(1050)
      await pg.evaluate(() => document.fonts.ready)
      await Promise.all(tasks)
      const stats = {
        route: route || '/index.html',
        status: response.status(),
        requests: requests.slice(),
        errors,
      }
      const inspect = () =>
        pg.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          h1: [...document.querySelectorAll('h1')].filter((x) => x.getClientRects().length).length,
          targets: [...document.querySelectorAll('h1,main,header,button#enter,[role=dialog],#case,.library')]
            .filter((e) => e.getClientRects().length)
            .map((e) => [
              e.tagName,
              ...['left', 'top', 'width', 'height'].map((k) => Math.round(e.getBoundingClientRect()[k])),
            ]),
          links: [...document.links]
            .filter((a) => a.origin === location.origin)
            .map((a) => a.pathname + a.hash),
          imgs: [...document.images]
            .filter((x) => x.src)
            .map((x) => [new URL(x.currentSrc || x.src).pathname, x.naturalWidth, x.naturalHeight]),
          canon: !!document.querySelector('link[rel=canonical]'),
          og: !!document.querySelector('meta[property="og:title"]'),
        }))
      stats.desktop = await inspect()
      if (i === 0 || i === 1) await pg.screenshot({ path: file + '-' + i + 'd.png', animations: 'disabled' })
      for (const link of stats.desktop.links) {
        const p = link.split('#')[0]
        if (checked[p] === undefined) checked[p] = (await pg.request.get(new URL(p, url).href)).status()
      }
      if (i < 3) {
        const axe = await new AxeBuilder({ page: pg })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
          .analyze()
        stats.axe = axe.violations.map((v) => [v.id, v.nodes.length, v.nodes[0].target.join(',')])
      }
      await pg.setViewportSize({ width: 390, height: 844 })
      await pg.waitForTimeout(370)
      stats.mobile = await inspect()
      if (i === 0 || i === 1) await pg.screenshot({ path: file + '-' + i + 'm.png', animations: 'disabled' })
      out.push(stats)
      fs.writeFileSync(file + 'routes.json', JSON.stringify({ out, checked }))
      console.log(route, stats.status, stats.desktop.width, stats.mobile.width, stats.axe, errors)
      await pg.context().close()
    }
  } finally {
    await browser.close()
  }
}
go().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
