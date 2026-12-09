import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");
const sharp = require("sharp");

const BASE = "http://localhost:3020";
const OUT = "C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/shots2";
fs.mkdirSync(OUT, { recursive: true });
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const routes = ["/", "/dental", "/skin", "/hair", "/pmu", "/our-clinic"];
const viewports = [
  { tag: "d", width: 1440, height: 900 },
  { tag: "m", width: 390, height: 844 },
];

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ["--no-sandbox", "--hide-scrollbars", "--force-color-profile=srgb"] });
const report = {};

for (const route of routes) {
  report[route] = {};
  for (const vp of viewports) {
    const page = await browser.newPage();
    const errs = [];
    const noise = /WebSocket|hmr|DevTools|Download the React/;
    page.on("console", (m) => { if ((m.type() === "error" || m.type() === "warning") && !noise.test(m.text())) errs.push(m.type() + ": " + m.text().slice(0, 200)); });
    page.on("pageerror", (e) => errs.push("pageerror: " + String(e).slice(0, 200)));
    const bad = [];
    page.on("response", (r) => { if (r.status() >= 400) bad.push(r.status() + " " + r.url().slice(0, 100)); });

    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
    await page.evaluateOnNewDocument(() => { try { sessionStorage.setItem("aesthedent:intro-seen", "1"); } catch (e) {} });
    await page.goto(BASE + route, { waitUntil: "networkidle2", timeout: 60000 });
    await sleep(3000);

    const info = await page.evaluate(() => {
      const st = (s) => { const e = document.querySelector(s); return e ? getComputedStyle(e).opacity : null; };
      return {
        docH: document.documentElement.scrollHeight,
        intro: document.documentElement.dataset.intro ?? null,
        loaderOpacity: st(".site-loader"),
        heroNavOpacity: st(".hero__nav"),
      };
    });

    const { width: vw, height: vh } = vp;
    const docH = info.docH;
    const bands = [];
    for (let s = 0; s < docH; s += vh) {
      const end = Math.min(s + vh, docH);
      const y = Math.min(s, Math.max(0, docH - vh));
      await page.evaluate((yy, hideFixed) => {
        window.scrollTo(0, yy);
        document.querySelectorAll("body *").forEach((el) => {
          const cs = getComputedStyle(el);
          if (cs.position === "fixed") el.style.visibility = hideFixed ? "hidden" : "";
        });
      }, y, s > 0);
      await sleep(700);
      const raw = await page.screenshot();
      const top = s - y;
      const h = Math.min(end - s, vh - top);
      const buf = await sharp(raw).extract({ left: 0, top, width: vw, height: h }).toBuffer();
      bands.push({ buf, h });
    }
    await page.evaluate(() => { document.querySelectorAll("body *").forEach((el) => { if (el.style.visibility === "hidden") el.style.visibility = ""; }); });

    const total = bands.reduce((a, b) => a + b.h, 0);
    const img = await sharp({ create: { width: vw, height: total, channels: 3, background: "#ffffff" } })
      .composite(bands.map((b, i) => ({ input: b.buf, top: bands.slice(0, i).reduce((a, c) => a + c.h, 0), left: 0 })))
      .png({ compressionLevel: 9 })
      .toBuffer();
    const name = `${route === "/" ? "home" : route.slice(1)}-${vp.tag}.png`;
    fs.writeFileSync(OUT + "/" + name, img);

    // DOM checks at top
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(400);
    const dom = await page.evaluate(() => {
      const vw = window.innerWidth;
      const clipped = (el) => {
        let p = el.parentElement;
        while (p) {
          const cs = getComputedStyle(p);
          if (/hidden|clip/.test(cs.overflowX) || /hidden|clip/.test(cs.overflow)) return true;
          p = p.parentElement;
        }
        return false;
      };
      const over = [];
      document.querySelectorAll("body *").forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed") return;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) return;
        if ((r.right > vw + 2 || r.left < -2) && !clipped(el)) {
          over.push({ el: el.tagName.toLowerCase() + "." + (typeof el.className === "string" ? el.className.split(" ").slice(0, 2).join(".") : ""), x: Math.round(r.x), w: Math.round(r.width), text: (el.innerText || "").trim().slice(0, 40) });
        }
      });
      const noAlt = [...document.images].filter((i) => !i.alt && i.getAttribute("aria-hidden") !== "true" && i.role !== "presentation" && !i.closest("[aria-hidden=true]")).map((i) => (i.currentSrc || i.src).replace(location.origin, "").slice(0, 80));
      const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => +h.tagName[1]);
      let jump = null;
      for (let i = 1; i < headings.length; i++) if (headings[i] - headings[i - 1] > 1) { jump = `${headings[i - 1]}->${headings[i]}`; break; }
      const links = [...document.querySelectorAll("a[href]")];
      return {
        over: over.slice(0, 12), overCount: over.length,
        noAlt,
        h1s: headings.filter((h) => h === 1).length,
        headingJump: jump,
        links: links.length,
        blankLinks: links.filter((a) => !(a.textContent || "").trim() && !a.getAttribute("aria-label") && !a.querySelector("[aria-label]")).length,
        newTabNoRel: links.filter((a) => a.target === "_blank" && !/noopener/.test(a.rel)).length,
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.content ?? null,
        canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
        ogImage: document.querySelector('meta[property="og:image"]')?.content ?? null,
        lang: document.documentElement.lang,
        scrollW: document.documentElement.scrollWidth,
      };
    });

    // focus visibility probe
    const focus = [];
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("Tab");
      await sleep(150);
      focus.push(await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return "body";
        const cs = getComputedStyle(el);
        return `${el.tagName.toLowerCase()}"${(el.textContent || "").trim().slice(0, 22)}" outline=${cs.outlineStyle}/${cs.outlineWidth}/${cs.outlineColor} shadow=${cs.boxShadow.slice(0, 30)}`;
      }));
    }

    // resource weights
    const perf = await page.evaluate(() => {
      const res = performance.getEntriesByType("resource") || [];
      const byType = {};
      res.forEach((r) => { byType[r.initiatorType] = (byType[r.initiatorType] || 0) + (r.transferSize || 0); });
      const nav = performance.getEntriesByType("navigation")[0] || {};
      return {
        kb: Math.round((res.reduce((s, r) => s + (r.transferSize || 0), 0) + (nav.transferSize || 0)) / 1024),
        byType: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)])),
        docKb: Math.round((nav.transferSize || 0) / 1024),
        domNodes: document.querySelectorAll("*").length,
        biggest: res.map((r) => ({ n: r.name.split("/").pop().slice(0, 42), kb: Math.round((r.transferSize || 0) / 1024) })).sort((a, b) => b.kb - a.kb).slice(0, 5),
      };
    });

    report[route][vp.tag] = { ...info, shot: name, shotH: total, errs: [...new Set(errs)].slice(0, 8), bad: [...new Set(bad)].slice(0, 8), ...dom, focus, perf };
    console.log(`${route} ${vp.tag} :: ${total}px ${perf.kb}KB nodes=${perf.domNodes} over=${dom.overCount} h1=${dom.h1s} jump=${dom.headingJump} errs=${errs.length} bad=${bad.length} loader=${info.loaderOpacity}`);
    await page.close();
  }
}

await browser.close();
fs.writeFileSync("C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/report2.json", JSON.stringify(report, null, 1));
console.log("done");
