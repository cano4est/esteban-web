// Genera los íconos y la imagen para compartir (Open Graph) en public/.
// Uso: node scripts/make-images.mjs  (solo hace falta al cambiar la foto o el título)
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const avatar = await readFile(new URL('src/assets/avatar.jpg', root));
const out = (p) => new URL(`public/${p}`, root).pathname;

// Foto pequeña para datos estructurados (schema.org).
await sharp(avatar).resize(400, 400).jpeg({ quality: 82, mozjpeg: true }).toFile(out('avatar.jpg'));

// Favicon SVG: monograma sobre el degradado "amanecer".
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB020"/><stop offset="1" stop-color="#FF6B57"/></linearGradient></defs>
<rect width="64" height="64" rx="16" fill="#0B0F1A"/>
<rect x="4" y="4" width="56" height="56" rx="13" fill="none" stroke="url(#g)" stroke-width="3"/>
<text x="32" y="42" text-anchor="middle" font-family="Inter, -apple-system, system-ui, sans-serif" font-weight="700" font-size="26" letter-spacing="-1" fill="#F4F1EA">EC</text>
</svg>`;
await writeFile(out('favicon.svg'), favicon);
await sharp(Buffer.from(favicon), { density: 300 }).resize(180, 180).png().toFile(out('apple-touch-icon.png'));

// Imagen para compartir en LinkedIn y otras redes: 1200 × 630.
const W = 1200, H = 630, D = 300, R = D / 2;
const round = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${R}" cy="${R}" r="${R}"/></svg>`);
const face = await sharp(avatar).resize(D, D).composite([{ input: round, blend: 'dest-in' }]).png().toBuffer();
const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs>
  <radialGradient id="h" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="#1E2740"/><stop offset="0.8" stop-color="#0B0F1A"/></radialGradient>
  <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB020"/><stop offset="1" stop-color="#FF6B57"/></linearGradient>
  <linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0.3" stop-color="#F4F1EA"/><stop offset="1" stop-color="#A3ADC6"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="#0B0F1A"/><rect width="${W}" height="${H}" fill="url(#h)"/>
<circle cx="${80 + R + 12}" cy="${H / 2}" r="${R + 12}" fill="url(#a)"/>
<circle cx="${80 + R + 12}" cy="${H / 2}" r="${R + 6}" fill="#0B0F1A"/>
<text x="500" y="230" font-family="Inter, sans-serif" font-weight="600" font-size="30" fill="#A3ADC6">Esteban Cano · AI Engineer</text>
<text font-family="Inter Display, Inter, sans-serif" font-weight="700" font-size="86" letter-spacing="-3" fill="url(#p)">
  <tspan x="496" y="335">Building the</tspan><tspan x="496" y="430">future with AI</tspan>
</text>
</svg>`;
await sharp(Buffer.from(bg))
  .composite([{ input: face, left: 80 + 12, top: Math.round(H / 2 - R) }])
  .png({ compressionLevel: 9 })
  .toFile(out('og-image.png'));

console.log('Imágenes generadas en public/');
