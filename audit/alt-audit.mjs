const url = process.argv[2];
const html = await (await fetch(url)).text();
const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
console.log(`\n### ${url}`);
const heads = [...html.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/g)];
for (const m of heads) console.log(`  ${m[1]}: ${strip(m[2])}`);
console.log("  --- images ---");
for (const m of html.matchAll(/<img\b[^>]*>/g)) {
  const tag = m[0];
  const src = (tag.match(/src="([^"]*)"/) || [])[1] || "?";
  const alt = tag.match(/alt="([^"]*)"/);
  const shown = decodeURIComponent(src).replace(/^.*url=/, "").replace(/&w=.*$/, "");
  console.log(`  src=${shown} | alt=${alt ? JSON.stringify(alt[1]) : "MISSING"}`);
}
