/**
 * Precomputes the Signed Distance Field (SDF) for /images/logo/aesthedent-mark.png
 * into a lossless 16-bit RG-encoded PNG so BrandGlassReveal skips the ~1M pixel
 * runtime CPU distance-transform pass on first visit.
 *
 * Usage: node scripts/generate-brand-sdf.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const appDir = path.resolve(import.meta.dirname, "..");
const require = createRequire(path.join(appDir, "package.json"));
const puppeteer = require("puppeteer-core");

const SRC_PNG = path.join(appDir, "public/images/logo/aesthedent-mark.png");
const OUT_PNG = path.join(appDir, "public/images/logo/aesthedent-mark-sdf.png");
const SDF_SIZE = 256;
const BOX = 0.75;

const imgDataUri = "data:image/png;base64," + fs.readFileSync(SRC_PNG).toString("base64");

const browser = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: "new",
  args: ["--no-sandbox"],
});

try {
  const page = await browser.newPage();
  const dataUrl = await page.evaluate(
    async (uri, TEX, boxFrac) => {
      const img = await new Promise((resolve, reject) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.onerror = reject;
        i.src = uri;
      });

      const sw = img.naturalWidth;
      const sh = img.naturalHeight;
      const tmp = document.createElement("canvas");
      tmp.width = tmp.height = TEX;
      const tc = tmp.getContext("2d", { willReadFrequently: true });
      const s0 = Math.min(TEX / sw, TEX / sh);
      const dx0 = (TEX - sw * s0) / 2;
      const dy0 = (TEX - sh * s0) / 2;
      tc.drawImage(img, dx0, dy0, sw * s0, sh * s0);
      const d = tc.getImageData(0, 0, TEX, TEX).data;

      let opaque = true;
      for (let i = 3; i < d.length; i += 4 * 97) {
        if (d[i] < 250) {
          opaque = false;
          break;
        }
      }
      const key = [d[0], d[1], d[2]];
      const keyAlpha = (r, g, b) =>
        Math.min(1, Math.max(0, (Math.hypot(r - key[0], g - key[1], b - key[2]) / 441 - 0.08) / 0.2));

      let x0 = TEX;
      let y0 = TEX;
      let x1 = -1;
      let y1 = -1;
      for (let y = 0; y < TEX; y++) {
        for (let x = 0; x < TEX; x++) {
          const i = (y * TEX + x) * 4;
          const a = opaque ? keyAlpha(d[i], d[i + 1], d[i + 2]) * 255 : d[i + 3];
          if (a > 8) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
        }
      }

      const bw = x1 - x0 + 1;
      const bh = y1 - y0 + 1;
      const s = (TEX * boxFrac) / Math.max(bw, bh);

      const out = document.createElement("canvas");
      out.width = out.height = TEX;
      const oc = out.getContext("2d", { willReadFrequently: true });
      oc.imageSmoothingQuality = "high";
      oc.drawImage(
        img,
        TEX / 2 - (x0 + bw / 2 - dx0) * s,
        TEX / 2 - (y0 + bh / 2 - dy0) * s,
        sw * s0 * s,
        sh * s0 * s,
      );

      const n = TEX * TEX;
      const alpha = oc.getImageData(0, 0, TEX, TEX).data;
      const INF = 1e20;
      const outer = new Float64Array(n);
      const inner = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        const a = alpha[i * 4 + 3] / 255;
        if (a >= 1) {
          outer[i] = 0;
          inner[i] = INF;
        } else if (a <= 0) {
          outer[i] = INF;
          inner[i] = 0;
        } else {
          const dd = 0.5 - a;
          outer[i] = dd > 0 ? dd * dd : 0;
          inner[i] = dd < 0 ? dd * dd : 0;
        }
      }

      const f = new Float64Array(TEX);
      const z = new Float64Array(TEX + 1);
      const v = new Uint16Array(TEX);
      const edt1d = (grid, offset, stride) => {
        v[0] = 0;
        z[0] = -INF;
        z[1] = INF;
        f[0] = grid[offset];
        for (let q = 1, k = 0, ss = 0; q < TEX; q++) {
          f[q] = grid[offset + q * stride];
          const q2 = q * q;
          do {
            const r = v[k];
            ss = (f[q] - f[r] + q2 - r * r) / (q - r) / 2;
          } while (ss <= z[k] && --k > -1);
          k++;
          v[k] = q;
          z[k] = ss;
          z[k + 1] = INF;
        }
        for (let q = 0, k = 0; q < TEX; q++) {
          while (z[k + 1] < q) k++;
          const r = v[k];
          const qr = q - r;
          grid[offset + q * stride] = f[r] + qr * qr;
        }
      };
      for (let x = 0; x < TEX; x++) edt1d(outer, x, TEX);
      for (let y = 0; y < TEX; y++) edt1d(outer, y * TEX, 1);
      for (let x = 0; x < TEX; x++) edt1d(inner, x, TEX);
      for (let y = 0; y < TEX; y++) edt1d(inner, y * TEX, 1);

      // Encode signed distance in range [-0.5, +0.5] losslessly across R (high) and G (low) with A=255
      const sdfPng = document.createElement("canvas");
      sdfPng.width = sdfPng.height = TEX;
      const sc = sdfPng.getContext("2d");
      const im = sc.createImageData(TEX, TEX);
      const p = im.data;
      for (let i = 0; i < n; i++) {
        const val = (Math.sqrt(outer[i]) - Math.sqrt(inner[i])) / TEX;
        const clamped = Math.max(-0.5, Math.min(0.5, val));
        const q16 = Math.round((clamped + 0.5) * 65535);
        p[i * 4] = (q16 >> 8) & 0xff;
        p[i * 4 + 1] = q16 & 0xff;
        p[i * 4 + 2] = 0;
        p[i * 4 + 3] = 255;
      }
      sc.putImageData(im, 0, 0);
      return sdfPng.toDataURL("image/png");
    },
    imgDataUri,
    SDF_SIZE,
    BOX,
  );

  const b64 = dataUrl.replace(/^data:image\/png;base64,/, "");
  const outBuf = Buffer.from(b64, "base64");
  fs.writeFileSync(OUT_PNG, outBuf);
  console.log(`Generated ${OUT_PNG} (${(outBuf.length / 1024).toFixed(1)} KB)`);
} finally {
  await browser.close();
}
