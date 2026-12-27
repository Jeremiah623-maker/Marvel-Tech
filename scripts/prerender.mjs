// Build-time prerender + image optimization.
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.tsx`.
// - Renders every route to static HTML with correct title/meta/canonical.
// - Writes dist/404.html for unknown routes.
// - Recompresses copied JPG assets in dist with sharp (source files untouched,
//   so no binary files ever need committing).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { render, ROUTE_META } from '../dist-server/entry-server.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://marvel-tech-uk.vercel.app';

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildHtml(route, meta, { noindex = false } = {}) {
  const canonical = `${SITE}${route === '/' ? '/' : route}`;
  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = html.replace(
    /(<meta\s+name="description"\s+content=")[^"]*(")/,
    `$1${escapeAttr(meta.description)}$2`
  );
  html = html.replace(
    /(<meta property="og:title" content=")[^"]*(")/,
    `$1${escapeAttr(meta.title)}$2`
  );
  html = html.replace(
    /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
    `$1${escapeAttr(meta.description)}$2`
  );
  html = html.replace(
    /(<meta property="og:url" content=")[^"]*(")/,
    `$1${canonical}$2`
  );
  html = html.replace(
    /(<meta name="twitter:title" content=")[^"]*(")/,
    `$1${escapeAttr(meta.title)}$2`
  );
  html = html.replace(
    /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
    `$1${escapeAttr(meta.description)}$2`
  );
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(")/,
    `$1${canonical}$2`
  );
  if (noindex) {
    html = html.replace(
      '<meta name="robots" content="index, follow" />',
      '<meta name="robots" content="noindex, follow" />'
    );
  }
  const appHtml = render(route);
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Root placeholder not found in dist/index.html');
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

for (const [route, meta] of Object.entries(ROUTE_META)) {
  const html = buildHtml(route, meta);
  const outFile =
    route === '/' ? path.join(dist, 'index.html') : path.join(dist, `${route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`prerendered ${route} -> ${path.relative(root, outFile)} (${html.length} bytes)`);
}

const notFoundHtml = buildHtml(
  '/page-not-found',
  {
    title: 'Page Not Found | MARVEL TECH',
    description: 'The page you are looking for does not exist or may have been moved.',
  },
  { noindex: true }
);
fs.writeFileSync(path.join(dist, '404.html'), notFoundHtml);
console.log(`prerendered 404 -> dist/404.html (${notFoundHtml.length} bytes)`);

// --- Image optimization (dist copies only) ---
const imagesDir = path.join(dist, 'src', 'assets', 'images');
let beforeTotal = 0;
let afterTotal = 0;
if (fs.existsSync(imagesDir)) {
  for (const file of fs.readdirSync(imagesDir)) {
    if (!/\.jpe?g$/i.test(file)) continue;
    const filePath = path.join(imagesDir, file);
    const before = fs.statSync(filePath).size;
    const optimized = await sharp(filePath)
      .resize({ width: 1600, withoutEnlargement: true })
      .jpeg({ quality: 70, mozjpeg: true })
      .toBuffer();
    if (optimized.length < before) {
      fs.writeFileSync(filePath, optimized);
    }
    const after = Math.min(before, optimized.length);
    beforeTotal += before;
    afterTotal += after;
    console.log(
      `image ${file}: ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`
    );
  }
  console.log(
    `images total: ${(beforeTotal / 1024 / 1024).toFixed(2)}MB -> ${(afterTotal / 1024 / 1024).toFixed(2)}MB`
  );
}

// --- Branded share image (generated at build time, no binary committed) ---
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#050C1C"/><stop offset="1" stop-color="#14243F"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#C6A15B" stroke-opacity="0.45"/>
  <circle cx="150" cy="150" r="62" fill="none" stroke="#C6A15B" stroke-width="3"/>
  <text x="150" y="172" font-family="Georgia, serif" font-size="72" fill="#D8BC83" text-anchor="middle">M</text>
  <text x="90" y="330" font-family="Georgia, serif" font-size="92" letter-spacing="6" fill="#F5F1E8">MARVEL TECH</text>
  <rect x="94" y="362" width="520" height="4" fill="#C6A15B"/>
  <text x="90" y="432" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#D8BC83">We don&#8217;t pitch first. We show first.</text>
  <text x="90" y="492" font-family="Arial, sans-serif" font-size="30" fill="#E8E2D4">Websites &#183; Shopify &#183; SEO &amp; Google Visibility &#183; AI Video Ads</text>
  <text x="90" y="544" font-family="Arial, sans-serif" font-size="28" fill="#AAB6CD">Joseph Marvel &#8212; United Kingdom</text>
</svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile(path.join(dist, 'og.png'));
console.log('generated dist/og.png (1200x630)');
