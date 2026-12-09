import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const flags of [[], ["--enable-unsafe-swiftshader"]]) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox", "--hide-scrollbars", ...flags] });
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push("PAGEERROR " + String(e.stack || e).slice(0, 400)));
  page.on("console", (m) => { if (m.type() === "error" && !m.text().includes("WebSocket")) errs.push("console " + m.text().slice(0, 300)); });
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://127.0.0.1:3010/", { waitUntil: "networkidle2" });
  await sleep(5000);
  const d = await page.evaluate(() => {
    const el = document.querySelector(".site-loader");
    const fiber = el ? Object.keys(el).filter((k) => k.startsWith("__react")) : [];
    let gl = "n/a";
    try { gl = !!document.createElement("canvas").getContext("webgl2") ? "webgl2" : "no-webgl2"; } catch (e) { gl = "throw"; }
    return { fiber, gl, loader: getComputedStyle(el).opacity, intro: document.documentElement.dataset.intro ?? null, root: document.querySelector(".site-content-root")?.className, bodyText: document.body.innerText.slice(0, 60) };
  });
  console.log(JSON.stringify({ flags, d, errs: errs.slice(0, 6) }, null, 1));
  await browser.close();
}
