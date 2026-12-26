// Worst-case text contrast on the homepage glass.
// For every element with text it samples what sits under the glyph pixels themselves (glass, blurred photo and
// the 1px paper edge included) and compares the text colour with the worst 5% of that ground: the darkest 5% under
// dark text, the lightest 5% under light text. Usage: node tools/contrast-floor.mjs [index.html] [floor] [scene|all]
// (default 4.5, the default scene). Since site#11 the homepage has six background scenes: name one (e.g. m83) or
// say all. Since site#13 the homepage is one scrolling page: the tool walks down it a screen at a time, then opens
// each paper's "Key ideas" panel, at two computer sizes, an iPad both ways and a phone.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const pw = await import('playwright').catch(() => import('/opt/node22/lib/node_modules/playwright/index.mjs'));
const file = resolve(process.argv[2] || 'index.html'); const floor = Number(process.argv[3] || 4.5); const want = process.argv[4] || '';
const SKIP = '.num, .glyph, .cue, .bigorbit, .mark, [aria-hidden="true"]';   // decorative: outlined numbers, faint paper glyphs, drawings
const FIXED = '.navpill, .dock';   // the menu and the zoom/Background dock float over the page: measured on the first screen, hidden for the rest
const RUNS = [[1440, 900, false], [1280, 720, false], [1180, 820, true], [820, 1180, true], [393, 852, true]];
const browser = await pw.chromium.launch(); let worstOverall = Infinity;
let scenes = [want];
if (want === 'all') {   // every scene the Background panel offers
  const page = await browser.newPage(); await page.goto(pathToFileURL(file).href, { waitUntil: 'load' }).catch(() => {});
  scenes = await page.evaluate(() => [...document.querySelectorAll('.bgopt')].map(b => b.dataset.bg)); await page.close();
}

async function measure(page, within, fixedOnly) {   // one screen: text boxes, then a red-text shot and a no-text shot
  const boxes = await page.evaluate(({ SKIP, FIXED, within, fixedOnly }) => {
    const root = within ? document.querySelector(within) : document.body, out = [];
    for (const el of root.querySelectorAll('*')) {
      if (el.closest(SKIP) || el.closest('dialog:not([open])') || (!within && el.closest('dialog'))) continue;
      if (!within && !!el.closest(FIXED) !== !!fixedOnly) continue;
      if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
      if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
      const r = el.getBoundingClientRect(); const top = Math.max(r.top, 0), bottom = Math.min(r.bottom, innerHeight);
      if (r.width < 4 || bottom - top < 4) continue;
      out.push({ x: r.left, y: top, w: r.width, h: bottom - top, color: getComputedStyle(el).color, tag: (el.className && typeof el.className === 'string' ? el.className.split(' ')[0] : el.tagName.toLowerCase()) });
    }
    return out; }, { SKIP, FIXED, within, fixedOnly });
  const mask = await page.addStyleTag({ content: '* { color: rgb(255,0,0) !important; text-shadow: none !important; -webkit-text-stroke: 0 !important; }' });
  await page.waitForTimeout(60); const maskPng = (await page.screenshot()).toString('base64');
  await page.evaluate(el => el.remove(), mask);
  const clear = await page.addStyleTag({ content: '* { color: transparent !important; }' });   // the paper edge stays, the text goes
  await page.waitForTimeout(60); const bgPng = (await page.screenshot()).toString('base64');
  await page.evaluate(el => el.remove(), clear);
  return page.evaluate(async ({ maskPng, bgPng, boxes }) => {
    const load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.src = 'data:image/png;base64,' + src; });
    const [mi, bi] = await Promise.all([load(maskPng), load(bgPng)]);
    const data = img => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0); return g.getImageData(0, 0, c.width, c.height); };
    const M = data(mi), B = data(bi), W = M.width, H = M.height, scale = W / innerWidth;
    const lin = c => { c /= 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; };
    const lum = (r, g, b) => .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b);
    const out = [];
    for (const b of boxes) {
      const [tr, tg, tb] = b.color.match(/\d+/g).map(Number); const tl = lum(tr, tg, tb); const ls = [];
      for (let y = Math.max(0, Math.floor(b.y * scale)); y < Math.min(H, Math.ceil((b.y + b.h) * scale)); y++)
        for (let x = Math.max(0, Math.floor(b.x * scale)); x < Math.min(W, Math.ceil((b.x + b.w) * scale)); x++) {
          const i = (y * W + x) * 4; if (M.data[i] - M.data[i + 1] > 150 && M.data[i] - M.data[i + 2] > 150) ls.push(lum(B.data[i], B.data[i + 1], B.data[i + 2]));
        }
      if (ls.length < 20) continue; ls.sort((a, b) => a - b);
      const median = ls[ls.length >> 1], bg = tl > median ? ls[Math.floor(ls.length * .95)] : ls[Math.floor(ls.length / 20)];   // light text: its lightest ground
      out.push({ color: b.color, tag: b.tag, ratio: (Math.max(bg, tl) + .05) / (Math.min(bg, tl) + .05) });
    }
    return out; }, { maskPng, bgPng, boxes });
}

for (const scene of scenes) {
  if (scene) console.log(`== scene ${scene}`);
  for (const [w, h, touch] of RUNS) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && w < 900 });
    await page.goto(pathToFileURL(file).href + (scene ? '?bg=' + scene : ''), { waitUntil: 'networkidle', timeout: 20000 }).catch(() => {});
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; } *, *::before, *::after { animation: none !important; transition: none !important; }' });
    await page.evaluate(() => document.querySelectorAll('.rv').forEach(e => e.classList.add('in')));
    await page.waitForTimeout(400);
    const rows = [];
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    rows.push(...await measure(page, null, true));   // the menu and the dock, over the first screen
    const hide = await page.addStyleTag({ content: `${FIXED} { visibility: hidden !important; }` });
    for (let y = 0; ; y += Math.round(h * .85)) {   // then the page a screen at a time, down to the contact strip
      await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(120);
      rows.push(...await measure(page));
      if (y + h >= total) break;
    }
    await page.evaluate(el => el.remove(), hide);
    for (const id of ['acb', 'mdc', 'review']) {   // the three "Key ideas" panels
      await page.evaluate(id => document.getElementById('d-' + id).showModal(), id); await page.waitForTimeout(150);
      rows.push(...await measure(page, '#d-' + id));
      await page.evaluate(id => document.getElementById('d-' + id).close(), id);
    }
    const worst = new Map();
    for (const r of rows) if (!worst.has(r.color) || r.ratio < worst.get(r.color).ratio) worst.set(r.color, r);
    console.log(`${w}x${h}${touch ? ' touch' : ''}`);
    for (const [color, r] of [...worst].sort((a, b) => a[1].ratio - b[1].ratio).slice(0, 8)) { console.log(`  ${r.ratio.toFixed(2)}:1  ${color.padEnd(20)} (${r.tag})`); }
    for (const r of worst.values()) worstOverall = Math.min(worstOverall, r.ratio);
    await page.close();
  }
}
await browser.close();
console.log(worstOverall >= floor ? `PASS: every text colour is at least ${floor}:1 (worst ${worstOverall.toFixed(2)})` : `FAIL: worst ${worstOverall.toFixed(2)}:1 is under the ${floor}:1 floor`);
process.exit(worstOverall >= floor ? 0 : 1);
