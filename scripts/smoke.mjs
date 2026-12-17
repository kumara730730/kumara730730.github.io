import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { AxeBuilder } from '@axe-core/playwright'

const url = process.argv[2] || 'http://127.0.0.1:4173/'
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
)
const errors = []
async function pageFor(options) {
  const ctx = await browser.newContext(options)
  const page = await ctx.newPage()
  page.setDefaultTimeout(15000)
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.url().startsWith(url) && response.status() >= 400) errors.push(response.url())
  })
  await page.route('https://api.github.com/**', (route) => route.fulfill({ status: 403, body: '{}' }))
  return page
}
async function audit(page) {
  const result = await new AxeBuilder({ page }).analyze()
  errors.push(...result.violations.map((v) => [v.id, v.nodes[0]?.target]))
}
try {
  const p = await pageFor({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' })
  await p.goto(url)
  await p.getByText('Enter silent').click()
  const player = p.getByRole('region', { name: /Music\. Space/ })
  await player.getByLabel(/Music controls/).click()
  await player.getByLabel('Play music', { exact: true }).first().click()
  const seek = player.getByLabel('Seek')
  await p.waitForFunction(() => !!document.querySelector('[role=region] [aria-label=Seek]:enabled'))
  await seek.focus()
  await seek.press('ArrowRight')
  assert.ok(Number(await seek.inputValue()) > 0)
  await player.getByLabel('Pause music', { exact: true }).first().click()
  await player.getByLabel('Mute', { exact: true }).click()
  await player.getByLabel('Next track', { exact: true }).click()
  await player.getByLabel('Previous track', { exact: true }).click()
  await p.keyboard.press('Escape')
  await p.reload()
  await player.getByLabel(/Music controls/).click()
  await player.getByLabel('Unmute').click()
  await p.keyboard.press('Escape')
  assert.equal(await p.getByRole('dialog').count(), 0)
  assert.equal(await p.locator('#github h3').count(), 3)
  await audit(p)
  await p.getByText('Menu', { exact: true }).click()
  await p.keyboard.press('Escape')
  await p.locator('[data-project=f1-specialist]').click()
  await p.waitForURL('**/#work/f1-specialist')
  const lap = p.getByLabel('Inspect race lap')
  await lap.press('ArrowRight')
  assert.equal(await lap.inputValue(), '55')
  await p.getByLabel('Race segment').selectOption('1')
  assert.equal(await lap.getAttribute('min'), '1')
  await p.locator('#case [data-track] button').first().click()
  await p.getByLabel('Zoom in').click()
  await p.keyboard.press('Escape')
  await p.waitForSelector('[role=dialog]', { state: 'detached' })
  await p
    .locator('#case')
    .getByRole('button', { name: /Next project/i })
    .click()
  await p.waitForURL('**/#work/watch-ai')
  await audit(p)
  await p.goBack()
  await p.waitForSelector('#projects')
  await p.locator('#certificates button').first().click()
  await p.getByLabel('Zoom in').click()
  await p.getByLabel('Close viewer').click()
  await p.context().close()
  console.log('Desktop controls, audio, keyboard, offline GitHub and case studies passed')
  const m = await pageFor({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  await m.goto(url + '#projects')
  await m.locator('[data-project=watch-ai]').tap()
  await m.locator('#projects').getByText('View case study').tap()
  await m.waitForSelector('#case')
  await m.keyboard.press('Escape')
  await m.waitForSelector('#home')
  for (const width of [320, 375, 390, 768, 1024]) {
    await m.setViewportSize({ width, height: 820 })
    await m.evaluate(() => document.fonts.ready)
    assert.equal(
      await m.evaluate(() => document.documentElement.scrollWidth),
      width,
      'Unexpected horizontal overflow at ' + width,
    )
  }
  await m.context().close()
  const fallback = await pageFor({})
  await fallback.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (name, ...args) {
      return name.startsWith('webgl') ? null : original.call(this, name, ...args)
    }
  })
  await fallback.goto(url + '#work')
  await fallback.getByRole('button', { name: 'View F1 Specialist case study' }).click()
  await fallback.waitForSelector('#case')
  assert.equal(await fallback.locator('canvas').count(), 0)
  assert.deepEqual(errors, [])
  console.log('Touch previews, viewport widths, WebGL fallback and axe checks passed')
} finally {
  await browser.close()
}
