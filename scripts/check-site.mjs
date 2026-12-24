// Revisa el sitio YA construido: lo que vería un buscador o un huésped.
// Uso: node scripts/check-site.mjs   (npm run build lo ejecuta al terminar)
// Sale con error si hay fallos; los avisos (⚠) no detienen la publicación.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './config.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = new URL(SITE.baseUrl).origin;
const BASE = SITE.basePath;
const errs = [];
const warns = [];
const err = (where, msg) => errs.push(`${where}: ${msg}`);
const warn = (where, msg) => warns.push(`${where}: ${msg}`);
const decode = (s) => String(s).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

// ---- páginas según el sitemap ----
if (!exists('sitemap.xml')) { console.log('✗ No hay sitemap.xml: corre primero npm run build'); process.exit(1); }
const sitemap = read('sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !/\.(webp|jpg|png)$/.test(u));
const fileOf = (url) => { const p = decodeURI(new URL(url).pathname).slice(BASE.length); return (p.endsWith('/') || p === '' ? p + 'index.html' : p); };
const pages = locs.map((url) => ({ url, file: fileOf(url) }));

// ---- páginas en disco que no están en el sitemap (y al revés) ----
const onDisk = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['node_modules', 'scripts', 'assets', 'css', 'js'].includes(e.name)) continue;
    const rel = dir ? `${dir}/${e.name}` : e.name;
    if (e.isDirectory()) walk(rel); else if (e.name === 'index.html') onDisk.push(rel);
  }
};
walk('');
const inMap = new Set(pages.map((p) => p.file));
for (const f of onDisk) if (!inMap.has(f)) err(f, 'está en disco pero no en el sitemap (¿carpeta vieja?)');
for (const p of pages) if (!exists(p.file)) err(p.url, 'está en el sitemap pero el archivo no existe');

// ---- revisión página por página ----
const ARMENIA_COUNTRY = /Arménie|Armenien|Armênia|Arménia/;
const TIES = /Colombia|Colombie|Kolumbien|Colômbia|Quindío|Quindio/;
const titles = new Map();
const descs = new Map();
const phones = new Set();
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) idsCache.set(file, exists(file) ? new Set([...read(file).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) : null);
  return idsCache.get(file);
};
const langs = SITE.languages;

for (const { url, file } of pages) {
  if (!exists(file)) continue;
  const html = read(file);
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  const lang = (html.match(/<html lang="([^"]+)"/) || [])[1];
  const expectLang = langs.find((l) => l !== SITE.defaultLang && file.startsWith(`${l}/`)) || SITE.defaultLang;
  if (lang !== expectLang) err(file, `<html lang="${lang}"> pero la carpeta es de «${expectLang}»`);

  // un solo h1
  const h1 = (visible.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(file, `tiene ${h1} <h1> (debe ser 1)`);

  // título y descripción
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) err(file, 'sin <title>');
  else {
    if (title.length > 70) warn(file, `título de ${title.length} caracteres (ideal ≤ 65): «${title}»`);
    if (titles.has(title)) err(file, `título repetido con ${titles.get(title)}`); else titles.set(title, file);
    if (expectLang !== SITE.defaultLang && /Armenia/.test(title) && !TIES.test(title)) warn(file, `el título menciona Armenia sin Colombia ni Quindío: «${title}»`);
  }
  if (!desc) err(file, 'sin meta description');
  else {
    if (desc.length > 170) warn(file, `descripción de ${desc.length} caracteres (ideal ≤ 160)`);
    if (desc.length < 70) warn(file, `descripción corta (${desc.length} caracteres)`);
    if (descs.has(desc)) err(file, `descripción repetida con ${descs.get(desc)}`); else descs.set(desc, file);
  }
  if (ARMENIA_COUNTRY.test(visible)) err(file, 'nombra el país («Arménie/Armenien/Armênia») en vez de la ciudad de Armenia');

  // robots, canonical, hreflang
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) err(file, 'lleva noindex');
  const canon = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (canon !== url) err(file, `canonical «${canon}» ≠ «${url}»`);
  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  if (alts.length !== langs.length + 1) err(file, `${alts.length} hreflang, se esperaban ${langs.length + 1}`);
  if (!alts.some(([l, u]) => l === expectLang && u === url)) err(file, 'el hreflang de su propio idioma no apunta a sí misma');
  for (const [, u] of alts) if (!inMap.has(fileOf(u))) err(file, `hreflang apunta a una página que no existe: ${u}`);

  // textos sin llenar
  const hole = visible.match(/\{[a-zA-Z]+\}/);
  if (hole) err(file, `marcador sin reemplazar: ${hole[0]}`);
  if (/\[dato por completar\]|\[TO CONFIRM|undefined|%%LASTMOD%%|\bNaN\b/.test(visible)) err(file, 'texto provisional a la vista («[dato por completar]», «undefined», «NaN» o fecha sin reemplazar)');
  if (html.includes('%%LASTMOD%%')) err(file, 'fecha de modificación sin reemplazar');

  // datos estructurados: JSON válido y referencias @id que existan en la misma página
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (!blocks.length) err(file, 'sin datos estructurados');
  const defined = new Set();
  const refs = new Set();
  const scan = (o) => {
    if (Array.isArray(o)) return o.forEach(scan);
    if (!o || typeof o !== 'object') return;
    const keys = Object.keys(o);
    if (o['@id']) (keys.length === 1 ? refs : defined).add(o['@id']);
    keys.forEach((k) => scan(o[k]));
  };
  for (const b of blocks) { try { scan(JSON.parse(b)); } catch (e) { err(file, 'JSON-LD inválido: ' + e.message); } }
  for (const r of refs) if (!defined.has(r)) err(file, `JSON-LD referencia ${r}, que no está definido en la página`);

  // enlaces internos y anclas
  for (const m of visible.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const h = decode(m[1]);
    if (h.startsWith('#')) { if (h.length > 1 && !idsOf(file).has(h.slice(1))) err(file, `ancla interna rota: ${h}`); continue; }
    if (!h.startsWith(BASE) || h.startsWith('//')) continue;
    const [p, anchor] = h.slice(BASE.length).split('#');
    const target = p === '' || p.endsWith('/') ? p + 'index.html' : p;
    if (!exists(target)) { err(file, `enlace interno roto: ${h}`); continue; }
    if (anchor && target.endsWith('.html') && !idsOf(target).has(anchor)) err(file, `el ancla #${anchor} no existe en ${target}`);
  }
  // un solo teléfono en todo el sitio
  for (const m of html.matchAll(/https:\/\/wa\.me\/(\d+)/g)) phones.add(m[1]);

  // imágenes: archivo, texto alternativo y medidas
  for (const m of visible.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (tag.includes('data-lb-img')) continue; // la foto de la galería se llena al abrirla
    const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1];
    if (!/\salt="/.test(tag)) err(file, `imagen sin alt: ${src}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) err(file, `imagen sin medidas (salta el diseño): ${src}`);
    if (src && src.startsWith(BASE) && !exists(src.slice(BASE.length).split('?')[0])) err(file, `imagen que no existe: ${src}`);
  }
  // hojas y guiones
  for (const m of html.matchAll(/<(?:link rel="stylesheet" href|script src)="([^"]+)"/g)) {
    const src = m[1].split('?')[0];
    if (src.startsWith(BASE) && !exists(src.slice(BASE.length))) err(file, `archivo que no existe: ${src}`);
  }
  // primer pantallazo: el título no debe esperar al guion para verse
  if (/<h1[^>]*class="[^"]*\breveal\b/.test(visible) || /<h1[^>]*>\s*<span[^>]*class="[^"]*\breveal\b/.test(visible)) err(file, 'el <h1> lleva .reveal (queda oculto hasta que carga el guion)');
}

if (phones.size > 1) err('sitio', `hay más de un número de WhatsApp: ${[...phones].join(', ')}`);

// ---- 404, robots, llms, clave de IndexNow ----
if (exists('404.html')) { if (!/<meta name="robots" content="noindex/.test(read('404.html'))) err('404.html', 'debe llevar noindex'); if (/rel="canonical"/.test(read('404.html'))) err('404.html', 'no debe llevar canonical'); } else err('404.html', 'no existe');
if (!exists('robots.txt') || !read('robots.txt').includes(`Sitemap: ${ORIGIN}${BASE}sitemap.xml`)) err('robots.txt', 'falta o no anuncia el sitemap');
if (!exists('llms.txt')) err('llms.txt', 'no existe');
if (SITE.indexNowKey && !exists(`${SITE.indexNowKey}.txt`)) err('IndexNow', `falta el archivo ${SITE.indexNowKey}.txt`);
for (const m of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) { const f = new URL(m[1]).pathname.slice(BASE.length); if (!exists(f)) err('sitemap.xml', `imagen que no existe: ${f}`); }
if (/<lastmod>(?!\d{4}-\d{2}-\d{2}<)/.test(sitemap)) err('sitemap.xml', 'lastmod con formato inválido');

// ---- pendientes del negocio (avisos) ----
if (!SITE.pricesConfirmed) warn('config', 'pricesConfirmed es false: los precios salen como «tarifa indicativa» y sin ofertas en los datos estructurados');
if (SITE.photosIllustrative) warn('config', 'photosIllustrative es true: las fotos de habitaciones son ilustrativas');
if (!SITE.legal.rnt) warn('config', 'falta el RNT (legal.rnt)');
if (!SITE.address.street) warn('config', 'falta la dirección exacta (address.street) y las coordenadas son aproximadas');
if (!SITE.verification.google) warn('config', 'falta el código de Google Search Console (verification.google)');

warns.forEach((w) => console.log('⚠ ' + w));
errs.forEach((e) => console.log('✗ ' + e));
console.log(`${errs.length ? '✗' : '✓'} ${pages.length} páginas revisadas · ${errs.length} error(es) · ${warns.length} aviso(s)`);
process.exit(errs.length ? 1 : 0);
