import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const OUT = "C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/shots/";

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox", "--hide-scrollbars"] });

async function run(label, skipIntro, extra) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  if (skipIntro) {
    await page.evaluateOnNewDocument(() => { try { sessionStorage.setItem("aesthedent:intro-seen", "1"); } catch (e) {} });
  }
  await page.goto("http://127.0.0.1:3010/", { waitUntil: "networkidle2" });
  await sleep(4500);
  const read = () => page.evaluate(() => {
    const rev = [...document.querySelectorAll(".js-reveal")].slice(0, 6).map((e) => (e.className || "").toString().slice(0, 30) + "=" + getComputedStyle(e).opacity);
    const h1 = document.querySelector("h1");
    return {
      intro: document.documentElement.dataset.intro ?? null,
      loader: !!document.querySelector(".site-loader"),
      heroOpacity: getComputedStyle(document.querySelector(".hero")).opacity,
      h1: h1 ? h1.getBoundingClientRect().width + "x" + h1.getBoundingClientRect().height : "none",
      rev,
    };
  });
  const before = await read();
  await page.screenshot({ path: OUT + label + "-before.png" });
  if (extra) {
    await page.mouse.move(700, 400);
    await sleep(1200);
  }
  const after = await read();
  await page.screenshot({ path: OUT + label + "-after.png" });
  console.log(label, JSON.stringify({ before, after }));
  await page.close();
}

await run("t-skip", true, true);
await run("t-fresh", false, false);
await browser.close();
