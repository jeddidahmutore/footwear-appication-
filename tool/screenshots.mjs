// Takes a phone sized screenshot of every page of the web build.
// Usage: node tool/screenshots.mjs http://localhost:8080 docs/screenshots
import { chromium } from "playwright";

const [base, out] = process.argv.slice(2);
const pages = [["01_login", "/"]];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 });
for (const [name, route] of pages) {
  const page = await context.newPage();
  await page.goto(`${base}/#${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log("saved", name);
  await page.close();
}
await browser.close();
