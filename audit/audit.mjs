import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const puppeteer = require("puppeteer-core");

const BASE = "http://127.0.0.1:3010";
const OUT = "C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/shots";
fs.mkdirSync(OUT, { recursive: true });

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  process.env.LOCALAPPDATA + "/Google/Chrome/Application/chrome.exe",
].find((p) => p && fs.existsSync(p));

const routes = ["/", "/dental", "/skin", "/hair", "/pmu", "/our-clinic"];
const viewports = [
  { tag: "d", width: 1440, height: 900 },
  { tag: "m", width: 390, height: 844 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function auditPage(browser, route, vp) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);

  const consoleMsgs = [];
  const failed = [];
  page.on("console", (m) => {
    const t = m.type();
    if (t === "error" || t === "warning") consoleMsgs.push(`${t}: ${m.text().slice(0, 300)}`);
  });
  page.on("pageerror", (e) => consoleMsgs.push(`pageerror: ${String(e).slice(0, 300)}`));
  page.on("requestfailed", (r) => failed.push(`${r.url().slice(0, 160)} :: ${r.failure()?.errorText}`));
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push(`${r.status()} ${r.url().slice(0, 160)}`);
  });

  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("aesthedent:intro-seen", "1");
    } catch (e) {}
    window.__cls = 0;
    window.__lcp = 0;
    try {
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((l) => {
        const es = l.getEntries();
        window.__lcp = es[es.length - 1]?.startTime ?? 0;
      }).observe({ type: "largest-contentful-paint", buffered: true });
    } catch (e) {}
  });

  await page.goto(BASE + route, { waitUntil: "networkidle2", timeout: 90000 });
  await sleep(2500);

  // Trigger scroll-reveal animations by wheeling through the page.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const steps = Math.min(40, Math.ceil(h / 620));
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel({ deltaY: 620 });
    await sleep(90);
  }
  await sleep(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(1200);

  const data = await page.evaluate(() => {
    const meta = (n) => document.querySelector(`meta[name="${n}"]`)?.content ?? null;
    const og = (p) => document.querySelector(`meta[property="og:${p}"]`)?.content ?? null;
    const abs = (el) => {
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
    };
    const sel = (el) => {
      const cls = typeof el.className === "string" ? el.className.split(/\s+/).filter(Boolean).slice(0, 3).join(".") : "";
      return el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (cls ? "." + cls : "");
    };
    const vw = window.innerWidth;

    const overflow = [];
    document.querySelectorAll("body *").forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed") return;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      if (r.right > vw + 2 || r.left < -2) {
        // skip children of an already-reported overflow container
        overflow.push({ el: sel(el), rect: abs(el), text: (el.textContent || "").trim().slice(0, 60), pos: cs.position });
      }
    });

    const imgs = [...document.images].map((i) => ({
      src: (i.currentSrc || i.src || "").replace(location.origin, "").slice(0, 140),
      alt: i.alt,
      nat: i.naturalWidth + "x" + i.naturalHeight,
      box: abs(i),
      loading: i.loading,
      broken: i.complete && i.naturalWidth === 0,
      lazy: i.getAttribute("loading"),
    }));

    const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => ({
      lvl: +h.tagName[1],
      text: (h.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80),
    }));

    const links = [...document.querySelectorAll("a[href]")].map((a) => ({
      href: a.getAttribute("href").slice(0, 120),
      text: (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50),
      box: abs(a),
      target: a.getAttribute("target") || "",
      rel: a.getAttribute("rel") || "",
      missing: a.getAttribute("href").startsWith("#") && a.getAttribute("href").length > 1
        ? !document.querySelector(a.getAttribute("href"))
        : false,
    }));

    const resources = performance.getEntriesByType("resource").map((r) => ({
      name: r.name.replace(location.origin, "").slice(0, 120),
      type: r.initiatorType,
      kb: Math.round((r.transferSize || 0) / 1024),
      ms: Math.round(r.duration),
    }));
    const totalKb = resources.reduce((s, r) => s + r.kb, 0);

    const nav = performance.getEntriesByType("navigation")[0];
    const docKb = nav ? Math.round((nav.transferSize || 0) / 1024) : 0;

    const empty = [];
    document.querySelectorAll("section, .block, [class*='section']").forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.height < 40) return;
      const txt = (s.innerText || "").trim();
      const hasImg = !!s.querySelector("img, canvas, svg, video");
      if (!txt && !hasImg) empty.push({ el: sel(s), h: Math.round(r.height) });
    });

    return {
      title: document.title,
      desc: meta("description"),
      canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
      favicon: document.querySelector('link[rel="icon"], link[rel="shortcut icon"]')?.getAttribute("href") ?? null,
      ogTitle: og("title"),
      ogImage: og("image"),
      ogUrl: og("url"),
      twitter: document.querySelector('meta[name="twitter:card"]')?.content ?? null,
      h1Count: document.querySelectorAll("h1").length,
      viewportMeta: meta("viewport"),
      lang: document.documentElement.lang,
      docH: document.documentElement.scrollHeight,
      scrollW: document.documentElement.scrollWidth,
      vw,
      overflow: overflow.slice(0, 18),
      overflowCount: overflow.length,
      imgs,
      headings: headings.slice(0, 40),
      links,
      empty: empty.slice(0, 8),
      resources: resources.sort((a, b) => b.kb - a.kb).slice(0, 14),
      totalKb,
      docKb,
      cls: +window.__cls.toFixed(3),
      lcp: Math.round(window.__lcp),
      fonts: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family).filter((v, i, a) => a.indexOf(v) === i),
    };
  });

  const name = `${route === "/" ? "home" : route.slice(1)}-${vp.tag}.png`;
  await page.screenshot({ path: path.join(OUT, name), fullPage: true });
  data.consoleMsgs = [...new Set(consoleMsgs)].slice(0, 12);
  data.failed = [...new Set(failed)].slice(0, 12);
  data.screenshot = name;
  await page.close();
  return data;
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--hide-scrollbars", "--force-color-profile=srgb"],
});

const report = {};
for (const route of routes) {
  report[route] = {};
  for (const vp of viewports) {
    try {
      report[route][vp.tag] = await auditPage(browser, route, vp);
      const r = report[route][vp.tag];
      console.log(
        `OK ${route} ${vp.tag} :: ${r.docH}px tall, overflow=${r.overflowCount}, imgs=${r.imgs.length}(broken ${r.imgs.filter((i) => i.broken).length}), h1=${r.h1Count}, cls=${r.cls}, lcp=${r.lcp}ms, ${r.totalKb}KB, console=${r.consoleMsgs.length}`
      );
    } catch (e) {
      console.log(`FAIL ${route} ${vp.tag} :: ${e.message}`);
      report[route][vp.tag] = { error: e.message };
    }
  }
}

await browser.close();
fs.writeFileSync("C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/report.json", JSON.stringify(report, null, 1));
console.log("WROTE report.json");
