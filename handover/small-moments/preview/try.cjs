// Uses the preview as a person would: every tap and every Play, both versions, at several sizes, in light and dark, and with reduced motion.
const { chromium } = require('playwright')
const ok = (what, yes, more = '') => { if (!yes) { console.log('  NO  ', what, more); process.exitCode = 1 } return yes }
;(async () => {
  const b = await chromium.launch()
  await Promise.all([[320, 568, 'light'], [360, 640, 'dark'], [390, 664, 'light'], [412, 760, 'dark'], [720, 860, 'light'], [1280, 860, 'light']].flatMap(([w, h, scheme]) => [false, true].map(async (reduce) => {
    if (reduce && w !== 390 && w !== 1280) return
    const at = `${w}x${h} ${scheme}${reduce ? ' reduced' : ''}`, ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1.5, colorScheme: scheme, hasTouch: true, isMobile: w < 700, reducedMotion: reduce ? 'reduce' : 'no-preference' })
    const page = await ctx.newPage(), bad = []
    page.on('pageerror', (e) => bad.push(String(e))); page.on('console', (m) => m.type() === 'error' && bad.push(m.text())); page.on('request', (r) => /^http/.test(r.url()) && bad.push('asked for ' + r.url())); page.on('popup', (p) => bad.push('opened ' + p.url()))
    await page.goto('file://' + __dirname + '/wrapped.html'); await page.waitForSelector('#tick-title'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(1100)
    const moving = () => page.evaluate(() => document.getAnimations().filter((a) => a.animationName && a.playState !== 'finished' && a.effect.getComputedTiming().duration > 1).map((a) => a.animationName).sort().join(' '))
    const sec = (id) => page.locator(`section[aria-labelledby="${id}-title"]`), box = (id, i) => sec(id).getByRole('checkbox').nth(i), dialog = page.locator('[role=dialog]')
    ok(`${at}: nothing moves once loaded`, (await moving()) === '')
    if (reduce) { ok(`${at}: says why nothing moves`, await page.getByText('This device is set to reduce motion').isVisible()); await page.screenshot({ path: `shots/still-${w}.png` }) }
    // One after another, new then today's.
    for (const version of ['new', 'now']) {
      await page.locator(`#version-${version}`).check({ force: true }); await page.waitForTimeout(60)
      ok(`${at} ${version}: switching sets nothing off`, (await moving()).replace(/medal-\S+/g, '').trim() === '', await moving())
      ok(`${at} ${version}: starts unticked`, (await box('tick', 0).getAttribute('aria-checked')) === 'false')
      await box('tick', 0).tap(); let m = await moving()
      const expect = (what, names) => { const want = version === 'new' && !reduce; ok(`${at} ${version}: ${what}`, want ? names.every((n) => m.includes(n)) : m === '', `[${m}]`) }
      expect('the tick pops', ['pop-tick', 'pop-box', 'pop-ring'])
      await page.waitForTimeout(550); await sec('tick').getByText('Spreadsheet Functions and Distributions', { exact: true }).first().tap(); m = await moving(); expect('the week-done line bounces', ['pop-week', 'pop-tick'])
      ok(`${at} ${version}: the week-done line shows`, await sec('tick').getByRole('status').first().innerText().then((t) => /done/.test(t)).catch(() => false))
      await page.waitForTimeout(550); await box('week', 1).tap(); m = await moving(); expect('the week number bounces', ['pop-week'])
      await page.waitForTimeout(550)
      const tapped = Date.now(); await box('module', 0).tap(); await dialog.waitFor(); m = await moving(); expect('the medal drops', ['medal-drop', 'card-in', 'veil-in'])
      const waits = await page.evaluate(() => Math.max(0, ...document.getAnimations().map((a) => a.effect.getComputedTiming().endTime))); if (version === 'new' && !reduce) ok(`${at}: all over within a second`, waits > 0 && waits < 1000, waits); if (process.env.TELL) console.log(at, version, 'ends at', waits)
      await page.waitForTimeout(1050); await page.screenshot({ path: `shots/card-${w}-${scheme}-${version}${reduce ? '-reduced' : ''}.png` })
      const top = await page.evaluate(() => { const d = document.querySelector('[role=dialog]'), t = d.querySelector('#milestone-title').getBoundingClientRect(), x = d.querySelector('button').getBoundingClientRect(), s = [...d.querySelectorAll('button')][1].getBoundingClientRect(), medal = d.querySelector('.medal')?.getBoundingClientRect(); return { title: Math.round(t.top), x: Math.round(x.top), share: Math.round(s.bottom), medal: medal && Math.round(medal.bottom), height: Math.round(d.getBoundingClientRect().height), wide: d.scrollWidth > d.clientWidth } })
      if (version === 'new') { ok(`${at}: title and X on screen`, top.title >= 0 && top.x >= 0 && !top.wide, JSON.stringify(top)); ok(`${at}: medal there`, !!top.medal) } else ok(`${at}: today has no medal`, !top.medal)
      if (!reduce) console.log(at, version, JSON.stringify(top))
      await dialog.getByRole('button', { name: 'Share on LinkedIn' }).tap(); ok(`${at} ${version}: sharing posts nothing and says so`, await dialog.getByText('nothing was posted').waitFor({ timeout: 1000 }).then(() => true, () => false))
      if (version === 'new') await dialog.getByRole('button', { name: 'Not now' }).last().tap(); else await page.keyboard.press('Escape')
      ok(`${at} ${version}: closes`, (await dialog.count()) === 0)
      // Play, each twice: it starts over and does it again.
      for (const id of ['tick', 'week']) { await page.locator(`#${id}-play`).tap(); await page.waitForTimeout(620); m = await moving(); expect(`Play shows ${id}`, [id === 'tick' ? 'pop-tick' : 'pop-week']) }
      for (const _ of [1, 2]) { await page.locator('#module-play').tap(); await dialog.waitFor({ timeout: 1500 }); m = await moving(); expect('Play shows the medal', ['medal-drop']); await page.keyboard.press('Escape'); ok(`${at} ${version}: Escape closes`, (await dialog.count()) === 0); ok(`${at} ${version}: focus returns to Play`, (await page.evaluate(() => document.activeElement.id)) === 'module-play', await page.evaluate(() => document.activeElement.outerHTML.slice(0, 80))) }
    }
    if (reduce) { await page.locator('#version-new').check({ force: true }); await page.locator('#motion-anyway').tap(); await page.locator('#tick-play').tap(); await page.waitForTimeout(620); ok(`${at}: shown on request`, (await moving()).includes('pop-tick')) }
    ok(`${at}: fits`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); ok(`${at}: no errors`, !bad.length, bad.join('; ')); await ctx.close()
  })))
  await b.close(); console.log(process.exitCode ? 'some checks failed' : 'every check passed')
})().catch((e) => { console.error(e); process.exit(1) })
