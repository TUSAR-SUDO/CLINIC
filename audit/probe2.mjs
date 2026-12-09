import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const b = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--no-sandbox"] });
for (const dpr of [1, 2]) {
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: dpr });
  await p.goto(process.argv[2], { waitUntil: "networkidle0" });
  await p.evaluate(() => document.querySelector("#contact-info")?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 1500));
  console.log("dpr", dpr, await p.evaluate(() => {
    const img = document.querySelector(".cta-pill__map-img");
    const r = img.getBoundingClientRect();
    return { complete: img.complete, natural: [img.naturalWidth, img.naturalHeight], box: [Math.round(r.width), Math.round(r.height)], src: decodeURIComponent(img.currentSrc).replace(/^.*url=/, "").slice(0, 80) };
  }));
  await p.close();
}
await b.close();
