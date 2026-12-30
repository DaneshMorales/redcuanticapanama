// Ejecutar después de generar redirects/. Se prueba el programa que recibirá el navegador.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { sitio, anteriores } from '../src/contenido/sitio.mjs';

const base = sitio.url + sitio.rutaBase;
const actual = 'red-cuantica-panama/', anterior = 'quantum-panama/';
const leer = (ruta) => readFileSync(new URL('../' + ruta, import.meta.url));
const pagina = (ruta) => leer(`redirects/${ruta}index.html`).toString();

function visitar(html, hash = '', search = '?origen=pdf&tema=a%2Fb') {
  const destinos = [];
  const location = { hash, search, replace: (url) => destinos.push(url) };
  runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], { URL, location });
  assert.equal(destinos.length, 1);
  const destino = new URL(destinos[0]);
  assert.equal(destino.origin, sitio.url);
  assert.equal(destino.search, search);
  destino.search = '';
  return destino.href;
}

function comprobar(html, ruta) {
  assert.equal(visitar(html), base + ruta);
  assert.ok(html.includes(`<noscript><meta http-equiv="refresh" content="0; url=${base}${ruta}"></noscript>`));
  assert.ok(html.includes(`<a href="${base}${ruta}">`));
  assert.ok(html.includes(`rel="canonical" href="${base}${ruta.split('#')[0]}"`));
  assert.ok(html.includes(`property="og:image" content="${base}img/social.png"`));
}

test('Las cuatro páginas actuales conservan los parámetros y las secciones', () => {
  for (const ruta of ['', 'por-que/', 'oportunidades/', 'empezar/']) {
    const html = pagina(actual + ruta);
    comprobar(html, ruta);
    assert.equal(visitar(html, '#contacto'), base + ruta + '#contacto');
  }
});

test('Todas las direcciones anteriores y las secciones renombradas llegan al destino nuevo', () => {
  for (const [ruta, [destino, partes = {}]] of Object.entries(anteriores)) {
    const html = pagina(anterior + ruta);
    comprobar(html, destino);
    for (const [clave, nueva] of Object.entries(partes)) assert.equal(visitar(html, '#' + clave), base + nueva);
  }
  assert.equal(visitar(pagina(anterior + 'temas/'), '#codigos-css'), base + 'oportunidades/#codigos-css');
  assert.equal(visitar(pagina(anterior + 'temas/'), '#%72uido'), base + 'oportunidades/#ingenieria');
  assert.equal(visitar(pagina(anterior + 'vision/'), '#otro'), base + '#metas');
});

test('Una sección desconocida o mal codificada no puede cambiar el dominio ni detener el salto', () => {
  const html = pagina(anterior);
  for (const hash of ['#constructor', '#__proto__', '#%XX', '#//otro.example/', '#https://otro.example/']) {
    assert.equal(visitar(html, hash, '?url=https://otro.example/'), base + hash);
  }
});

test('El resumen en PDF, que ya no existe, lleva a la portada', () => {
  comprobar(pagina(actual + 'materiales/resumen-red-panamena.pdf/'), '');
});

test('La descarga y la imagen compartida coinciden con los archivos de la red', () => {
  for (const ruta of ['materiales/temas-de-investigacion.pdf', 'img/social.png']) {
    assert.deepEqual(leer('redirects/' + actual + ruta), leer('src/estatico/' + ruta));
  }
});
