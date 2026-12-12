#!/usr/bin/env node
/*
 * Capture a cover image for every learning page: a still of the page's own
 * interactive 3D model (the .v3 viewer), with labels and controls hidden.
 *
 *   python3 -m http.server 8765          # from the repo root, in another shell
 *   node scripts/build_covers.js [baseURL] [outDir]
 *   python3 scripts/covers_webp.py [outDir]   # PNG -> konten/cover/<CODE>.webp
 *   python3 scripts/build_konten.py .         # adds "cover" to konten.json
 *
 * Only pages without a cover are captured; pass --all to redo every page.
 * Needs Playwright with Chromium (WebGL via SwiftShader works headless).
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const args = process.argv.slice(2).filter(a => a !== "--all");
const all = process.argv.includes("--all");
const base = (args[0] || "http://localhost:8765").replace(/\/$/, "");
const out = args[1] || "/tmp/covers-png";
const root = path.join(__dirname, "..");
const coverDir = path.join(root, "konten", "cover");

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const codes = fs.readdirSync(path.join(root, "konten"))
    .filter(f => /^[A-Z0-9]+-\d{4}\.html$/.test(f))
    .map(f => f.slice(0, -5))
    .filter(c => all || !fs.existsSync(path.join(coverDir, c + ".webp")));
  if (!codes.length) { console.log("All pages already have a cover."); return; }
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  let fail = 0;
  for (const code of codes) {
    await page.goto(`${base}/konten/${code}.html?lang=id`, { waitUntil: "load" });
    await page.addStyleTag({ content: ".v3>:not(canvas){visibility:hidden!important}.v3{border-radius:0!important;box-shadow:none!important}" });
    await page.waitForTimeout(3500);
    const v = await page.$(".v3");
    if (!v) { console.log(code, "no 3D viewer, skipped"); fail++; continue; }
    await v.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await v.screenshot({ path: path.join(out, code + ".png") });
    console.log(code, "ok");
  }
  await browser.close();
  console.log(`${codes.length - fail} captured to ${out}`);
})();
