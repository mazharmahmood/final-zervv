/**
 * Regenerates the ZERVV brand assets from the official zervv.com logo file.
 * Run before `npm run build` if src/assets has been cleared:
 *   node scripts/restore-brand-assets.mjs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const LOGO_URL =
  "https://wsrv.nl/?url=zervv.com/wp-content/uploads/2025/06/d35abd7a28ae47526cfae5dfff450d688bb35090.png";
const BRAND_URL =
  "https://wsrv.nl/?url=zervv.com/wp-content/uploads/2025/09/93f81c6c7bb66b7c7ebcf8488b7461d78fa6094e.png&w=1100";

const dir = "src/assets";
const pub = "public";
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(pub, { recursive: true });

const exists = (f) => fs.existsSync(path.join(dir, f)) && fs.statSync(path.join(dir, f)).size > 1000;

async function fetchBuf(url) {
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/* ── official full logo ── */
if (!exists("zervv-logo.png")) {
  const buf = await fetchBuf(LOGO_URL);
  await sharp(buf).png().toFile(path.join(dir, "zervv-logo.png"));
  console.log("restored zervv-logo.png");
}

/* ── emblem extracted from the official asset ── */
if (!exists("zervv-emblem.png")) {
  const src = path.join(dir, "zervv-logo.png");
  const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
  const cols = [];
  for (let x = 0; x < info.width; x++) {
    let s = 0;
    for (let y = 0; y < info.height; y++) s += data[(y * info.width + x) * 4 + 3];
    cols.push(s);
  }
  let gap = -1;
  for (let x = 250; x < info.width; x++) {
    if (cols[x] === 0) {
      let ok = true;
      for (let k = x; k < x + 40; k++) if (cols[k] !== 0) { ok = false; break; }
      if (ok) { gap = x; break; }
    }
  }
  const emblem = await sharp(src)
    .extract({ left: 0, top: 0, width: gap > 0 ? gap : 380, height: info.height })
    .png().toBuffer();
  await sharp(emblem).trim().png().toFile(path.join(dir, "zervv-emblem.png"));
  console.log("restored zervv-emblem.png");
}

/* ── deep-teal wordmark variant for light surfaces ── */
if (!exists("zervv-logo-dark.png")) {
  const src = path.join(dir, "zervv-logo.png");
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const d = Buffer.from(data);
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a > 0 && d[i] > 180 && d[i + 1] > 180 && d[i + 2] > 180) {
      d[i] = 0x0c; d[i + 1] = 0x36; d[i + 2] = 0x40;
    }
  }
  await sharp(d, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png().toFile(path.join(dir, "zervv-logo-dark.png"));
  console.log("restored zervv-logo-dark.png");
}

/* ── brand photography from the guidelines artwork ── */
if (!exists("zervv-team.jpg")) {
  const buf = await fetchBuf(BRAND_URL);
  await sharp(buf).resize({ width: 820 }).jpeg({ quality: 82, progressive: true })
    .toFile(path.join(dir, "zervv-team.jpg"));
  console.log("restored zervv-team.jpg");
}

/* ── HD variants for large display (footer, hero) ── */
if (!exists("zervv-logo-hd.png")) {
  const src = path.join(dir, "zervv-logo.png");
  const { width } = await sharp(src).metadata();
  const target = Math.max(width * 1.5, 2400);
  await sharp(src)
    .resize({ width: target, kernel: "lanczos3" })
    .png({ compressionLevel: 9, palette: true, quality: 100, dither: 0 })
    .toFile(path.join(dir, "zervv-logo-hd.png"));
  console.log(`restored zervv-logo-hd.png @${target}w`);
}
if (!exists("zervv-emblem-hd.png")) {
  const src = path.join(dir, "zervv-emblem.png");
  const { width } = await sharp(src).metadata();
  const target = Math.max(width * 1.5, 800);
  await sharp(src)
    .resize({ width: target, kernel: "lanczos3" })
    .png({ compressionLevel: 9, palette: true, quality: 100, dither: 0 })
    .toFile(path.join(dir, "zervv-emblem-hd.png"));
  console.log(`restored zervv-emblem-hd.png @${target}w`);
}

/* ── team portraits at the paths scripts/team-assets.mjs expects ── */
const TEAM_DIR = "src/assets/team";
fs.mkdirSync(TEAM_DIR, { recursive: true });
const TEAM_SRC = {
  "awais-nadeem.jpg": "zervv.com/wp-content/uploads/2026/02/Awais-2.png",
  "arbaz-nadeem.jpg": "zervv.com/wp-content/uploads/2026/02/2.png",
  "muhammad-usama.jpg": "zervv.com/wp-content/uploads/2026/02/Untitled-design-1.png",
};
for (const [file, remote] of Object.entries(TEAM_SRC)) {
  const target = path.join(TEAM_DIR, file);
  if (!fs.existsSync(target) || fs.statSync(target).size < 1000) {
    const buf = await fetchBuf(`https://wsrv.nl/?url=${remote}&w=760`);
    await sharp(buf)
      .resize({ width: 640, kernel: "lanczos3" })
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toFile(target);
    console.log(`restored team/${file} @640w`);
  }
}

/* ── favicon ── */
fs.mkdirSync(pub, { recursive: true });
if (!fs.existsSync(path.join(pub, "favicon.png")) || fs.statSync(path.join(pub, "favicon.png")).size < 1000) {
  await sharp(path.join(dir, "zervv-emblem.png"))
    .resize({ width: 64, height: 64, fit: "contain", background: { r: 12, g: 54, b: 64, alpha: 1 } })
    .png().toFile(path.join(pub, "favicon.png"));
  console.log("restored favicon.png");
}

// Re-embed the portraits so photos.ts always matches the files on disk.
const { execFileSync } = await import("node:child_process");
execFileSync(process.execPath, ["scripts/team-assets.mjs"], { stdio: "inherit" });

console.log("brand assets ready");
