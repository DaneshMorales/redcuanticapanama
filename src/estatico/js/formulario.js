// El formulario de «Cómo empezar». No manda ni guarda nada: con lo que se escribe arma un mensaje y abre el
// correo de quien lo llena, que lo revisa y lo envía.

document.querySelectorAll('[data-formulario]').forEach((formulario) => {
  const { correo, asunto, saludo } = JSON.parse(formulario.dataset.formulario);
  const listo = formulario.querySelector('[data-listo]'), copiar = formulario.querySelector('[data-copiar]');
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
    mirar(); // al volver a la página, el navegador recuerda lo elegido
  });

  // Un renglón por respuesta. Lo que quedó en blanco no sale.
  const mensaje = () => {
    const respuestas = [...new FormData(formulario)].map(([campo, valor]) => [formulario.querySelector(`[name="${campo}"]`).dataset.rotulo, valor.trim()]);
    return `${saludo}\n\n${respuestas.filter(([, valor]) => valor).map(([rotulo, valor]) => `${rotulo.replace(/^¿|\?$/g, '')}: ${valor}`).join('\n')}`;
  };

  formulario.addEventListener('submit', (ev) => {
    ev.preventDefault();
    window.location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje().replace(/\n/g, '\r\n'))}`; // el correo pide \r\n
    listo.hidden = false;
  });

  copiar.addEventListener('click', async () => {
    const antes = copiar.textContent;
    try { await navigator.clipboard.writeText(mensaje()); } catch { return; }
    copiar.textContent = copiar.dataset.copiado;
    setTimeout(() => { copiar.textContent = antes; }, 2000);
  });
});
