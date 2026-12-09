import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const OUT = "C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/shots/";
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox", "--hide-scrollbars"] });

async function run(label, skipIntro) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  if (skipIntro) await page.evaluateOnNewDocument(() => { try { sessionStorage.setItem("aesthedent:intro-seen", "1"); } catch (e) {} });
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text().slice(0, 120)); });
  page.on("pageerror", (e) => errs.push("PAGEERROR " + String(e).slice(0, 200)));
  await page.goto("http://127.0.0.1:3010/", { waitUntil: "networkidle2" });
  await sleep(3000);
  const st = () => page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const vis = (el) => (el ? getComputedStyle(el).opacity + "/" + getComputedStyle(el).display : "none");
    return {
      intro: document.documentElement.dataset.intro ?? null,
      loaderOpacity: vis(q(".site-loader")),
      heroNav: vis(q(".hero__nav")),
      panel: vis(q(".panel--dental")),
      contentRoot: vis(q(".site-content-root")),
    };
  });
  console.log(label, "before-click", JSON.stringify(await st()));
  await page.mouse.click(720, 700);
  await sleep(2500);
  console.log(label, "after-click ", JSON.stringify(await st()));
  await page.screenshot({ path: OUT + label + "-clicked.png" });
  console.log(label, "console:", JSON.stringify(errs.slice(0, 5)));
  await page.close();
}

await run("c-fresh", false);
await run("c-skip", true);
await browser.close();
