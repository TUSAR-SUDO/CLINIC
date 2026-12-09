import { createRequire } from "node:module";

const require = createRequire(
  "C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json",
);
const puppeteer = require("puppeteer-core");

const base = process.argv[2] || "http://127.0.0.1:3026";
const W = Number(process.argv[3] || 1440);
const H = Number(process.argv[4] || 900);

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
await page.goto(base + "/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2500));

const data = await page.evaluate(() => {
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: Math.round(r.x),
      y: Math.round(r.y),
      w: Math.round(r.width),
      h: Math.round(r.height),
      bottom: Math.round(r.bottom),
      right: Math.round(r.right),
    };
  };
  const one = (sel) => rect(document.querySelector(sel));
  const all = (sel) => [...document.querySelectorAll(sel)].map((el) => ({
    text: (el.textContent || "").trim().slice(0, 32),
    ...rect(el),
  }));

  return {
    viewport: { w: innerWidth, h: innerHeight },
    docScrollHeight: document.documentElement.scrollHeight,
    hero: one(".hero"),
    headline: one(".hero__headline"),
    kicker: one(".hero__kicker"),
    title: one(".hero__title"),
    subtitle: one(".hero__subtitle"),
    footer: one(".hero__footer"),
    doctors: one(".doctors-card"),
    infoPill: one(".info-pill"),
    stage: one(".hero__stage"),
    panels: all(".panel"),
    activePanel: document.querySelector(".panel.is-active")?.className ?? null,
    panelContent: all(".panel .panel__content"),
    panelTitles: all(".panel .panel__title"),
    panelDescriptors: all(".panel .panel__descriptor"),
    panelLists: all(".panel .panel__list"),
    bookButtons: all(".panel .panel__actions button, .panel .panel__actions .metal-btn"),
    circleArrows: all(".panel .panel__circle-arrow"),
    headlineStyles: (() => {
      const el = document.querySelector(".hero__headline");
      const cs = getComputedStyle(el);
      return {
        left: cs.left,
        right: cs.right,
        bottom: cs.bottom,
        zIndex: cs.zIndex,
        position: cs.position,
      };
    })(),
    titleStyles: (() => {
      const el = document.querySelector(".hero__title");
      if (!el) return null;
      const cs = getComputedStyle(el);
      return { fontSize: cs.fontSize, lineHeight: cs.lineHeight, whiteSpace: cs.whiteSpace };
    })(),
  };
});

const brief = process.env.BRIEF === "1";
const show = (label, r) =>
  console.log(
    `${label.padEnd(14)} ${r ? `x=${r.x} y=${r.y} w=${r.w} h=${r.h} right=${r.right} bottom=${r.bottom}` : "—"}`,
  );

if (brief) {
  console.log(`\nviewport ${data.viewport.w}x${data.viewport.h}  scrollH=${data.docScrollHeight}`);
  show("hero", data.hero);
  show("stage", data.stage);
  show("headline", data.headline);
  show("kicker", data.kicker);
  show("title", data.title);
  show("subtitle", data.subtitle);
  show("footer", data.footer);
  show("doctors", data.doctors);
  show("infoPill", data.infoPill);
  console.log(`title font-size ${data.titleStyles?.fontSize}`);
  console.log("panels:");
  for (const p of data.panels) show("  panel", p);
  console.log("book buttons:");
  for (const b of data.bookButtons) show("  button", b);
  const tightest = data.panels
    .map((p, i) => ({ i: i + 1, slack: p.bottom - (data.bookButtons[0]?.bottom ?? 0) }))
    .sort((a, b) => b.slack - a.slack);
  if (data.bookButtons.length) {
    const btn = data.bookButtons[0];
    const host = data.panels.find((p) => btn.x >= p.x && btn.right <= p.right && btn.y >= p.y);
    console.log(
      `button inside its panel: ${host ? btn.bottom <= host.bottom : "unknown"} (button bottom ${btn.bottom}, panel bottom ${host?.bottom})`,
    );
  }
  console.log(`footer fits viewport: ${data.footer.bottom <= data.viewport.h}`);
  void tightest;
} else {
  console.log(JSON.stringify(data, null, 2));
}

const overlaps = [];
const h = data.headline;
if (h) {
  for (const key of ["panelTitles", "panelDescriptors", "panelLists", "bookButtons", "circleArrows", "panelContent"]) {
    for (const r of data[key]) {
      if (!r) continue;
      const hit = !(h.right <= r.x || r.right <= h.x || h.bottom <= r.y || r.bottom <= h.y);
      if (hit) overlaps.push({ headline: key, text: r.text, rect: r });
    }
  }
  for (const [k, r] of [["doctors", data.doctors], ["infoPill", data.infoPill]]) {
    if (!r) continue;
    const hit = !(h.right <= r.x || r.right <= h.x || h.bottom <= r.y || r.bottom <= h.y);
    if (hit) overlaps.push({ headline: k, rect: r });
  }
}
console.log(
  overlaps.length === 0
    ? "\nOVERLAPS: none"
    : `\nOVERLAPS: ${JSON.stringify(overlaps, null, 2)}`,
);

await browser.close();
