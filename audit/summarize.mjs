import fs from "node:fs";
const r = JSON.parse(fs.readFileSync("C:/Users/mahak/OneDrive/Desktop/CLINIC/audit/report.json", "utf8"));
const line = (s) => console.log(s);

for (const [route, vps] of Object.entries(r)) {
  line(`\n======== ${route} ========`);
  for (const [tag, d] of Object.entries(vps)) {
    if (d.error) { line(`  ${tag}: ERROR ${d.error}`); continue; }
    line(`-- ${tag} (${d.vw}w, doc ${d.docH}px, cls ${d.cls}, lcp ${d.lcp}ms, kb ${d.totalKb}) --`);
    line(`  title: ${d.title}`);
    line(`  desc:  ${d.desc}`);
    line(`  canonical: ${d.canonical} | og:url ${d.ogUrl} | og:img ${d.ogImage} | favicon ${d.favicon}`);
    line(`  console: ${JSON.stringify(d.consoleMsgs)}`);
    line(`  failed:  ${JSON.stringify(d.failed)}`);
    line(`  overflow ${d.overflowCount}:`);
    for (const o of d.overflow) line(`    ${o.el} [${o.rect.x},${o.rect.w}] "${o.text}"`);
    line(`  empty: ${JSON.stringify(d.empty)}`);
    const noalt = d.imgs.filter((i) => !i.alt);
    line(`  imgs ${d.imgs.length}, broken ${d.imgs.filter((i) => i.broken).length}, no-alt ${noalt.length} ${JSON.stringify(noalt.map((i) => i.src))}`);
    for (const i of d.imgs) line(`    ${i.box.w}x${i.box.h} nat ${i.nat} ${i.loading} ${i.src.slice(0, 70)} alt="${i.alt.slice(0, 60)}"`);
    line(`  headings: ${d.headings.map((h) => h.lvl + ":" + h.text.slice(0, 34)).join(" | ")}`);
    const bad = d.links.filter((l) => l.missing || l.href === "#" || l.href.startsWith("http") || l.href.startsWith("tel:") || l.href.startsWith("mailto:"));
    line(`  links ${d.links.length}, notable ${bad.length}:`);
    for (const l of bad) line(`    [${l.href}] "${l.text}" missingAnchor=${l.missing} target=${l.target}`);
    line(`  top resources: ${d.resources.map((x) => x.name.split("/").pop() + " " + x.kb + "kb").join(", ")}`);
    line(`  fonts: ${d.fonts.join(", ")}`);
  }
}
