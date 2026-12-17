// usage: node sheet.mjs out.jpg cell file1 file2 ...  (grid of 4 per row, each fit into cell x cell)
import { createRequire } from "module";
const require = createRequire(process.cwd() + "/package.json");
const sharp = require("sharp");
const [out, cellS, ...files] = process.argv.slice(2);
const cell = +cellS, cols = 4, rows = Math.ceil(files.length / cols);
const comps = await Promise.all(files.map(async (f, i) => ({
  input: await sharp(f).resize(cell, cell, { fit: "contain", background: "#fff" }).toBuffer(),
  left: (i % cols) * (cell + 8), top: Math.floor(i / cols) * (cell + 8),
})));
await sharp({ create: { width: cols * (cell + 8), height: rows * (cell + 8), channels: 3, background: "#fff" } })
  .composite(comps).jpeg({ quality: 80 }).toFile(out);
