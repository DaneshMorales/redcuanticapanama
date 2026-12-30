// /empezar/ — cómo empezar: el formulario para contarnos de ti, material para estudiar y el colegio (trato de tú).

import { textosEmpezar as t } from '../../contenido/textos-empezar.mjs';
import { cursos, lecturas, colegio } from '../../contenido/recursos.mjs';
import { contacto } from '../../contenido/contacto.mjs';
import { sitio } from '../../contenido/sitio.mjs';
import { indice, plazo, botonPausa } from '../componentes.mjs';
import { unQubit } from '../graficos.mjs';
import { conRaiz, parrafos, enlace, esc } from '../utilidades.mjs';

export const ruta = 'empezar/';

const recurso = (r) => `<li><h3>${enlace(r.url, r.lang ? `<span lang="${r.lang}">${r.nombre}</span>` : r.nombre)}</h3>
${plazo(r)}<p>${r.descripcion}</p></li>`;

// --- El formulario -------------------------------------------------------------------------
// js/formulario.js manda lo escrito al correo de la red, si hay clave en contacto.mjs, o arma con
// ello un correo. Sin JavaScript queda escondido y se ve en su lugar el párrafo `sin`.
const c = t.cuentanos, k = c.campos, d = c.directo, directo = Boolean(contacto.clave);
const correo = (atributo = '') => `<a ${atributo}href="mailto:${esc(contacto.correo)}">${esc(contacto.correo)}</a>`;
const pista = (id) => (k[id].pista ? `<span class="campo__pista" id="${id}-pista">${k[id].pista}</span>` : '');
const datos = (id) => `id="${id}" name="${id}" data-rotulo="${esc(k[id].nombre)}"${k[id].pista ? ` aria-describedby="${id}-pista"` : ''}`;
const campo = (id, control) => `<div class="campo"><label for="${id}">${k[id].nombre}</label>${pista(id)}${control}</div>`;
// Una respuesta entre varias. Con «Otra» sale una casilla para escribir cuál; si no, no cuenta.
const elegir = (id, ayuda = '') => {
  const { nombre, opciones, otra, cual } = k[id], rotulo = `data-rotulo="${esc(nombre)}"`;
  const opcion = (texto, datos) => `<label><input type="radio" name="${id}" ${datos} ${rotulo} required><span>${texto}</span></label>`;
  return `<fieldset class="campo"><legend>${nombre}</legend><div class="opciones">${opciones.map((o) => opcion(o, `value="${esc(o)}"`)).join('')}${opcion(otra, `value="" data-otra="${id}-otra"`)}</div>
    <div class="campo" hidden><label for="${id}-otra">${cual}</label><input id="${id}-otra" name="${id}-otra" type="text" ${rotulo}${ayuda} required disabled></div></fieldset>`;
};

const formulario = () => `<form class="formulario" data-formulario="${esc(JSON.stringify({ correo: contacto.correo, asunto: contacto.asunto, saludo: c.saludo, clave: contacto.clave || undefined }))}" hidden>
    ${campo('nombre', `<input ${datos('nombre')} type="text" autocomplete="name" required>`)}${directo ? `
    ${campo('email', `<input ${datos('email')} type="email" autocomplete="email" required>`)}` : ''}
    ${elegir('universidad', ' autocomplete="organization"')}
    ${elegir('carrera')}
    ${campo('interes', `<textarea ${datos('interes')} rows="4" required></textarea>`)}
    <p>${directo ? `${d.aviso} ${correo()}.` : c.curriculum}</p>
    ${directo ? `<input type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true" hidden>` : ''}<p class="botones"><button class="boton boton--lleno" type="submit"${directo ? ` data-enviando="${d.enviando}"` : ''}>${directo ? d.enviar : c.enviar.correo}</button></p>
    <p class="formulario__listo" role="status">${directo ? `<span data-enviado hidden>${d.enviado} <strong data-suyo></strong>.</span>` : ''}<span data-listo hidden>${directo ? `${d.falla} ${correo('data-abrir ')}` : `${c.listo} ${esc(contacto.correo)}`}. <button class="mando__boton" type="button" data-copiar data-copiado="${c.copiado}">${c.enviar.copiar}</button></span></p>
  </form>`;

export function render(ctx) {
  const q = t.recursos.qubit;
  const cuerpo = `<div class="caja">
<div class="portada">
  <h1>${t.titulo}</h1>
  ${indice(ctx)}
</div>

<section class="seccion" aria-labelledby="cuentanos">
  <h2 id="cuentanos">${c.titulo}</h2>
  ${parrafos(c.texto, ctx)}
  ${sitio.formulario ? `<p class="botones"><a class="boton boton--lleno" href="${esc(sitio.formulario)}">${c.externo}</a></p>` : `<p data-sin-js>${conRaiz(c.sin, ctx)} <a href="#contacto">${contacto.titulo}</a>.</p>
  ${formulario()}`}
</section>

<section class="seccion" aria-labelledby="recursos">
  <h2 id="recursos">${t.recursos.titulo}</h2>
  ${parrafos(t.recursos.texto, ctx)}
  <figure class="figura-grupo" data-animacion="qubit">
    <p class="figura-titulo">${q.titulo}</p>
    <div class="marco">${unQubit(q)}</div>
    <div class="par-rotulos"><p>${q.rotulos[0]}</p><p>${q.rotulos[1]}</p></div>
    <figcaption>
      <p>${q.leyenda}</p>
      <div class="mando mando--deslizar mando--azul" data-con-js hidden>
        <label for="flecha">${q.control}</label>
        <input id="flecha" type="range" min="0" max="90" value="35" aria-valuetext="35 grados">
        <p class="cuentas"><span>${q.salio[0]}: <strong data-salio>0</strong></span> <span>${q.salio[1]}: <strong data-salio>0</strong></span></p>
      </div>
      <p class="mando">${botonPausa()}</p>
    </figcaption>
  </figure>
  <ul class="recursos">
${[...cursos, ...lecturas].map(recurso).join('\n')}
  </ul>
</section>

<section class="seccion" aria-labelledby="colegio">
  <h2 id="colegio">${t.colegio.titulo}</h2>
  ${parrafos(t.colegio.texto, ctx)}
  <ul class="recursos">
${colegio.map(recurso).join('\n')}
  </ul>
</section>
</div>`;

  return { titulo: t.titulo, descripcion: t.descripcion, cuerpo, guiones: ['qubit', 'formulario'] };
}
