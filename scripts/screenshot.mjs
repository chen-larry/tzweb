// scripts/screenshot.mjs — invoked by the browser-verify skill
// Copy this file to <project>/scripts/screenshot.mjs once per project.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [, , url, slug = 'default'] = process.argv;
if (!url) {
  console.error('Usage: node scripts/screenshot.mjs <url> [slug]');
  process.exit(1);
}

const breakpoints = [
  { name: '375', width: 375, height: 812 },
  { name: '768', width: 768, height: 1024 },
  { name: '1280', width: 1280, height: 800 },
  { name: '1920', width: 1920, height: 1080 },
];

const outDir = join(process.cwd(), '.screenshots', slug);
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
try {
  for (const bp of breakpoints) {
    const ctx = await browser.newContext({
      viewport: { width: bp.width, height: bp.height },
      deviceScaleFactor: 2,
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    // Force-reveal all scroll-triggered elements (real users see them on scroll;
    // for fullPage screenshots we need them visible up front).
    await page.evaluate(() => {
      document
        .querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale')
        .forEach((el) => el.classList.add('is-revealed'));
    });
    await page.waitForTimeout(1200);
    const file = join(outDir, `${bp.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
    await ctx.close();
  }
} finally {
  await browser.close();
}
