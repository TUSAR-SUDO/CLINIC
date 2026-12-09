import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const b = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await p.goto(process.argv[2], { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1200));
console.log(await p.evaluate(() => {
  const img = document.querySelector(".cta-pill__map-img");
  if (!img) return "no img";
  const cs = getComputedStyle(img);
  const r = img.getBoundingClientRect();
  return {
    currentSrc: img.currentSrc,
    naturalWidth: img.naturalWidth,
    naturalHeight: img.naturalHeight,
    box: [Math.round(r.width), Math.round(r.height)],
    dpr: devicePixelRatio,
    objectFit: cs.objectFit,
    filter: cs.filter,
    transform: cs.transform,
    borderRadius: cs.borderRadius,
  };
}));
await b.close();
