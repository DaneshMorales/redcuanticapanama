# Red Panameña de Computación e Información Cuántica

Sitio de la iniciativa de Danesh Morales Hashemi y Marc Urcia Soto para que estudiantes de física, matemática e ingeniería de Panamá investiguen en computación e información cuántica. Es estático: no tiene servidor, cuentas, analítica ni servicios externos, y todo se puede leer sin JavaScript.

## Las páginas

Cada página contesta una pregunta, y las pestañas van en el orden en que alguien se las haría. Todas tratan de tú.

| Página | Qué contesta |
| --- | --- |
| `/` Inicio (la portada) | Qué es esto, por qué hace falta una red, adónde queremos llegar y quiénes somos |
| `/por-que/` Por qué cuántica | Si vale la pena: para qué sirve, quién publica, quién pone dinero, qué puertas abre y por qué en Panamá |
| `/oportunidades/` Oportunidades para estudiantes | En qué se puede trabajar: nueve temas de tesis por carrera, convocatorias con sus fechas e ideas fuera de la cuántica |
| `/empezar/` Cómo empezar | Qué hacer ahora: un formulario para contarnos de ti y material para estudiar |

De `portada` y `navegacion`, en `sitio.mjs`, salen las cuatro pestañas, los enlaces de la portada, «En esta página», «Siguiente» y el mapa del pie. Para cambiar el orden o un nombre basta con cambiarlo ahí. Las pestañas se reparten solas todo el ancho; en teléfonos llevan el nombre corto.

Las direcciones anteriores de la web personal (`/red-cuantica-panama/` y `/quantum-panama/`) tienen páginas de redirección. El mapa de las secciones que cambiaron de lugar se define en `anteriores`, en `sitio.mjs`. Si quitas o cambias de lugar una sección, revisa que nada lleve a ella; `npm run check` avisa.

## Ejecutar

Solo hace falta [Node.js](https://nodejs.org/) 18 o posterior. No hay nada que instalar. Dentro de esta carpeta:

```sh
npm run editar             # abre el sitio en http://localhost:4321 para cambiar los textos en la misma página
npm run dev                # vista local en http://localhost:4321; se actualiza al guardar
npm run check              # compila en dist/ y revisa enlaces internos, anclas, títulos, cifras y si el PDF está al día
npm run check:externos     # además abre todos los enlaces externos (necesita internet)
npm run pdf                # vuelve a hacer el PDF de los temas (usa el Chrome de esta computadora)
npm run imagenes           # vuelve a hacer los iconos, la imagen que sale al compartir el enlace y el logo suelto (también con Chrome)
npm run vista              # arma en vista/ una copia para abrirla en Claude antes de publicar, también editable
npm run publicar           # arma y revisa dist/ sin borradores ni editor
npm run redirecciones      # genera y prueba en redirects/ las páginas para el sitio anterior
npm test                   # ejecuta ambas comprobaciones, como GitHub Actions
```

## Cambiar los textos

La manera más fácil es `npm run editar`:

1. Pulsa «Editar los textos» y toca la frase que quieras cambiar.
2. Escribe encima. «Añadir párrafo» agrega otro y «Quitar…» pregunta si es solo ese texto o todo el bloque.
   Lo que no se puede hacer escribiendo encima (mover algo, añadir una sección, cambiar un dibujo) se pide con «Nota para Claude».
3. «N cambios» muestra lo que llevas, para revisarlo o deshacerlo. «Pasarlos a los archivos» lo escribe en `src/contenido/`. Si el sitio no se puede armar así, no cambia nada.

- Mientras no los pases, los cambios esperan en `cambios.json`, que no se sube.
- Para un enlace, escribe `[palabras](https://dirección)`.
- Lo que está dentro de un dibujo, los botones, las fechas y las direcciones se cambian en el archivo. Al tocar un dibujo se le puede dejar una nota.
- Una nota no cambia nada sola: queda en `cambios.json`, con `nota.` delante del lugar que comenta, hasta que alguien la atiende y la borra.
- Una sección o un dibujo se pueden marcar para quitarlos, pero hay que hacerlo a mano en su plantilla, en `src/plantillas/paginas/`. Quedan en la lista hasta entonces.
- El PDF no cambia solo. Si cambias un texto que también sale en él, `npm run check` te avisa, y se vuelve a hacer con `npm run pdf`.

Para no perder de vista las frases que falta decir con palabras propias, ponlas en `notas/por-revisar.json`, una lista de textos que no se sube. Si en vez del texto pones `[texto, por qué]`, ese porqué sale al tocarla. Al editar salen subrayadas con puntos hasta que se cambian.

Si los cambios se hicieron en la copia de Claude, se pasan con `node scripts/textos.mjs cambios.json`.

## Dónde se edita cada cosa

Todo el texto está en `src/contenido/`. Admite HTML sencillo (`<em>`, `<strong>`, `<a>`). Donde caben varios párrafos, el texto puede ser uno solo (`'…'`) o una lista (`['…', '…']`).

| Qué | Archivo |
| --- | --- |
| Nombre, dirección, mapa del sitio, fecha de revisión, formulario externo, direcciones anteriores | `sitio.mjs` |
| Correo de la red y pie de página | `contacto.mjs` |
| Portada | `textos-inicio.mjs` |
| Por qué cuántica | `textos-por-que.mjs` |
| Oportunidades para estudiantes | `textos-oportunidades.mjs` |
| Los temas de tesis por carrera, y las ideas fuera de la cuántica | `temas.mjs` |
| Artículos, libros y cursos de los temas; se ven en la página y en el PDF | `referencias.mjs` |
| Cómo empezar, con las preguntas del formulario | `textos-empezar.mjs` |
| Convocatorias, material para estudiar y colegio | `recursos.mjs` |
| Estudiantes e investigadores de la red, con su correo | `integrantes.mjs` |
| El PDF de los temas | `pdf-temas.mjs` |
| Artículos sobre cuántica por año y por país | `publicaciones.mjs`; lo escribe un programa, no se edita a mano |
| Por carrera (borrador) y sus citas | `textos-carreras.mjs`, `citas.mjs` |
| Estilos | `src/estatico/css/estilos.css` (colores y letra al principio) |

- **Integrantes.** Para sumar a alguien, copia un bloque de `integrantes.mjs` y cambia los datos. Pídele permiso antes.
- **«Escríbenos».** Donde se invita a escribir, la palabra enlaza a `#contacto`, que está al pie de todas las páginas.
- **Formulario.** Con la `clave` de `contacto.mjs`, manda las respuestas al correo de la red por medio de [Web3Forms](https://web3forms.com/). La clave se pide allí con ese mismo correo; solo sirve para escribirle, así que no es secreta. El plan gratis permite 250 mensajes al mes, no acepta archivos y guarda una copia de cada mensaje hasta tres años, que se puede bajar a siete días en su panel (diciembre de 2026). Sin clave, o si un envío falla, el formulario arma el mismo mensaje para que la persona lo mande desde su correo. Las preguntas están en `campos`, en `textos-empezar.mjs`: lo que lleva `opciones` se contesta eligiendo una, y «Otra» abre una casilla para escribir cuál. Si prefieres uno de Google Forms, que junta las respuestas en una hoja de cálculo, pega su dirección en `formulario`, dentro de `sitio.mjs`: el de la página se cambia por un botón.
- **Convocatorias.** `resumen` es lo que se ve; `descripcion`, lo que sale al abrirla. Si pones `cierre` (AAAA-MM-DD), la página dice cuántos días faltan y el texto cambia solo a `estadoCerrado` cuando pasa la fecha. La portada muestra la próxima que cierra. Al revisar los plazos, actualiza `revisado` en `sitio.mjs` y la fecha que aparece en `textos-oportunidades.mjs`.
- **Temas.** El `slug` es parte de la dirección (`/oportunidades/#codigos-css`). No lo cambies una vez publicado. De cada tema se dicen la pregunta y qué hace falta saber; `idea`, que explica un poco más, es opcional. El plan se conversa después con cada estudiante. Si agregas un tema, agrégalo también en `pdf-temas.mjs`.
- **«Por carrera».** Es un borrador: sale en la vista local, pero no en el sitio publicado. Para publicarla, pásala de `borradores` a `paginas` en `scripts/build.mjs` y ponla en `navegacion`, en `sitio.mjs`. Lo que explica un concepto es una cita de `citas.mjs`, copiada tal cual y con su enlace, o una frase que ya estaba en el sitio. Todo corte se marca con […]. Wikipedia pide decir de dónde sale el texto y que su licencia es CC BY-SA 4.0: está al final de la página. La revista *¿Cómo ves?* permite copiar sus textos sin fines de lucro, con la fuente completa y la dirección.
- **Materias de «Por carrera».** Los nombres son los de los planes oficiales: [Matemática](https://facciencias.up.ac.pa/sites/facciencias/files/arch-img-ciencias/lic/Plan%20V.%20LIC.MAT.%207-16.pdf) y [Física](https://facciencias.up.ac.pa/sites/facciencias/files/2025-06/PLAN%20DE%20ESTUDIO%20LIC.%20FISICA.pdf) de la UP; de la UTP, los de 2025 de las facultades de [Eléctrica](https://fie.utp.ac.pa/), [Mecánica](https://fim.utp.ac.pa/sites/fim.utp.ac.pa/files/documentos/2025/pdf/utp-fim-ing-mecanica-2025.pdf) y [Sistemas](https://fisc.utp.ac.pa/licenciatura-en-ingenieria-de-sistemas-y-computacion). Si cambia un plan, revísalos.

## Los datos de «Por qué cuántica»

Se revisan una vez al año.

1. **Artículos y países.** `python3 scripts/figuras/publicaciones.py 2000 2026` vuelve a contar en [OpenAlex](https://openalex.org) y escribe `publicaciones.mjs`. No hace falta cuenta. Espera a que el año esté completo: el de 2025 se contó a finales de 2026, y uno a medias parecería una caída.
2. **Dinero a empresas.** Es la lista `serie` de `textos-por-que.mjs`. Sale del [Quantum Index Report](https://qir.mit.edu/funding/) del MIT, que se publica cada año.
3. **Los textos.** Las cifras escritas en `textos-por-que.mjs` se cambian a mano. `npm run check` avisa si los artículos o los países ya no coinciden con los datos.
4. **Lo que viene en los próximos diez años.** Es la lista `hitos` de `textos-por-que.mjs`. Quita lo que ya pasó y confirma que las fechas de IBM y de Chile sigan en pie.

En el mapa cada país se pinta según sus artículos: mientras más oscuro, más artículos. Los tramos están en `src/estatico/js/mundo.js` y los colores en `estilos.css` (`--tramo-0` a `--tramo-5`). Panamá lleva siempre el borde rojo, aunque un año no tenga artículos. OpenAlex le asigna un artículo en 2025 que en realidad es de Costa Rica; está corregido en `publicaciones.py`, con la explicación.

## Figuras

Los colores significan lo mismo en todo el sitio: **azul, lo que funciona o lo que ya hay; rojo, el error o el cambio**. No los uses para otra cosa. La única excepción es el logo.

- `src/plantillas/graficos.mjs` dibuja las figuras fijas, en SVG. Son las que se ven sin JavaScript, en papel y en el PDF. Ahí está también el logo.
- **El logo** es el istmo dentro de un «ket», |Panamá⟩, que es como se escribe un estado cuántico. Va en la cabecera, los iconos, la imagen para compartir y el PDF. En `logo/` está suelto, para afiches y redes: `logo.svg`, `logo-sobre-azul.svg` y `logo-perfil.png`.
- **La bandera** es un símbolo patrio: no se modifica ni se usa como parte del logo. Hoy no sale en el sitio ni en el PDF.
- Las de «Por carrera» están en `graficos-carreras.mjs`, y sus estilos en `css/carreras.css`. Lo que se mueve lo dibuja la misma escena que usa el navegador, detenida en un instante (`lienzo-svg.mjs`), así que la figura fija y la animada siempre dicen lo mismo.
- `scripts/figuras/mapa.py` genera el mapa de Panamá a partir de World Data Bank II (dominio público).
- `scripts/figuras/mundo.mjs` genera los países del mapa del mundo a partir de Natural Earth (dominio público), las regiones a las que se acerca y los nombres que se ven en cada una. Para agregar una región basta con ponerla en `VISTAS` y darle nombre en `textos-por-que.mjs`.
- `scripts/figuras/iconos.mjs` (`npm run imagenes`) hace los iconos, `img/social.png`, que es la imagen que sale al compartir el enlace, y lo que hay en `logo/`. Si cambia el logo o el nombre, vuelve a correrlo. El título y el texto que salen debajo de esa imagen son `nombre` y `descripcion`, de `sitio.mjs`; en las otras páginas, los de cada una.

## Animaciones

Cada una tiene su archivo en `src/estatico/js/`. Una página carga solo las suyas: las pide en `guiones`, al final de su plantilla.

| Archivo | Qué mueve | Dónde |
| --- | --- | --- |
| `sitio.js` | Los días que faltan para cada plazo, y los enlaces a algo que está dentro de un desplegable | todas |
| `aparecer.js` | Lo que entra al bajar: textos, listas y filas. También abre los desplegables poco a poco | todas |
| `correccion.js` | Errores y su corrección en el mapa de Panamá | portada |
| `barras.js` | Las barras de artículos, año por año | portada |
| `red.js` | El mapa de la red | portada |
| `anios.js`, `mundo.js` | Las gráficas que avanzan año por año, y el mapa del mundo | por qué cuántica |
| `carreras.js` | Las carreras, de una en una | oportunidades y por carrera |
| `esferas.js`, `toro.js`, `ruido.js`, `brazo.js` | Una figura por carrera, y la de las ideas fuera de la cuántica | oportunidades |
| `formulario.js` | Manda lo que se escribió, o arma con ello un correo | cómo empezar |
| `qubit.js` | El qubit como vector | cómo empezar |
| `cuadrado.js`, `rosca.js`, `potencias.js`, `transmon.js`, `iones.js`, `atomos.js`, `fotones.js`, `rmn.js`, `nevera.js` | Las de cada materia y las cinco computadoras cuánticas | por carrera (borrador) |

- `lienzo.js` es la base de las figuras: solo dibujan mientras están en pantalla, y todas tienen un botón para pausarlas, menos el mapa de Panamá y el código tórico, que van solos a propósito. El grosor de los puntos y las líneas del mapa está en `GROSOR`, al principio de `correccion.js`: lo usan la animación, la figura fija y la imagen para compartir. `nube.js` es lo que comparten las de «Por carrera».
- Las cuentas son de verdad. Los archivos que terminan en `-fisica.js` las hacen, y los usan tanto la animación como la figura fija.
- Si alguien pidió «menos movimiento» en su teléfono o computadora, no se mueve nada hasta que pulsa «Animar» o «Repetir», o toca el mapa de Panamá.
- Los títulos grandes (`h1`, `h2`) se quedan quietos a propósito.
- Sin JavaScript y al imprimir, todo se ve completo y quieto, con las tres carreras seguidas. Los estilos están en `estilos.css`, en «Movimiento» y en `@media print`.
- No agregues `scroll-behavior: smooth`: en Chrome rompe los saltos a las fuentes y a los temas.

## El PDF de los temas

Se hace con `npm run pdf` y queda en `src/estatico/materiales/`. Hace falta Chrome, Edge, Brave o Chromium; si no lo encuentra, dile dónde está con `CHROME=/ruta/al/programa npm run pdf`.

`temas-de-investigacion.pdf` son cuatro hojas para quien va a escoger un tema: la portada, con las materias que ayudan en cada uno, y una por carrera. No repite la página: de cada tema trae dos frases o su pregunta, los nombres técnicos con que se busca, que también le sirven a un profesor para reconocerlo, y sus referencias. No desglosa los proyectos. Cada título abre su tema en la página. Los textos están en `pdf-temas.mjs`.

En la página, su botón lo abre en el visor del navegador, en otra pestaña (`botonPdf`, en `componentes.mjs`).

Si un texto no cabe en su hoja, el programa dice en cuál y cuánto sobra. El código QR lo dibuja `scripts/pdf/qr.mjs` y lleva a la portada: si cambia la dirección del sitio, vuelve a hacer el PDF.

## Publicar

El sitio se publica en [cuanticapanama.com](https://cuanticapanama.com/). Edita `src/` y ejecuta `npm test` antes de subir un cambio. Si cambió el contenido del PDF o la dirección del sitio, ejecuta `npm run pdf` e incluye el PDF y `scripts/pdf/hechos.json` en el commit.

GitHub Actions comprueba cada solicitud de cambios y cada actualización de `main`. Con GitHub Pages configurado, publica solo `dist/` desde `main`. También puedes iniciar el flujo **Sitio de la red** desde Actions. La vista local incluye borradores que se excluyen de la publicación.

El dominio se configura en **Settings → Pages** del repositorio de la red. El generador usa `url` y `rutaBase` en `src/contenido/sitio.mjs` para los enlaces, los códigos QR, el mapa del sitio y la imagen al compartir.

Para mantener la verificación de Google Search Console, conserva `src/estatico/google6b3cf2f43b7efe43.html`. Al compilar, queda en la raíz del dominio. El mapa de las cuatro páginas se genera en [sitemap.xml](https://cuanticapanama.com/sitemap.xml).

### Direcciones anteriores

`npm run redirecciones` arma dos carpetas en `redirects/` con los enlaces de la web personal de Danesh. Solo se copian allí cuando el dominio nuevo ya funciona por HTTPS. Cada enlace conserva su página y su sección. También se mantiene la descarga directa del PDF de los temas; el resumen en PDF ya no existe y su enlace lleva a la portada. Si cambias ese documento o mueves una sección, actualiza las copias y los enlaces correspondientes en la web personal. Ningún comando de este proyecto modifica otro repositorio.

## Notas privadas

`notas/` está en `.gitignore`: se queda en esta computadora. Ahí van los contactos, los próximos pasos y los informes con que se escribió el sitio.

## Cuidados al editar

- Ninguna universidad ni institución participa todavía. Hasta que alguna lo confirme por escrito, no digas que hay convenio, alianza, aval o afiliación, y no pongas sus logotipos.
- El asesor de la tesis es siempre un profesor de la universidad del estudiante. Ustedes acompañan como asesores externos, y solo con su aprobación.
- Fuera de la cuántica no supervisan: son ideas que pueden apoyar. Está dicho en «Oportunidades para estudiantes».
- Ni la página ni el PDF explican qué pide cada universidad en una tesis, ni desglosan los proyectos: eso se conversa con cada estudiante y su profesor asesor. Solo se dice que la tesis puede ser una síntesis si la facultad lo acepta, porque no todas la aceptan.
- Cada cifra tiene su fuente. Si agregas una, agrega también de dónde sale.
- Se dice «computadora cuántica», no «máquina».
- Este repositorio es público: no guardes aquí nombres, correos ni mensajes de quienes llenan el formulario.
- Si nombras el trabajo de una persona, avísale antes. En el pie va solo el correo de la red, a propósito; los de Danesh y Marc están en la portada, en la lista de integrantes.

## Letra

[Alegreya y Alegreya Sans](https://www.huertatipografica.com/), de Juan Pablo del Peral (Huerta Tipográfica, Argentina), bajo la SIL Open Font License. Están en `src/estatico/fuentes/` con su licencia. En `scripts/pdf/letras/` están las mismas con otro formato de contornos, para que en el PDF se vean nítidas.
