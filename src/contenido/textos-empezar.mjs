// Textos de la página «Cómo empezar». El material y el colegio están en recursos.mjs.

export const textosEmpezar = {
  titulo: 'Cómo empezar a investigar desde Panamá',
  descripcion:
    'Para estudiantes panameños que quieren investigar en computación e información cuántica: un formulario para contarnos de ti y material gratuito para empezar a estudiar.',

  cuentanos: {
    titulo: 'Cuéntanos de ti',
    texto: [
      'Puedes contactarte con nosotros: cuéntanos acerca de tus intereses y nosotros te podemos orientar.',
      'También somos estudiantes, así que vemos cada caso según el tiempo que tengamos.',
    ],
    externo: 'Llenar el formulario', // el botón, si `formulario` lleva una dirección en sitio.mjs
    // Lo que se lee si el navegador no tiene JavaScript
    sin: 'Escríbenos con tu nombre completo, tu universidad, tu carrera y lo que te interesa. Si quieres, adjunta tu currículum en PDF.',
    // Lo que lleva `opciones` se contesta eligiendo una; con `otra` sale una casilla para escribir `cual`.
    campos: {
      nombre: { nombre: 'Nombre completo' },
      email: { nombre: 'Correo electrónico' }, // solo se pide con el envío directo
      universidad: { nombre: 'Universidad donde estudias o estudiaste', opciones: ['Universidad de Panamá', 'Universidad Tecnológica de Panamá'], otra: 'Otra', cual: '¿Cuál?' },
      carrera: { nombre: 'Carrera', opciones: ['Física', 'Matemática', 'Ingeniería'], otra: 'Otra', cual: '¿Cuál?' },
      interes: { nombre: '¿Qué te interesa?', pista: 'Un tema de tesis, una materia que te gustó o una pregunta.' },
    },
    // El envío directo, que se enciende con `clave` en contacto.mjs
    directo: {
      aviso: 'Tu mensaje nos llega por Web3Forms, que guarda una copia. Si quieres, manda también tu currículum en PDF a', // sigue el correo de la red
      enviar: 'Enviar',
      enviando: 'Enviando…',
      enviado: 'Enviado. Te vamos a responder a', // sigue el correo de la persona
      falla: 'No se pudo enviar. Mándalo desde tu correo a', // sigue el correo de la red, con el mensaje ya escrito
    },
    // Sin él, el botón abre el correo de la persona
    curriculum: 'Al enviar se abre tu correo con el mensaje listo. Si quieres, adjunta tu currículum en PDF antes de mandarlo.',
    enviar: { correo: 'Enviar por correo', copiar: 'Copiar el mensaje' },
    listo: '¿No se abrió? Copia el mensaje y mándalo a',
    copiado: 'Copiado.',
    // Cómo empieza el mensaje
    saludo: 'Hola. Quiero saber más de la Red Panameña de Computación e Información Cuántica.',
  },

  recursos: {
    titulo: 'Para estudiar por tu cuenta',
    texto: ['Para empezar en información cuántica basta el álgebra lineal: vectores, matrices y valores propios. Saber de mecánica cuántica es recomendable, pero no obligatorio.'],
    qubit: {
      titulo: 'Un qubit es un vector',
      descripcion: 'A la izquierda, una flecha de largo uno entre dos ejes, llamados 0 y 1, con sus dos componentes marcadas. A la derecha, el resultado de medir cien veces: la parte de ceros y la de unos se acercan al cuadrado de cada componente.',
      rotulos: ['El estado', 'Cien medidas'],
      leyenda: 'Al medir un qubit sale 0 o 1. La probabilidad de cada uno es el cuadrado de la componente de la flecha en ese eje. Las rayas marcan esa predicción; cada punto es una medida, con el qubit preparado otra vez.',
      control: 'Mueve la flecha',
      salio: ['Salió 0', 'Salió 1'],
    },
  },

  colegio: {
    titulo: 'Si todavía estás en el colegio',
    texto: ['No hace falta saber qué vas a estudiar. Si te gusta resolver problemas, empieza por aquí. Y si eres docente y quieres que hablemos con tu grupo, <a href="#contacto">escríbenos</a>.'],
  },
};
