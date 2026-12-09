const BASE = process.argv[2] || "http://127.0.0.1:3021";
const routes = ["/", "/dental", "/skin", "/hair", "/pmu", "/our-clinic"];

const pick = (html, re) => html.match(re)?.[1]?.trim() ?? null;

for (const route of routes) {
  const html = await (await fetch(BASE + route)).text();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => m[1]);
  const types = [];
  let bad = null;
  for (const raw of blocks) {
    try {
      const json = JSON.parse(raw);
      for (const node of json["@graph"] ?? [json]) types.push([].concat(node["@type"]).join("+"));
      if (raw.includes("undefined")) bad = "contains undefined";
    } catch (e) {
      bad = "INVALID JSON: " + e.message.slice(0, 60);
    }
  }
  console.log(`\n${route}`);
  console.log("  title   :", pick(html, /<title>(.*?)<\/title>/), `(${pick(html, /<title>(.*?)<\/title>/)?.length})`);
  console.log("  desc    :", (pick(html, /<meta name="description" content="(.*?)"/) ?? "").slice(0, 170), `(${pick(html, /<meta name="description" content="(.*?)"/)?.length})`);
  console.log("  canon   :", pick(html, /<link rel="canonical" href="(.*?)"/));
  console.log("  og:url  :", pick(html, /<meta property="og:url" content="(.*?)"/), "| og:img:", pick(html, /<meta property="og:image" content="(.*?)"/));
  console.log("  robots  :", pick(html, /<meta name="robots" content="(.*?)"/));
  console.log("  ld      :", types.join(" , "), bad ? "!! " + bad : "");
}

const sitemap = await (await fetch(BASE + "/sitemap.xml")).text();
const robots = await (await fetch(BASE + "/robots.txt")).text();
console.log("\nlocs:", [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).join(" "));
console.log("lastmod:", [...sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1])[0]);
console.log("robots:\n" + robots.trim());
