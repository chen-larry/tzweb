import { chromium } from 'playwright';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await ctx.newPage();
await page.goto('http://localhost:4321', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);

const result = await page.evaluate(() => {
  const link = document.querySelector('header nav a');
  if (!link) return { error: 'nav link not found' };
  const cs = getComputedStyle(link);
  return {
    text: link.textContent.trim(),
    fontFamily: cs.fontFamily,
    fontWeight: cs.fontWeight,
    fontSize: cs.fontSize,
    lineHeight: cs.lineHeight,
    webkitFontSmoothing: cs.webkitFontSmoothing,
  };
});

const loaded = await page.evaluate(async () => {
  await document.fonts.ready;
  return [...document.fonts.values()].map(f => ({ family: f.family, weight: f.weight, status: f.status }));
});

console.log('--- Computed style on nav link ---');
console.log(JSON.stringify(result, null, 2));
console.log('\n--- Fonts loaded by browser ---');
console.log(JSON.stringify(loaded, null, 2));
await browser.close();
