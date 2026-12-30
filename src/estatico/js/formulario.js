// El formulario de «Cómo empezar». Con la clave de contacto.mjs, manda lo escrito al correo de la red por medio de
// Web3Forms. Sin clave, o si el envío falla, arma el mismo mensaje para que la persona lo mande desde su correo.

const SERVICIO = 'https://api.web3forms.com/submit';
// El servicio llama así a estas respuestas; a `email` le llega lo que se conteste. Las demás van con su nombre.
const SUYAS = { nombre: 'name', email: 'email', interes: 'message' };

document.querySelectorAll('[data-formulario]').forEach((formulario) => {
  const { correo, asunto, saludo, clave } = JSON.parse(formulario.dataset.formulario);
  const pieza = (nombre) => formulario.querySelector(`[data-${nombre}]`);
  const enviado = pieza('enviado'), listo = pieza('listo'), copiar = pieza('copiar'), boton = formulario.querySelector('[type="submit"]');
  formulario.hidden = false;
  document.querySelectorAll('[data-sin-js]').forEach((p) => { p.hidden = true; });

  // Con «Otra» sale la casilla para escribir cuál. Apagada, ni se pide ni entra en el mensaje.
  formulario.querySelectorAll('[data-otra]').forEach((otra) => {
    const casilla = document.getElementById(otra.dataset.otra);
    const mirar = () => { casilla.parentElement.hidden = casilla.disabled = !otra.checked; };
    formulario.addEventListener('change', ({ target }) => {
      if (target.name !== otra.name) return;
      mirar();
      // Quien elige con el teclado puede estar de paso: a esa persona no se le mueve el cursor
      if (otra.checked && !otra.matches(':focus-visible')) casilla.focus();
    });
    formulario.addEventListener('reset', () => setTimeout(mirar)); // se borra justo después de este aviso
    mirar(); // al volver a la página, el navegador recuerda lo elegido
  });

  // Lo que quedó en blanco no sale, y lo escrito en «Otra» cuenta como respuesta de su pregunta.
  const respuestas = () => [...new FormData(formulario)]
    .map(([campo, valor]) => ({ campo: campo.replace('-otra', ''), rotulo: formulario.querySelector(`[name="${campo}"]`).dataset.rotulo, valor: valor.trim() }))
    .filter(({ rotulo, valor }) => rotulo && valor);

  // El mensaje para el correo de la persona, con un renglón por respuesta
  const mensaje = () => `${saludo}\n\n${respuestas().map(({ rotulo, valor }) => `${rotulo.replace(/^¿|\?$/g, '')}: ${valor}`).join('\n')}`;
  const enSuCorreo = () => `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje().replace(/\n/g, '\r\n'))}`; // el correo pide \r\n

  const mandar = async () => {
    const datos = Object.fromEntries(respuestas().map(({ campo, valor }) => [SUYAS[campo] ?? campo[0].toUpperCase() + campo.slice(1), valor]));
    const respuesta = await fetch(SERVICIO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: clave, from_name: datos.name, subject: `${datos.name} · ${asunto}`, ...datos, ...(formulario.elements.botcheck.checked && { botcheck: true }) }),
      signal: AbortSignal.timeout?.(20000),
    });
    if (!(await respuesta.json()).success) throw new Error('El servicio no aceptó el mensaje');
    return datos.email;
  };

  let ocupado = false;
  formulario.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!clave) {
      window.location.href = enSuCorreo();
      listo.hidden = false;
      return;
    }
    if (ocupado) return;
    const antes = boton.textContent;
    ocupado = true;
    boton.setAttribute('aria-disabled', 'true'); // y no `disabled`, que le quita el foco a quien usa el teclado
    boton.textContent = boton.dataset.enviando;
    enviado.hidden = listo.hidden = true;
    try {
      pieza('suyo').textContent = await mandar();
      formulario.reset();
      enviado.hidden = false;
    } catch {
      pieza('abrir').href = enSuCorreo();
      listo.hidden = false;
    }
    boton.textContent = antes;
    boton.removeAttribute('aria-disabled');
    ocupado = false;
  });

  copiar.addEventListener('click', async () => {
    const antes = copiar.textContent;
    try { await navigator.clipboard.writeText(mensaje()); } catch { return; }
    copiar.textContent = copiar.dataset.copiado;
    setTimeout(() => { copiar.textContent = antes; }, 2000);
  });
});
