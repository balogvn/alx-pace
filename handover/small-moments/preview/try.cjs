// Uses the preview as a person would: every tap and every Play, both versions, at several sizes, in light and dark, and with reduced motion.
const { chromium } = require('playwright')
const ok = (what, yes, more = '') => { if (!yes) { console.log('  NO  ', what, more); process.exitCode = 1 } return yes }
const BLUE = 'rgb(4, 82, 240)'
;(async () => {
  const b = await chromium.launch(), longest = {}
  await Promise.all((process.env.ONLY ? JSON.parse(process.env.ONLY) : [[320, 568, 'light'], [360, 640, 'dark'], [390, 664, 'light'], [412, 760, 'dark'], [720, 860, 'light'], [1280, 860, 'light']]).flatMap(([w, h, scheme]) => [false, true].map(async (reduce) => {
    if (reduce && w !== 390 && w !== 1280) return
    const at = `${w}x${h} ${scheme}${reduce ? ' reduced' : ''}`, ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1.5, colorScheme: scheme, hasTouch: true, isMobile: w < 700, reducedMotion: reduce ? 'reduce' : 'no-preference' })
    const page = await ctx.newPage(), bad = []
    page.on('pageerror', (e) => bad.push(String(e))); page.on('console', (m) => m.type() === 'error' && bad.push(m.text())); page.on('request', (r) => /^http/.test(r.url()) && bad.push('asked for ' + r.url())); page.on('popup', (p) => bad.push('opened ' + p.url()))
    await page.goto('file://' + __dirname + '/wrapped.html'); await page.waitForSelector('#tick-title'); await page.evaluate(() => document.fonts.ready)
    // Every frame: how many canvases hold confetti, and whether anything has made the page wider than the screen.
    await page.evaluate(() => { window.seen = { drawn: 0, wide: 0 }; const look = () => { seen.drawn = Math.max(seen.drawn, [...document.querySelectorAll('.burst canvas')].filter((c) => c.width > 0).length); const over = document.documentElement.scrollWidth - innerWidth; if (over > seen.wide) { seen.wide = over; seen.what = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 0.5 }).map((e) => `${e.tagName}.${String(e.className?.baseVal ?? e.className).slice(0, 50)} right ${Math.round(e.getBoundingClientRect().right)} in ${e.closest('section')?.className}`).slice(0, 4).join(' | ') + ` with ${document.getAnimations().map((a) => a.animationName).join(' ')}; ${document.querySelector('[role=dialog]') ? 'card open' : 'no card'}; ${document.querySelector('#version-new').checked ? 'new' : 'today'}` } requestAnimationFrame(look) }; look() })
    await page.waitForTimeout(1900)
    const moving = () => page.evaluate(() => document.getAnimations().filter((a) => a.animationName && a.playState !== 'finished' && a.effect.getComputedTiming().duration > 1).map((a) => a.animationName).sort().join(' '))
    const confetti = () => page.evaluate(() => { const n = seen.drawn; seen.drawn = 0; return n })
    const sec = (id) => page.locator(`section[aria-labelledby="${id}-title"]`), box = (id, i) => sec(id).getByRole('checkbox').nth(i), dialog = page.locator('[role=dialog]')
    ok(`${at}: nothing moves once loaded, and no confetti`, (await moving()) === '' && (await confetti()) === 0)
    if (reduce) { ok(`${at}: says why nothing moves`, await page.getByText('This device is set to reduce motion').isVisible()); await page.screenshot({ path: `shots/still-${w}.png` }) }
    // One after another, new then today's.
    for (const version of ['new', 'now']) {
      const lively = version === 'new' && !reduce
      const expect = (what, m, names) => ok(`${at} ${version}: ${what}`, lively ? names.every((n) => m.includes(n)) : m === '', `[${m}]`)
      const flew = async (what) => { const n = await confetti(); ok(`${at} ${version}: confetti for ${what}`, lively ? n > 0 : n === 0, n) }
      await page.locator(`#version-${version}`).check({ force: true }); await page.waitForTimeout(80)
      ok(`${at} ${version}: switching sets nothing off`, (await moving()) === '', await moving())
      ok(`${at} ${version}: starts unticked`, (await box('tick', 0).getAttribute('aria-checked')) === 'false')

      // The catch-up card.
      const card = sec('nudge').locator('section').first(), fill = () => card.evaluate((e) => getComputedStyle(e).backgroundColor), said = () => card.locator('p').first().innerText()
      ok(`${at} ${version}: the card's colour`, ((await fill()) === BLUE) === (version === 'new'), await fill()); ok(`${at} ${version}: it counts two`, /2 lessons from earlier weeks/.test(await said()), await said())
      await card.getByRole('button', { name: 'Catch up now' }).tap(); await page.waitForTimeout(reduce ? 60 : 700)
      const went = await page.evaluate(() => { const r = document.activeElement.getBoundingClientRect(), bar = document.querySelector('.bar').getBoundingClientRect(); return { on: document.activeElement.textContent, clear: r.top >= bar.bottom - 1 && r.bottom < innerHeight, top: r.top, bar: bar.bottom } })
      ok(`${at} ${version}: Catch up now goes to the list`, /Catch up first/i.test(went.on) && went.clear, JSON.stringify(went))
      for (const name of ['Clean Sheet', 'Select XI']) { await card.getByRole('button', { name: new RegExp(name) }).tap(); ok(`${at} ${version}: ${name} says it opens in Pace`, await sec('nudge').getByText('The games don’t open in this preview.').isVisible()) }
      const [first, second] = [box('nudge', 0), box('nudge', 1)]; await second.scrollIntoViewIfNeeded()
      const place = () => page.evaluate(() => [...document.querySelectorAll('section[aria-labelledby="nudge-title"] [role=checkbox]')].slice(0, 2).map((e) => { let y = 0; for (let x = e; x; x = x.offsetParent) y += x.offsetTop; return y }))
      const before = await place(); await first.tap(); expect('an overdue tick', await moving(), ['pop-box', 'tick-draw']); await page.waitForTimeout(500); ok(`${at} ${version}: it counts one`, /1 lesson from earlier weeks/.test(await said()), await said())
      await second.tap(); await page.waitForTimeout(800); ok(`${at} ${version}: then right on pace, and no longer blue`, /Right on pace/.test(await said()) && (await fill()) !== BLUE, `${await said()} ${await fill()}`)
      ok(`${at} ${version}: the lessons stay where they were`, String(await place()) === String(before), `${before} then ${await place()}`); await flew('an overdue tick')

      await box('tick', 0).tap(); expect('a tick', await moving(), ['pop-box', 'pop-tick', 'tick-draw', 'pop-ring', 'sweep']); await page.waitForTimeout(700); await flew('a tick')
      await sec('tick').getByText('Spreadsheet Functions and Distributions', { exact: true }).first().tap(); expect('the week-done line', await moving(), ['pop-week', 'pop-box'])
      ok(`${at} ${version}: the week-done line shows`, await sec('tick').getByRole('status').first().innerText().then((t) => /done/.test(t)).catch(() => false))
      await page.waitForTimeout(700); await flew('the week-done line')
      await box('week', 1).tap(); expect('the week number', await moving(), ['pop-week', 'sweep']); await page.waitForTimeout(700); await flew('a finished week')

      await box('module', 0).tap(); await dialog.waitFor(); expect('the medal', await moving(), ['medal-drop', 'card-in', 'veil-in', 'medal-rays'])
      const ends = await page.evaluate(() => Math.max(0, ...document.getAnimations().map((a) => a.effect.getComputedTiming().endTime))); if (lively) { longest.styles = Math.max(longest.styles ?? 0, ends) }
      await page.waitForTimeout(700); if (lively && w < 700) await page.screenshot({ path: `shots/mid-${w}-${scheme}.png` }); await page.waitForTimeout(1900)
      ok(`${at} ${version}: over within two and a half seconds`, (await moving()) === '' && (await page.evaluate(() => [...document.querySelectorAll('.burst canvas')].every((c) => c.width === 0)))); await flew('the medal')
      await page.screenshot({ path: `shots/card-${w}-${scheme}-${version}${reduce ? '-reduced' : ''}.png` })
      const top = await page.evaluate(() => { const d = document.querySelector('[role=dialog]'), t = d.querySelector('#milestone-title').getBoundingClientRect(), x = d.querySelector('button').getBoundingClientRect(), medal = d.querySelector('.medal')?.getBoundingClientRect(); return { title: Math.round(t.top), x: Math.round(x.top), medal: medal && Math.round(medal.bottom), wide: d.parentElement.scrollWidth > d.parentElement.clientWidth } })
      if (version === 'new') { ok(`${at}: title and X on screen`, top.title >= 0 && top.x >= 0 && !top.wide, JSON.stringify(top)); ok(`${at}: medal there`, !!top.medal) } else ok(`${at}: today has no medal`, !top.medal)
      await dialog.getByRole('button', { name: 'Share on LinkedIn' }).tap(); ok(`${at} ${version}: sharing posts nothing and says so`, await dialog.getByText('nothing was posted').waitFor({ timeout: 1000 }).then(() => true, () => false))
      if (version === 'new') await dialog.getByRole('button', { name: 'Not now' }).last().tap(); else await page.keyboard.press('Escape')
      ok(`${at} ${version}: closes`, (await dialog.count()) === 0)

      // Play starts over and does it again.
      for (const id of ['tick', 'week']) { await page.locator(`#${id}-play`).tap(); await page.waitForTimeout(640); expect(`Play: ${id}`, await moving(), [id === 'tick' ? 'pop-box' : 'pop-week']); await page.waitForTimeout(400); await flew(`Play: ${id}`) }
      for (const _ of [1, 2]) { await page.locator('#module-play').tap(); await dialog.waitFor({ timeout: 1500 }); expect('Play: the medal', await moving(), ['medal-drop']); await page.keyboard.press('Escape'); ok(`${at} ${version}: Escape closes`, (await dialog.count()) === 0); ok(`${at} ${version}: focus returns to Play`, (await page.evaluate(() => document.activeElement.id)) === 'module-play') }
      await page.waitForTimeout(1500); await confetti()
    }
    if (reduce) { await page.locator('#version-new').check({ force: true }); await page.locator('#motion-anyway').tap(); await page.locator('#tick-play').tap(); await page.waitForTimeout(640); ok(`${at}: shown on request`, (await moving()).includes('pop-box')); await page.waitForTimeout(400); ok(`${at}: with its confetti`, (await confetti()) > 0) }
    ok(`${at}: never wider than the screen`, (await page.evaluate(() => seen.wide)) <= 0, await page.evaluate(() => `${seen.wide} px: ${seen.what}`)); ok(`${at}: no errors`, !bad.length, bad.join('; ')); await ctx.close()
  })))
  await b.close(); console.log(`the styles' longest: ${longest.styles} ms`); console.log(process.exitCode ? 'some checks failed' : 'every check passed')
})().catch((e) => { console.error(e); process.exit(1) })
