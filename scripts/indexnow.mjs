// Avisa a Bing, Yandex, Seznam y Naver (IndexNow) qué páginas cambiaron. Bing alimenta también a ChatGPT, Copilot y DuckDuckGo.
// Uso, DESPUÉS de publicar (git push) y esperar 2 minutos a que GitHub Pages termine:
//   npm run indexnow            → solo las páginas cuya fecha de modificación es la más reciente
//   npm run indexnow -- --all   → todas las páginas del sitemap
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './config.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const key = SITE.indexNowKey;
if (!key) { console.log('✗ Falta indexNowKey en scripts/config.mjs'); process.exit(1); }
const host = new URL(SITE.baseUrl).hostname;
const keyLocation = `${SITE.baseUrl}${SITE.basePath === '/' ? '' : SITE.basePath.replace(/\/$/, '')}/${key}.txt`;

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const entries = [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ url: m[1], date: m[2] }));
const all = process.argv.includes('--all');
const last = entries.map((e) => e.date).sort().at(-1);
const urlList = (all ? entries : entries.filter((e) => e.date === last)).map((e) => e.url);
if (!urlList.length) { console.log('Nada que avisar.'); process.exit(0); }

// La clave tiene que estar ya publicada: si no, IndexNow rechaza el aviso.
try {
  const res = await fetch(keyLocation);
  if (!res.ok || (await res.text()).trim() !== key) { console.log(`✗ ${keyLocation} todavía no está publicado (publica primero y espera 2 minutos).`); process.exit(1); }
} catch (e) { console.log('✗ No se pudo leer la clave publicada: ' + e.message); process.exit(1); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
console.log(`${res.status === 200 || res.status === 202 ? '✓' : '✗'} IndexNow respondió ${res.status} para ${urlList.length} página(s)${all ? '' : ` modificadas el ${last}`}`);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
