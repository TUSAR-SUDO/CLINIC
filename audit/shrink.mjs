import { createRequire } from "node:module";
const require = createRequire("C:/Users/mahak/OneDrive/Desktop/CLINIC/aesthedent/package.json");
const sharp = require("sharp");
await sharp(process.argv[2]).resize({ width: 1000 }).png({ quality: 80 }).toFile(process.argv[3]);
console.log("ok");
