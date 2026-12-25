// Layout check for the homepage since site#13 (one scrolling page: a hero, five sections, a contact strip).
// Usage: node tools/home-check.mjs [index.html]
// At seven computer sizes and five touch sizes it checks: no sideways scroll; the name card fits the first
// screen and clears the menu and the zoom/Background dock; every menu link lands on its section and lights up;
// no card or line runs out of its box; each paper's "Key ideas" panel opens from its button and from #acb-style
// links, fits the screen, takes focus and gives it back; the Background panel opens on screen; the zoom buttons
// work and the page still fits at the largest step; with reduced motion everything is shown and holds still.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const pw = await import('playwright').catch(() => import('/opt/node22/lib/node_modules/playwright/index.mjs'));
const url = pathToFileURL(resolve(process.argv[2] || 'index.html')).href;
const COMPUTERS = [[1120, 700], [1280, 720], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [2560, 1440]];
const TOUCH = [[393, 852], [360, 740], [820, 1180], [1180, 820], [1366, 1024]];
const browser = await pw.chromium.launch(); const fails = []; const errs = [];
const bad = (where, what) => fails.push(`${where}: ${what}`);
const overlap = (a, b) => a && b && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
const rect = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? { left: r.left, right: r.right, top: r.top, bottom: r.bottom } : null; }, sel);
const still = page => page.addStyleTag({ content: 'html { scroll-behavior: auto !important; } *, *::before, *::after { animation-duration: 1ms !important; animation-delay: 0s !important; transition-duration: 1ms !important; transition-delay: 0s !important; }' });

for (const [w, h, touch] of [...COMPUTERS.map(s => [...s, false]), ...TOUCH.map(s => [...s, true])]) {
  const where = `${w}x${h}${touch ? ' touch' : ''}`;
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && w < 900 });
  page.on('pageerror', e => errs.push(`${where}: ${e}`));
  await page.goto(url, { waitUntil: 'networkidle' }); await still(page); await page.waitForTimeout(400);

  // no sideways scroll
  const wide = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  if (wide[0] > wide[1] + 1 || wide[1] > w + 1) bad(where, `page is ${wide[0]}px wide in a ${w}px window`);

  // the name card fits the first screen and clears the menu and the dock
  const hub = await rect(page, '.hub'), nav = await rect(page, '.navpill'), dock = await rect(page, '.dock');
  if (!hub || hub.bottom > h || hub.top < 0) bad(where, `name card runs off the first screen (${hub && Math.round(hub.top)}..${hub && Math.round(hub.bottom)})`);
  if (overlap(hub, nav)) bad(where, 'name card meets the menu');
  if (overlap(hub, dock)) bad(where, 'name card meets the zoom/Background dock');
  if (overlap(nav, dock)) bad(where, 'menu meets the zoom/Background dock');
  if (nav && (nav.left < 0 || nav.right > w)) bad(where, 'menu runs off the screen');

  // no card, line or chip runs out of its box
  const spill = await page.evaluate(() => {   // any element with its own text that sticks out of the card or panel it sits in
    const out = [];
    for (const box of document.querySelectorAll('.panel, .bcard, .paper, .res-line, .facts > div, .tl li, .foot, .hub')) {
      const b = box.getBoundingClientRect();
      for (const el of box.querySelectorAll('*')) {
        if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
        const r = el.getBoundingClientRect(); if (!r.width) continue;
        if (r.right > b.right + 1 || r.left < b.left - 1) out.push(`${box.className.split(' ').slice(0, 2).join('.')} > ${el.tagName.toLowerCase()}`);
      }
    }
    return out; });
  if (spill.length) bad(where, `text runs out of: ${[...new Set(spill)].join(', ')}`);

  // each menu link lands on its section and lights up
  for (const id of ['building', 'research', 'about', 'teaching', 'education', 'contact', 'top']) {
    await page.evaluate(id => document.querySelector(`.navpill a[href="#${id}"]`).click(), id); await page.waitForTimeout(250);
    const st = await page.evaluate(id => { const s = document.getElementById(id), r = s.getBoundingClientRect(), on = document.querySelector('.navpill a.on');
      return { top: r.top, bottom: r.bottom, on: on && on.hash.slice(1) }; }, id);
    if (st.on !== id) bad(where, `menu lights "${st.on}" after a click on "${id}"`);
    const onScreen = id === 'contact' ? st.top < h && st.bottom <= h + 1 : st.top <= h * 0.6 && st.bottom >= 40;   // the contact strip ends the page
    if (!onScreen) bad(where, `"${id}" is not on screen after its menu link (top ${Math.round(st.top)})`);
  }

  // "Key ideas": from the card's button, then the sister-paper button inside, then Esc
  await page.evaluate(() => scrollTo(0, document.getElementById('research').offsetTop)); await page.waitForTimeout(150);
  for (const id of ['acb', 'mdc', 'review']) {
    await page.click(`.paper.${id} .key`); await page.waitForTimeout(200);
    const d = await page.evaluate(id => { const d = document.getElementById('d-' + id), r = d.getBoundingClientRect(), sc = d.querySelector('.pd-scroll');
      return { open: d.open, l: r.left, r: r.right, t: r.top, b: r.bottom, wide: sc.scrollWidth > sc.clientWidth + 1, focus: document.activeElement === d.querySelector('h2') }; }, id);
    if (!d.open) { bad(where, `${id} panel did not open`); continue; }
    if (d.l < 0 || d.r > w || d.t < 0 || d.b > h) bad(where, `${id} panel runs off the screen`);
    if (d.wide) bad(where, `${id} panel's text runs out sideways`);
    if (!d.focus) bad(where, `${id} panel's title did not take focus`);
    await page.keyboard.press('Escape'); await page.waitForTimeout(150);
    const back = await page.evaluate(id => ({ open: document.getElementById('d-' + id).open, focus: document.activeElement === document.querySelector(`.paper.${id} .key`) }), id);
    if (back.open) bad(where, `${id} panel did not close on Esc`);
    if (!back.focus) bad(where, `focus did not return to ${id}'s button`);
  }
  await page.click('.paper.acb .key'); await page.waitForTimeout(150);
  await page.click('#d-acb .hop'); await page.waitForTimeout(200);
  const hop = await page.evaluate(() => [document.getElementById('d-acb').open, document.getElementById('d-mdc').open]);
  if (hop[0] || !hop[1]) bad(where, 'the sister-paper button did not swap ACB for MDC');
  await page.keyboard.press('Escape'); await page.waitForTimeout(150);

  // the Background panel opens on screen and closes on Esc
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(100);
  await page.click('.dock .bg-btn'); await page.waitForTimeout(150);
  const bg = await rect(page, '#bgpanel');
  if (!bg) bad(where, 'Background panel did not open');
  else if (bg.left < 0 || bg.right > w || bg.top < 0 || bg.bottom > h) bad(where, 'Background panel runs off the screen');
  await page.keyboard.press('Escape'); await page.waitForTimeout(100);
  if (await page.evaluate(() => !document.getElementById('bgpanel').hidden)) bad(where, 'Background panel did not close on Esc');

  // zoom buttons (computers and iPads in landscape): bigger type, and still no sideways scroll at the largest step
  if (await page.evaluate(() => getComputedStyle(document.querySelector('.zoomer')).display !== 'none')) {
    const fs0 = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
    for (let i = 0; i < 4; i++) await page.click('#zin');
    const z = await page.evaluate(() => [parseFloat(getComputedStyle(document.documentElement).fontSize), document.documentElement.scrollWidth, innerWidth]);
    if (!(z[0] > fs0 * 1.5)) bad(where, `zoom in did not enlarge the type (${fs0} -> ${z[0]})`);
    if (z[1] > z[2] + 1) bad(where, 'sideways scroll at the largest zoom');
    const hubZ = await rect(page, '.hub'); if (hubZ && overlap(hubZ, await rect(page, '.navpill'))) bad(where, 'name card meets the menu at the largest zoom');
    for (let i = 0; i < 4; i++) await page.click('#zout');
    await page.evaluate(() => localStorage.removeItem('yj-zoom'));
  }
  await page.close();

  // opened straight from an old #acb link
  const p2 = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && w < 900 });
  await p2.goto(url + '#review', { waitUntil: 'networkidle' }); await p2.waitForTimeout(300);
  if (!(await p2.evaluate(() => document.getElementById('d-review').open))) bad(where, '#review did not open its panel');
  await p2.close();
}

// reduced motion: everything is shown at once and nothing moves
for (const [w, h, touch] of [[1440, 900, false], [393, 852, true]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, reducedMotion: 'reduce' });
  await page.goto(url, { waitUntil: 'networkidle' }); await page.waitForTimeout(300);
  const st = await page.evaluate(() => ({
    hidden: [...document.querySelectorAll('.rv')].filter(e => getComputedStyle(e).opacity !== '1').length,
    running: document.getAnimations().filter(a => a.playState === 'running').map(a => a.animationName || a.transitionProperty || '?'),
    smil: [...document.querySelectorAll('svg.v-c, svg.bigorbit')].filter(s => !s.animationsPaused()).length }));
  if (st.hidden) bad(`${w}x${h} reduced motion`, `${st.hidden} blocks still hidden`);
  if (st.running.length) bad(`${w}x${h} reduced motion`, `still moving: ${[...new Set(st.running)].join(', ')}`);
  if (st.smil) bad(`${w}x${h} reduced motion`, `${st.smil} SVG drawings still animating`);
  await page.close();
}
await browser.close();
for (const e of errs) fails.push(`page error ${e}`);
if (fails.length) { console.log(fails.join('\n')); console.log(`FAIL: ${fails.length} problem(s)`); process.exit(1); }
console.log(`PASS: ${COMPUTERS.length} computer and ${TOUCH.length} touch sizes; menu, panels, Background, zoom and reduced motion all behave`);
