import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const sharp = require("sharp");
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const OUT = "C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/probe/";

const probes = [
  { name: "dental-treatments", url: "/dental", w: 1440, h: 900, y: 620 },
  { name: "home-hero", url: "/", w: 1440, h: 900, y: 0 },
  { name: "home-care-mobile", url: "/", w: 390, h: 844, y: 1250 },
  { name: "dental-treatments-mobile", url: "/dental", w: 390, h: 844, y: 260 },
];

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox", "--hide-scrollbars"] });
for (const p of probes) {
  const page = await browser.newPage();
  await page.setViewport({ width: p.w, height: p.h, deviceScaleFactor: 1 });
  await page.evaluateOnNewDocument(() => { try { sessionStorage.setItem("aesthedent:intro-seen", "1"); } catch (e) {} });
  await page.goto("http://127.0.0.1:3020" + p.url, { waitUntil: "networkidle2" });
  await sleep(2500);
  await page.evaluate((y) => window.scrollTo(0, y), p.y);
  await sleep(2500);
  const raw = await page.screenshot();
  const jpg = await sharp(raw).jpeg({ quality: 84 }).toBuffer();
  const fs = await import("node:fs");
  fs.writeFileSync(OUT + p.name + ".jpg", jpg);
  const pos = await page.evaluate(() => Math.round(window.scrollY));
  console.log(p.name, "scrollY=", pos, "size=", Math.round(jpg.length / 1024) + "KB");
  await page.close();
}
await browser.close();
