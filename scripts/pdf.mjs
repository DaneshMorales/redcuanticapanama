// Hace el PDF que ofrece la web y lo guarda en src/estatico/materiales/:
//   temas-de-investigacion.pdf    los nueve temas, con sus referencias, en cuatro hojas
//
// Uso: npm run pdf
// Necesita Chrome, Edge, Brave o Chromium. Los textos están en src/contenido/pdf-temas.mjs.

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { documentos, huella } from './pdf/hojas.mjs';
import { abrirNavegador } from './pdf/navegador.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), HECHOS = path.join(RAIZ, 'scripts/pdf/hechos.json');
const hechos = {};
const chrome = await abrirNavegador();
try {
  for (const [clave, d] of Object.entries(documentos)) {
    const hoja = await chrome.pagina(d.html());
    // Lo que no cabe en su hoja se cortaría sin avisar
    const sobra = await hoja.medir('[...document.querySelectorAll(".hoja")].map((h) => { const fin = h.getBoundingClientRect().bottom - parseFloat(getComputedStyle(h).paddingBottom); return Math.round(Math.max(...[...h.children].filter((e) => !e.matches(".piepagina")).map((e) => e.getBoundingClientRect().bottom)) - fin); })');
    sobra.forEach((n, i) => { if (n > 1) { console.error(`${path.basename(d.archivo)}: a la hoja ${i + 1} le sobran ${n} puntos de texto. Acorta algo.`); process.exitCode = 1; } });
    const pdf = await hoja.pdf(), paginas = [...pdf.toString('latin1').matchAll(/\/Type\s*\/Page\b(?!s)/g)].length;
    if (paginas !== d.paginas) { console.error(`${path.basename(d.archivo)}: salieron ${paginas} hojas y deberían ser ${d.paginas}.`); process.exitCode = 1; }
    const salida = path.join(RAIZ, 'src/estatico', d.archivo);
    mkdirSync(path.dirname(salida), { recursive: true });
    writeFileSync(salida, pdf);
    hechos[clave] = huella(clave);
    console.log(`${path.basename(d.archivo)}: ${paginas} hojas, ${Math.round(pdf.length / 1024)} KB.`);
  }
  writeFileSync(HECHOS, `${JSON.stringify(hechos, null, 2)}\n`);
} finally {
  await chrome.cerrar();
}
