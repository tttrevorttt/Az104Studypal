import { chromium } from 'playwright';
const url = process.env.APP_URL || 'http://127.0.0.1:8080/?start=1&diff=realistic&mode=comprehensive&qpt=5&res=0';
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on('console', msg => { if (msg.type() === 'error') errors.push({ type: 'console', text: msg.text() }); });
page.on('pageerror', err => errors.push({ type: 'pageerror', text: String(err) }));
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
// Wait for either Home or Exam to be visible
try {
  await page.waitForSelector('text=Start exam', { timeout: 15000 });
} catch {
  // If auto-start worked, we should see Check buttons
}
await page.waitForSelector('button:has-text("Check")', { timeout: 30000 });
const content = await page.content();
const hasQuestion = /Question\s+\d+/.test(content);
await page.screenshot({ path: 'headless-snap.png', fullPage: true });
await browser.close();
console.log(JSON.stringify({ ok: true, hasQuestion, errors, url }));
