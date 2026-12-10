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
