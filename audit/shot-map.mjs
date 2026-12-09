import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const b = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto(process.argv[2], { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1500));
const el = await p.$("#contact-info");
await el.scrollIntoView();
await new Promise((r) => setTimeout(r, 1500));
await el.screenshot({ path: process.argv[3] });
console.log("saved", process.argv[3]);
await b.close();
