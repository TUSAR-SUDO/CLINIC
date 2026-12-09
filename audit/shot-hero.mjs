import { createRequire } from "node:module";

const require = createRequire(
  "C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json",
);
const puppeteer = require("puppeteer-core");

const base = process.argv[2] || "http://127.0.0.1:3027";
const out = process.argv[3] || "hero-1440.png";
const W = Number(process.argv[4] || 1440);
const H = Number(process.argv[5] || 900);

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.goto(base + "/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 3000));
await page.screenshot({ path: out, type: "png" });
console.log("saved", out);
await browser.close();
