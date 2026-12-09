import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const sharp = require("sharp");

// Flat, label-free locator card in the clinic palette, drawn as vector so the
// 140x70 CSS box stays crisp on 2x/3x screens instead of stretching a 132x61
// bitmap.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="280" viewBox="0 0 140 70">
  <defs>
    <clipPath id="card"><rect width="140" height="70" rx="9"/></clipPath>
  </defs>
  <g clip-path="url(#card)">
    <rect width="140" height="70" fill="#ece0da"/>
    <g stroke="#fdf5f2" stroke-width="2.3" stroke-linecap="round" transform="rotate(-26 70 35)">
      <line x1="-50" y1="4" x2="190" y2="4"/>
      <line x1="-50" y1="24" x2="190" y2="24"/>
      <line x1="-50" y1="44" x2="190" y2="44"/>
      <line x1="-50" y1="64" x2="190" y2="64"/>
      <line x1="12" y1="-40" x2="12" y2="110"/>
      <line x1="42" y1="-40" x2="42" y2="110"/>
      <line x1="72" y1="-40" x2="72" y2="110"/>
      <line x1="102" y1="-40" x2="102" y2="110"/>
      <line x1="132" y1="-40" x2="132" y2="110"/>
    </g>
    <g transform="translate(87 33)">
      <path d="M0 12C0 12 7 3.5 7 -2A7 7 0 1 0 -7 -2C-7 3.5 0 12 0 12Z" fill="#2b0f1f"/>
      <circle cy="-2" r="2.5" fill="#f3eae4"/>
    </g>
  </g>
</svg>`;

for (const dest of [
  "C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/public/images/dental/map-card.png",
  "C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/public/images/skin/map-card.png",
]) {
  const info = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(dest);
  console.log(dest.replace(/.*public/, "public"), `${info.width}x${info.height}`, `${(info.size / 1024).toFixed(1)} KB`);
}
