// Prepara dentro de redirects/ las dos carpetas que se publicarán en la web personal.
// El sitio nuevo se publica desde dist/. Este programa no toca ningún otro repositorio.
import { copyFile, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sitio, portada, navegacion, anteriores } from '../src/contenido/sitio.mjs';
import { GUIA } from '../src/plantillas/componentes.mjs';
import { esc } from '../src/plantillas/utilidades.mjs';

const RAIZ = fileURLToPath(new URL('../', import.meta.url));
const SALIDA = path.join(RAIZ, 'redirects'), MARCA = '.generado-por-la-red-panamena';
const ACTUAL = 'red-cuantica-panama', ANTERIOR = sitio.anterior.slice(1, -1);
const base = new URL(sitio.url + sitio.rutaBase);
if (base.protocol !== 'https:' || base.href !== base.origin + '/' || base.hostname === 'daneshmorales.github.io') {
  throw new Error('Primero configura el dominio nuevo con HTTPS y la ruta base «/» en sitio.mjs.');
}

function url(ruta) {
  const destino = new URL(ruta, base);
  if (destino.origin !== base.origin) throw new Error(`Destino fuera del dominio de la red: ${ruta}`);
  return destino.href;
}

// El servidor nunca recibe lo que va tras el #. El navegador traduce las secciones que
// cambiaron de nombre y conserva las demás, salvo que la página ya tenga un destino fijo.
const json = (datos) => JSON.stringify(datos).replaceAll('<', '\\u003c');
function pagina(destino, partes = {}) {
  const principal = url(destino);
  const mapa = Object.entries(partes).map(([clave, ruta]) => [clave, url(ruta)]);
  return `<!doctype html>
<html lang="es-PA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Esta página cambió de lugar · ${esc(sitio.nombre)}</title>
<script>
const partes = new Map(${json(mapa)});
let clave = location.hash.slice(1);
try { clave = decodeURIComponent(clave); } catch {}
const nueva = new URL(partes.get(clave) || ${json(principal)});
nueva.search = location.search;
if (!partes.has(clave) && !nueva.hash) nueva.hash = location.hash;
location.replace(nueva.href);
</script>
<noscript><meta http-equiv="refresh" content="0; url=${esc(principal)}"></noscript>
<link rel="canonical" href="${esc(principal.split('#')[0])}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(sitio.nombre)}">
<meta property="og:description" content="${esc(sitio.descripcion)}">
<meta property="og:image" content="${esc(url('img/social.png'))}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
</head>
<body>
<p>Esta página cambió de lugar. <a href="${esc(principal)}">Ir a la página nueva</a>.</p>
</body>
</html>
`;
}

const paginas = [
  ...[portada, ...navegacion].map(({ ruta }) => [`${ACTUAL}/${ruta}`, pagina(ruta)]),
  [`${ACTUAL}/materiales/resumen-red-panamena.pdf/`, pagina('')], // el resumen en PDF ya no existe
  ...Object.entries(anteriores).map(([ruta, datos]) => [`${ANTERIOR}/${ruta}`, pagina(...datos)]),
];
const archivos = [GUIA, 'img/social.png'];
for (const ruta of [...paginas.map(([ruta]) => ruta), ...archivos]) {
  if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+(?:\.(?:pdf|png))?)*\/?$/.test(ruta)) throw new Error(`Ruta no válida: ${ruta}`);
}

await mkdir(SALIDA, { recursive: true });
const previo = await readdir(SALIDA);
if (previo.length && !previo.includes(MARCA)) throw new Error(`No se puede vaciar una carpeta ajena: ${SALIDA}`);
await rm(SALIDA, { recursive: true });
await mkdir(SALIDA);
await writeFile(path.join(SALIDA, MARCA), 'Generada por scripts/anteriores.mjs. No editar a mano.\n');
for (const [ruta, html] of paginas) {
  await mkdir(path.join(SALIDA, ruta), { recursive: true });
  await writeFile(path.join(SALIDA, ruta, 'index.html'), html);
}
// El enlace directo al PDF de los temas debe seguir descargando el PDF, incluso en un lector sin JavaScript.
for (const archivo of archivos) {
  const destino = path.join(SALIDA, ACTUAL, archivo);
  await mkdir(path.dirname(destino), { recursive: true });
  await copyFile(path.join(RAIZ, 'src/estatico', archivo), destino);
}
console.log(`redirects/: ${paginas.length} direcciones para ${base.href}, el PDF y la imagen para compartir.`);
