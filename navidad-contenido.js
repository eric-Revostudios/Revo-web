/* Campaña de Navidad 2026 (/navidad) · TODO el texto de la página está aquí.
   Cambiar una frase = cambiarla aquí y en ningún otro sitio. Los textos son PROVISIONALES: los definitivos los
   escribe el equipo (María) y se pegan encima. Reglas: las de la skill revo-tono (de tú, sin exclamaciones, sin prometer
   resultados) y la lista de palabras de María Venegas (23-nov-2026): sin «gratis», «gana», «premio», «descuento»,
   «oferta», «promo», «3×2», «2+1» ni «la tercera» en lo que se ve.
   Criterio de María (cofundadora, 30-nov-2026; manda sobre lo anterior): SÍ se habla de salud, de terapias de última generación hasta ahora al alcance de muy pocos, de
   dirección médica, de optimización de la salud y de circuitos pensados para un objetivo de bienestar. NUNCA «un rato»,
   «parar», «una terapia más», «no hacer nada» ni nada que banalice. Sin prometer resultados médicos concretos.
   La validez («vale un año») va SOLO en las condiciones (/navidad-bases#condiciones), nunca en los textos.
   Eric, 1-dic-2026 (manda sobre lo anterior): la respuesta de la campaña es «Regálale sentirse al 100 %.» y, donde
   haya sitio, «Por dentro y por fuera.». «Su mejor versión», «Regálale salud» y «lo último en salud» no salen.
   Un poco de formato: *texto* → cursiva de la casa (Noto Serif). Nada más. */
window.NAVIDAD = {
  IDIOMA: 'es',
  OTRO_IDIOMA: { t: 'EN', lang: 'en' },

  /* ---- interruptores ---- */
  // Mandar el canal (?c=) a la Platform con cada regalo. Encendido el 20-nov-2026: la Platform confirmó que
  // /api/regalo lo admite (commit da787f7 de revo-clinical) y que uno mal formado se ignora sin romper el regalo.
  ENVIAR_CANAL: true,
  // Pedir a la Platform el nombre del partner y si su canal tiene sorteo. Sin respuesta (o sin la puerta publicada),
  // la página sigue sin sorteo y con el texto general.
  PLATFORM: 'https://revo-platform.vercel.app',
  CANALES: ['studio', 'socios', 'vecinos', 'instagram', 'ads', 'exmiembros', 'leads', 'partners', 'conserjes', 'web', 'goodfit', 'barrys', 'corehaus', 'casabarre', 'yogaone'],
  // «estudio» (María) = «studio» (QR ya impresos); «conserjes» lo crea la Platform; «web» es la propia web
  ALIAS_CANAL: { estudio: 'studio' },
  // los centros asociados: con su canal, la cabecera dice «Para la comunidad de {nombre}»
  PARTNERS: ['goodfit', 'barrys', 'corehaus', 'casabarre', 'yogaone'],
  // Solo para la maqueta: si la Platform no contesta, con ?sorteo=1 se ve el bloque del sorteo para revisarlo.
  // nombre corto de cada centro para «Tu regalo de…» (María Venegas: «Tu regalo de Barry's»)
  NOMBRES_CORTOS: { barrys: "Barry's", yogaone: 'YogaOne' },
  NOMBRES_PROVISIONALES: { goodfit: 'GoodFit', barrys: "Barry's Barcelona", corehaus: 'Corehaus', casabarre: 'Casa Barré', yogaone: 'YogaOne Aragó-Eixample', vecinos: 'Turó Park' },   // los mismos que la Platform (20-nov)

  /* ---- cabecera ---- */
  CABECERA: {
    rotulo: 'Navidad en REVO',
    titulo: '¿Qué le regalas a quien *lo tiene todo*?',
    // la respuesta de la campaña (Eric, 1-dic; antes «su mejor versión» y «Un rato para cuidarse», que ya no van en
    // ningún sitio). Debajo, dos líneas como mucho (Eric: «demasiado texto»; fuera «el club de longevidad de Turó Park»)
    respuesta: 'Regálale *sentirse al 100 %*.',
    entrada: 'Por dentro y por fuera. Con terapias de última generación y dirección médica.',
    boton: 'Elegir una experiencia',
    test: 'Encuentra su regalo en 2 minutos',
    // en el estudio y en los centros el test va primero (María, 30-nov): estos dos son entonces los botones
    botonTest: 'Encuentra su regalo en 2 minutos',
    botonVer: 'Ver las seis experiencias',
    // con canal de partner: se añade debajo del titular. {nombre} = nombre del partner
    partner: 'Para la comunidad de {nombre}.'
  },

  /* ---- la oferta «dos y una de regalo»: la MANDA LA PLATFORM (20-nov-2026) ----
     GET /api/campana/canal (con o sin ?c=) trae `oferta: { activa, modo: 'elegir' | 'lista', experiencias: [ids],
     valido_desde, valido_hasta }` y `campana: { desde, hasta }`. La oferta solo se ve si `oferta.activa` es true;
     si es false, si no viene el campo o si la Platform no contesta, no sale NI UNA palabra (ni la franja, ni la línea
     del resultado del test, ni la pregunta frecuente, ni su frase en la de la validez). Se enciende y se apaga desde la Platform (Regalos → Canales).
     Para revisarla sin encenderla: ?oferta=elegir o ?oferta=lista (solo en este navegador, no cambia nada para nadie).
     {cuando} = «de enero a marzo de 2027», sacado de valido_desde / valido_hasta; {exp} = la experiencia o
     experiencias de la lista. Nunca «3×2», «2+1», «oferta» ni «descuento». */
  // La experiencia de más es PARA QUIEN REGALA y no se puede regalar a otra persona (María, cofundadora, 30-nov-2026):
  // «Queremos premiar a quien regala salud: no es una promoción, es un regalo nuestro, desde el corazón. Si tú regalas
  // salud, te la regalamos a ti también». Se cuenta como un regalo nuestro, nunca como una promoción. «Vale un año» va
  // SOLO en las condiciones (/navidad-bases#condiciones). No se enseña con el canal `leads`.
  // Cómo llega de verdad (Platform, docs/regalos.md): cuentan las compras pagadas de la misma persona (mismo email) y la
  // elige ella en su página, a la que llega al pagar. Nadie se la manda: no escribir «te llega sola».
  OFERTA: {
    hastaDefecto: '5 de enero',
    cuandoDefecto: 'de enero a marzo de 2027',
    cuando: 'de {mesDesde} a {mesHasta} de {anio}',
    o: ' o ',
    duda: '¿Cómo funciona la experiencia para ti?',
    // respuesta en párrafos cortos; al final, el enlace de WhatsApp para quien usó otro email
    dudaElegir: [
      'Si regalas dos experiencias hasta el {hasta}, hay una para ti, de nuestra parte. Usa el mismo email en las dos: así sabemos que son tuyas.',
      'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo: ahí está la tuya. Eliges cuál, de un valor igual o menor que la más económica de las dos.',
      'Es para ti: no se puede regalar a otra persona. Si en una compra pusiste otro email, escríbenos y lo resolvemos.'
    ],
    dudaLista: [
      'Si regalas dos experiencias hasta el {hasta}, hay una para ti, de nuestra parte. Usa el mismo email en las dos: así sabemos que son tuyas.',
      'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo: ahí está la tuya. Es {exp} o, si cuesta más que la más económica de las dos, otra de un valor igual o menor.',
      'Es para ti: no se puede regalar a otra persona. Si en una compra pusiste otro email, escríbenos y lo resolvemos.'
    ],
    dudaBoton: 'Escríbenos por WhatsApp',
    dudaWa: 'Hola, he regalado dos experiencias con emails distintos y quería que contaran juntas. ¿Me ayudáis?',
    // el bloque grande, después de las seis experiencias
    bloque: {
      titulo: 'Si regalas salud, *te la regalamos a ti*.',
      entrada: 'Por cada dos experiencias que regales, hay una para ti, de nuestra parte. No es una promoción: es nuestra forma de darte las gracias por regalar salud.',
      pasosElegir: [
        ['Regala dos experiencias', 'El mismo día o en días distintos, hasta el {hasta}. Usa el mismo email en las dos.'],
        ['La tuya te espera', 'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo. Ahí está.'],
        ['Elige la tuya', 'La que quieras, de un valor igual o menor que la más económica de las dos. Es solo para ti.']
      ],
      pasosLista: [
        ['Regala dos experiencias', 'El mismo día o en días distintos, hasta el {hasta}. Usa el mismo email en las dos.'],
        ['La tuya te espera', 'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo. Ahí está.'],
        ['Es para ti', 'Es {exp} o, si cuesta más que la más económica de las dos, otra de un valor igual o menor. Es solo para ti.']
      ],
      condiciones: 'Condiciones',
      boton: 'Elegir las experiencias'
    },
    // la línea del resultado del test
    test: 'Y si regalas dos, hay una para ti, de nuestra parte: nuestra forma de darte las gracias por regalar salud.',
    // MIEMBROS (Eric, 1-dic-2026): ellos ya tienen acceso a todo, así que la de más es «para ti o para quien quieras».
    // Cuenta como miembro quien tiene una membresía en vigor. Lo de cada canal pisa lo de arriba (navidad.js,
    // ofertaTextos): `socios` (newsletters de miembros) dice solo la versión de miembros; `studio` (el material del
    // estudio, que leen miembros y no miembros) dice las dos. El resto, solo para quien compra.
    porCanal: {
      socios: {
        duda: '¿Cómo funciona la experiencia de más?',
        dudaElegir: [
          'Si regalas dos experiencias hasta el {hasta}, hay una más de nuestra parte. Usa el mismo email en las dos: así sabemos que son tuyas.',
          'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo: ahí aparece la de más. Eliges cuál, de un valor igual o menor que la más económica de las dos.',
          'Como eres miembro, es para ti o para quien quieras. Si en una compra pusiste otro email, escríbenos y lo resolvemos.'
        ],
        dudaLista: [
          'Si regalas dos experiencias hasta el {hasta}, hay una más de nuestra parte. Usa el mismo email en las dos: así sabemos que son tuyas.',
          'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo: ahí aparece la de más. Es {exp} o, si cuesta más que la más económica de las dos, otra de un valor igual o menor.',
          'Como eres miembro, es para ti o para quien quieras. Si en una compra pusiste otro email, escríbenos y lo resolvemos.'
        ],
        bloque: {
          titulo: 'Si regalas dos, hay una más *de nuestra parte*.',
          entrada: 'Por cada dos experiencias que regales, hay una más de nuestra parte, para ti o para quien quieras. Es nuestra forma de darte las gracias por regalar salud.',
          pasosElegir: [
            ['Regala dos experiencias', 'El mismo día o en días distintos, hasta el {hasta}. Usa el mismo email en las dos.'],
            ['Verás que hay una más', 'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo. Aparece ahí.'],
            ['Elige cuál y para quién', 'De un valor igual o menor que la más económica de las dos. Para ti o para quien quieras.']
          ],
          pasosLista: [
            ['Regala dos experiencias', 'El mismo día o en días distintos, hasta el {hasta}. Usa el mismo email en las dos.'],
            ['Verás que hay una más', 'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo. Aparece ahí.'],
            ['Elige para quién', 'Es {exp} o, si cuesta más que la más económica de las dos, otra de un valor igual o menor. Para ti o para quien quieras.']
          ]
        },
        test: 'Y si regalas dos, hay una más de nuestra parte, para ti o para quien quieras.'
      },
      studio: {
        dudaElegir: [
          'Si regalas dos experiencias hasta el {hasta}, hay una para ti, de nuestra parte. Usa el mismo email en las dos: así sabemos que son tuyas.',
          'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo: ahí está la tuya. Eliges cuál, de un valor igual o menor que la más económica de las dos.',
          'Es para ti. Si eres miembro de REVO, también puedes regalarla a quien quieras. Si en una compra pusiste otro email, escríbenos y lo resolvemos.'
        ],
        dudaLista: [
          'Si regalas dos experiencias hasta el {hasta}, hay una para ti, de nuestra parte. Usa el mismo email en las dos: así sabemos que son tuyas.',
          'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo: ahí está la tuya. Es {exp} o, si cuesta más que la más económica de las dos, otra de un valor igual o menor.',
          'Es para ti. Si eres miembro de REVO, también puedes regalarla a quien quieras. Si en una compra pusiste otro email, escríbenos y lo resolvemos.'
        ],
        bloque: {
          entrada: 'Por cada dos experiencias que regales, hay una para ti, de nuestra parte. Y si eres miembro de REVO, también puedes regalarla a quien quieras.',
          pasosElegir: [
            ['Regala dos experiencias', 'El mismo día o en días distintos, hasta el {hasta}. Usa el mismo email en las dos.'],
            ['La tuya te espera', 'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo. Ahí está.'],
            ['Elige la tuya', 'De un valor igual o menor que la más económica de las dos. Es para ti; si eres miembro, también para quien quieras.']
          ],
          pasosLista: [
            ['Regala dos experiencias', 'El mismo día o en días distintos, hasta el {hasta}. Usa el mismo email en las dos.'],
            ['La tuya te espera', 'Al pagar la segunda, pulsa «Recogerlo» y entra en la página de tu regalo. Ahí está.'],
            ['Es para ti', 'Es {exp} o, si cuesta más que la más económica de las dos, otra de un valor igual o menor. Si eres miembro, también para quien quieras.']
          ]
        },
        test: 'Y si regalas dos, hay una para ti, de nuestra parte. Si eres miembro de REVO, también puedes regalarla.'
      }
    }
  },
  MESES: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  FECHA: '{dia} de {mes}',

  /* ---- qué es REVO. Reescrito con el criterio de María (cofundadora, 30-nov-2026): terapias de última generación hasta
     ahora al alcance de muy pocos, dirección médica, optimización de la salud. No sale con el canal `studio` (quien está
     en el estudio ya sabe qué es REVO). *texto* → cursiva de la casa. ---- */
  QUE_ES: {
    rotulo: 'Qué es REVO',
    titulo: 'REVO es un club de longevidad en Turó Park.',
    texto: 'Reunimos terapias de última generación que hasta ahora estaban al alcance de muy pocos. Nuestro equipo médico las combina en circuitos, cada uno pensado para un objetivo de bienestar.'
  },

  /* ---- las seis experiencias ----
     Precio, enlace de Momence y textos: los mismos que experiencias.html (20-nov-2026). Si cambian allí, aquí también.
     `id` es el que usa la página del regalo de la Platform (/regalo/demo?e=…). */
  // María Venegas y Eric (27-nov): «Seis experiencias para regalar» y, en cada una, para quién es (`corto`, en cursiva;
  // también en la pantalla tras apuntarse al sorteo). 30-nov (María, cofundadora): una experiencia es un circuito de
  // terapias de última generación pensado para un objetivo de bienestar, y así se dice.
  EXPERIENCIAS_TITULO: 'Seis experiencias *para regalar*.',
  EXPERIENCIAS_ENTRADA: 'Cada una es un circuito de terapias de última generación, pensado para un objetivo de bienestar. Elige según a quién se la regalas.',
  EXPERIENCIAS: [
    { id: 'glow', nombre: 'Glow', precio: 140, dur: '1 h 50 min', foto: 'nv-glow.webp', pos: '50% 30%',
      corto: 'Para quien quiere verse y sentirse mejor.',
      lema: 'Luz, frío y un masaje drenante, para cuidarse por dentro y por fuera.',
      pasos: ['Campo electromagnético', 'Máscara de luz roja', 'Crioterapia de cuerpo entero', 'Masaje drenante y moldeador'],
      url: 'https://momence.com/REVO-Studios/product/Glow-Experience/498606' },
    { id: 'sports', nombre: 'Sports Performance', precio: 140, dur: '1 h 30 min', foto: 'nv-sports.webp', pos: '50% 40%',
      corto: 'Para quien no deja de entrenar.',
      lema: 'Oxígeno, frío y compresión, para rendir y recuperarse mejor.',
      pasos: ['Cámara hiperbárica', 'Crioterapia de cuerpo entero', 'Presoterapia'],
      url: 'https://momence.com/REVO-Studios/product/Sports-Performance-Experience/498608' },
    { id: 'sleep_stress', nombre: 'Sleep & Stress', precio: 140, dur: '1 h', foto: 'nv-sleep.webp', pos: '40% 45%',
      corto: 'Para quien no para nunca.',
      lema: 'Frío, luz, campos electromagnéticos y sonido, pensados para el sueño y el estrés.',
      pasos: ['Crioterapia de cuerpo entero', 'Cama de luz roja', 'Campo electromagnético', 'Neuroestimulación'],
      url: 'https://momence.com/REVO-Studios/product/Sleep-and-Stress-Experience/498614' },
    { id: 'longevity', nombre: 'Longevity', precio: 160, dur: '1 h 50 min', foto: 'nv-longevity.webp', pos: '50% 35%',
      corto: 'Para quien piensa en los próximos veinte años.',
      lema: 'La más completa, para el cuerpo y la cabeza.',
      pasos: ['Campo electromagnético', 'Neuroestimulación', 'Cámara hiperbárica', 'Cama de luz roja'],
      url: 'https://momence.com/REVO-Studios/product/Longevity-Experience/498612' },
    { id: 'cognitiva', nombre: 'Performance Cognitiva', precio: 140, dur: '1 h 40 min', foto: 'nv-cognitiva.webp', pos: '50% 35%',
      corto: 'Para quien vive con la cabeza a mil.',
      lema: 'Oxígeno, luz y sonido, pensados para la cabeza.',
      pasos: ['Cámara hiperbárica', 'Cama de luz roja', 'Neuroestimulación'],
      url: 'https://momence.com/REVO-Studios/product/Performance-Cognitiva-Experience/498616' },
    { id: 'massage_plus', nombre: 'Massage +', precio: 110, dur: '1 h 30 min', foto: 'nv-massage.webp', pos: '50% 50%',
      corto: 'Para quien cuida de todos, menos de sí.',
      lema: 'Su masaje, potenciado con una terapia de última generación.',
      pasos: ['Masaje a elegir', 'Terapia de última generación, a elegir'],
      url: 'https://momence.com/REVO-Studios/product/Massage-Experience/498613' }
  ],
  BOTON_REGALAR: 'Regalar',
  VER_REGALO: 'Ver cómo lo recibe',

  /* ---- «Encuentra su regalo» · tercera versión (20-nov-2026) ----
     Eric: «sigue siendo muy sencillo; ha de ser una experiencia el responder». Pensado desde cero:
     · Se abre a pantalla completa, una pantalla por paso, con foto y transiciones lentas (como una historia).
     · Lo primero es su nombre: desde ahí todo habla de esa persona («Un día cualquiera, Carmen…»).
     · Pasos: su nombre (y quién es para ti) → su día a día (fotos) → la sensación que le regalarías → cómo se lo das
       → «Preparando el regalo de Carmen» → la tarjeta se descubre → por qué, su sesión, dedicatoria y «Regalar».
     · Decide la sensación; el día a día da la segunda opción (para la tercera de regalo); el «cómo» rellena el
       formato en la ventana «Regalar». Sin datos de salud. El nombre y la dedicatoria NO salen del navegador.
     · {nombre} = lo que escriba la persona; sin nombre, se usa la versión `sin` de cada frase.
     · Se abre directo con /navidad#test (anuncios «con test»). */
  TEST: {
    // el bloque en la página
    rotulo: '¿No sabes cuál?',
    titulo: 'Te ayudamos a encontrar *su regalo*.',
    entrada: 'Dinos cómo es esa persona y te decimos qué experiencia le encaja: el circuito de terapias de última generación pensado para lo que necesita. Y te enseñamos cómo lo recibe.',
    empezar: 'Empezar',
    duracion: 'En 2 minutos',
    foto: 'gift-bag.webp',
    // dentro
    cerrar: 'Cerrar', atras: 'Atrás', seguir: 'Continuar',
    // María (30-nov): que se vea al principio o al final qué se regala. Aquí, y en el resultado (`circuito` de REGALO)
    intro: { foto: 'navidad-calma.webp', ojo: 'Encuentra su regalo', titulo: 'Piensa en esa persona *que lo tiene todo*.', texto: 'Cuatro preguntas sobre quien lo recibe. Al final te decimos qué experiencia le encaja y te enseñamos cómo lo recibe.', boton: 'Empezar' },
    nombre: {
      ojo: '01 · Quién es', titulo: '¿Cómo se llama?', placeholder: 'Su nombre', ayuda: 'Lo ponemos en su tarjeta. Solo lo ves tú.',
      relacion: 'Y para ti es…',
      relaciones: [ { t: 'mi pareja' }, { t: 'mi madre' }, { t: 'mi padre' }, { t: 'una amiga' }, { t: 'un amigo' }, { t: 'familia' }, { t: 'del trabajo', formal: true } ],
      sinNombre: 'Prefiero no ponerlo'
    },
    dia: {
      ojo: '02 · Su día a día', ayuda: 'Elige todas las que encajen.', falta: 'Marca al menos una.', y: ' y ', titulo: 'Un día cualquiera, *{nombre}*…', sin: 'Un día cualquiera, esa persona…',
      opciones: [
        // `ico`: el dibujo de línea de cada opción (navidad-test.js, ICONOS). Sin fotos (Eric, 23-nov)
        { t: 'va a mil y le cuesta parar', ico: 'mil', da: 'cognitiva', porque: 'va a mil y le cuesta parar' },
        { t: 'entrena o hace deporte', ico: 'entrena', da: 'sports', porque: 'entrena y le pide mucho al cuerpo' },
        { t: 'cuida de todos, menos de sí', ico: 'cuida', da: 'massage_plus', porque: 'cuida de todos, menos de sí' },
        { t: 'lo mide todo: reloj, analíticas, suplementos', ico: 'mide', da: 'longevity', porque: 'se cuida y le gusta medirlo todo' },
        { t: 'disfruta cuidándose, también por fuera', ico: 'brillo', da: 'glow', porque: 'disfruta cuidándose, también por fuera' },
        { t: 'no desconecta cuando acaba el día', ico: 'luna', da: 'sleep_stress', porque: 'no desconecta cuando acaba el día' }
      ]
    },
    deseo: {
      ojo: '03 · Lo que le regalarías', titulo: 'Si pudieras regalarle a *{nombre}* una sensación…', sin: 'Si pudieras regalarle una sensación…',
      opciones: [
        { t: 'Energía', d: 'recargar el cuerpo y la cabeza', ico: 'energia', da: 'longevity' },
        { t: 'Calma', d: 'bajar revoluciones y desconectar', ico: 'calma', da: 'sleep_stress' },
        { t: 'Claridad', d: 'la cabeza clara y en orden', ico: 'claridad', da: 'cognitiva' },
        { t: 'Fuerza', d: 'cuidar el cuerpo con el que entrena', ico: 'fuerza', da: 'sports' },
        { t: 'Luz', d: 'cuidarse por dentro y por fuera', ico: 'luz', da: 'glow' },
        { t: 'Cuidado', d: 'dejarse cuidar de verdad', ico: 'cuidado', da: 'massage_plus' }
      ]
    },
    como: {
      // Eric (1-dic): nombres con más categoría, y que se vea cómo es cada forma sin estropear la sorpresa del final:
      // aquí, el sobre cerrado y la invitación sin abrir (`vista`); al final se abren con su nombre.
      ojo: '04 · Cómo se lo das', titulo: '¿Cómo quieres dárselo?',
      opciones: [
        { t: 'Tarjeta escrita a mano', d: 'En su sobre negro, con su nombre escrito a mano. La recoges en el estudio.', formato: 'impreso', vista: '/assets/navidad-sobre/cerrado-3.webp' },
        { t: 'Invitación digital', d: 'Una página solo para su regalo, con tu dedicatoria. Se la envías el día que elijas.', formato: 'digital', vista: '/assets/navidad-regalo.webp' }
      ]
    },
    preparando: { titulo: 'Preparando el regalo de *{nombre}*…', sin: 'Preparando su regalo…', lineas: ['Su día a día', 'Lo que le regalarías', 'Cómo se lo das'] },
    // el resultado
    res: {
      ojo: 'Su regalo',
      recibe: 'Así lo recibirá',
      recibeNotaImpreso: 'La tarjeta que recoges en el estudio, con su nombre y la experiencia escritos a mano.',
      recibeNota: 'Es la página real que le llega, con un ejemplo. La suya llevará su nombre y tu dedicatoria.',
      unRegaloPara: 'Un regalo para',
      sinNombre: 'ti',
      porQue: 'Por qué a *{nombre}*', porQueSin: 'Por qué le encaja', esaPersona: 'Esa persona',
      // «Carmen va a mil y le cuesta parar. Le regalarías descanso: …»
      frase: '{Nombre} {porque}. Le regalarías {sensacion}: {motivo}',
      fraseSin: 'Esa persona {porque}. Le regalarías {sensacion}: {motivo}',
      sesion: 'Su sesión',
      dedicatoria: 'Tu dedicatoria', dedicatoriaAyuda: 'Te proponemos una. Cámbiala como quieras.',
      boton: 'Regalar a {nombre}', botonSin: 'Regalar {exp}',
      formatoImpreso: 'Tarjeta escrita a mano',
      formatoDigital: 'Invitación digital',
      otra: 'Para completar el regalo',
      otraBoton: 'Regalar también {exp}',
      compartir: '¿Lo regaláis entre varios?', compartirBoton: 'Compártelo por WhatsApp',
      compartirSin: 'esta persona',
      compartirTexto: 'He pensado en regalarle a {nombre} la experiencia {exp} de REVO ({precio} €). ¿Te sumas? https://www.revostudios.eu/navidad#exp-{id}',
      deNuevo: 'Empezar de nuevo', verTodas: 'Ver todas las experiencias'
    }
  },
  // Para cada experiencia, lo que se cuenta en el resultado. Cifras: solo las de revo-tono (datos.md).
  REGALO: {
    glow: {
      sensacion: 'luz',
      circuito: 'Cuatro terapias de última generación, encadenadas para que se vea y se sienta mejor.',
      titular: 'Casi dos horas para cuidarse por dentro y por fuera.',
      motivo: 'Glow encadena cuatro terapias, con luz roja para la piel y un masaje drenante y moldeador.',
      dedicatoria: 'Para que se te vea la luz que tienes.',
      pasos: [
        ['Campos electromagnéticos', 'Dejan las células más receptivas a los estímulos que vienen después: por eso abren el circuito.'],
        ['Máscara de luz roja', 'Luz roja e infrarroja en la cara. Estimula el colágeno y la elastina.'],
        ['Crioterapia de cuerpo entero', 'De 2 a 3 minutos a −130 °C. Activa la microcirculación, y por eso va justo antes del masaje.'],
        ['Masaje drenante y moldeador', 'Intenso, con manos y aparatología. Se sale con sensación de ligereza.']
      ],
      otra: 'massage_plus' },
    sports: {
      sensacion: 'fuerza',
      circuito: 'Tres terapias de última generación, encadenadas para el cuerpo con el que entrena.',
      titular: 'El circuito de quienes entrenan en serio.',
      motivo: 'Sports Performance encadena oxígeno, frío y compresión en una hora y media.',
      dedicatoria: 'Para ti, que entrenas en serio.',
      pasos: [
        ['Cámara hiperbárica', 'Oxígeno al 98 % a 1,5 atmósferas: hasta diez veces más oxígeno en los tejidos.'],
        ['Crioterapia de cuerpo entero', 'De 2 a 3 minutos a −130 °C: un estímulo breve al que el cuerpo responde con fuerza.'],
        ['Presoterapia', 'Botas de compresión por aire, de los pies a la cadera. Se sale con las piernas ligeras.']
      ],
      otra: 'longevity' },
    sleep_stress: {
      sensacion: 'calma',
      circuito: 'Cuatro terapias de última generación, encadenadas para bajar revoluciones.',
      titular: 'Una hora para bajar revoluciones.',
      motivo: 'Sleep & Stress es una hora para bajar revoluciones y desconectar, con frío, luz, campos electromagnéticos y sonido.',
      dedicatoria: 'Una hora para ti. Sin teléfono y sin prisa.',
      pasos: [
        ['Crioterapia de cuerpo entero', 'De 2 a 3 minutos a −130 °C: un estímulo breve al que el cuerpo responde con fuerza.'],
        ['Cama de luz roja', '10 minutos bajo 43.000 LEDs de luz roja e infrarroja, sin nada que hacer.'],
        ['Campos electromagnéticos', 'La magnetoterapia de los fisioterapeutas, en todo el cuerpo.'],
        ['Neuroestimulación', 'Sonido binaural y luz, para dejar la cabeza en calma.']
      ],
      otra: 'massage_plus' },
    longevity: {
      sensacion: 'energía',
      circuito: 'Cuatro terapias de última generación, encadenadas para el cuerpo y la cabeza.',
      titular: 'La más completa, para el cuerpo y la cabeza.',
      motivo: 'Longevity reúne campos electromagnéticos, sonido, oxígeno y luz en casi dos horas.',
      dedicatoria: 'Para empezar el año al 100 %.',
      pasos: [
        ['Campos electromagnéticos', 'Dejan las células más receptivas a los estímulos que vienen después: por eso abren el circuito.'],
        ['Neuroestimulación', 'Sonido binaural y luz, para dejar la cabeza en calma.'],
        ['Cámara hiperbárica', 'Oxígeno al 98 % a 1,5 atmósferas: hasta diez veces más oxígeno en los tejidos.'],
        ['Cama de luz roja', '10 minutos bajo 43.000 LEDs. Activa la mitocondria, la central de energía de cada célula.']
      ],
      otra: 'cognitiva' },
    cognitiva: {
      sensacion: 'claridad',
      circuito: 'Tres terapias de última generación, encadenadas para una cabeza clara.',
      titular: 'Oxígeno, luz y sonido, pensados para la cabeza.',
      motivo: 'Performance Cognitiva junta oxígeno, luz y sonido, pensados para la cabeza.',
      dedicatoria: 'Para ti y para esa cabeza que va a mil.',
      pasos: [
        ['Cámara hiperbárica', 'Oxígeno al 98 % a 1,5 atmósferas: hasta diez veces más oxígeno en los tejidos.'],
        ['Cama de luz roja', '10 minutos bajo 43.000 LEDs de luz roja e infrarroja. Activa la mitocondria.'],
        ['Neuroestimulación', 'Sonido binaural y luz, en el modo de foco.']
      ],
      otra: 'sleep_stress' },
    massage_plus: {
      sensacion: 'cuidado',
      circuito: 'Su masaje, elevado con una terapia de última generación.',
      titular: 'Una hora y media en la que solo tiene que dejarse cuidar.',
      motivo: 'Massage + es un masaje a su medida, potenciado con una terapia de última generación.',
      dedicatoria: 'Esto es solo para ti. Te lo mereces.',
      pasos: [
        ['Un masaje a elegir', 'Deportivo, relajante, moldeador o facial.'],
        ['Una terapia de última generación, a elegir', 'Crioterapia, luz roja, presoterapia, campos electromagnéticos o neuroestimulación.']
      ],
      otra: 'sleep_stress' }
  },
  // la dedicatoria para alguien del trabajo, más sobria
  DEDICATORIA_FORMAL: 'Gracias por este año. Que lo disfrutes.',

  /* ---- cómo se entrega: REVO no le envía nada a quien lo recibe; lo hace quien compra, cuando quiere (Eric, 26-nov) ---- */
  RECIBE: {
    rotulo: 'Cómo se entrega',
    titulo: 'Elige cómo y *cuándo* se lo entregas.',
    // Desde el 26-nov (tarde) las dos se mueven: la digital es un vídeo de la página del regalo (assets/navidad-regalo.mp4) y la
    // impresa, el sobre dibujado de navidad-sobre.js; `foto` solo se usa si ese fichero no carga.
    // La foto de la impresa se cambia sustituyendo material-navidad/tarjeta-impresa.webp (vertical 4:5, 1080 × 1350): esa
    // carpeta no se guarda en caché. Desde el 26-nov es la bolsa de regalo de REVO (la de la portada, Eric). Si se cambia, se cambia también su `alt`.
    digital: { alt: 'La página de su regalo, en el móvil: de parte de quién, la experiencia y su recorrido.', t: 'Invitación digital', d: 'Al pagar tienes su regalo listo, con su nombre y tu dedicatoria. Se lo mandas tú, por WhatsApp o por correo, el día que quieras: esta tarde, en Nochebuena o en Reyes.', boton: 'Ver un ejemplo' },
    impreso: { t: 'Tarjeta escrita a mano', d: 'En su sobre negro, con su nombre escrito a mano. La recoges en el estudio, en Turó Park, para dársela en persona.', foto: '/material-navidad/tarjeta-impresa.webp', alt: 'El sobre negro de REVO se abre y sale la tarjeta, con el nombre y la experiencia escritos a mano.', boton: 'Cómo llegar' },
    // la página real de la Platform (ejemplo con la experiencia que se elija)
    demo: 'https://www.revostudios.eu/regalo/demo?e='
  },

  /* ---- sorteo (solo canales que lo tienen) ---- */
  // Fórmulas aprobadas por María (23-nov-2026): no se dice «sorteo», «premio» ni «gana» (en las bases sí).
  SORTEO: {
    rotulo: 'Para apuntarse',
    titulo: 'Este diciembre, una experiencia REVO espera a alguien de *{nombre}*.',
    // canales que no son un centro: su propia frase
    titulo_canal: { vecinos: 'Esta Navidad, una experiencia REVO es para un vecino o vecina de *Turó Park*.', socios: 'Este diciembre, una experiencia REVO espera a alguien de *REVO*.' },
    // textos de María Venegas (27-nov). {hasta} = «18 de diciembre»; {diaNum} = 19
    entrada: 'Tu participación te está esperando. Solo necesitamos tu nombre y tu correo.',
    premio: 'La persona elegida escoge una de las seis experiencias del estudio, en Turó Park. Tienes hasta el {hasta}; el {diaNum} elegimos y le escribimos.',
    // las dos tarjetas de la portada (solo en los canales con sorteo). {quien}: «vecino» o el nombre corto del centro
    tarjeta: 'Tu regalo de {quien}', tarjetaTexto: 'Tienes una participación en el sorteo de una experiencia REVO.', quienVecinos: 'vecino',
    tarjetaOferta: 'Si regalas dos experiencias, hay una para ti, de nuestra parte.', tarjetaOfertaPie: 'Desde {precio} €',
    // tras apuntarse
    hechoVecinos: 'Ya estás dentro. Suerte, vecino o vecina.', hechoOtros: 'Ya estás dentro. Suerte.',
    mientras: 'Y mientras tanto…', pregunta: '¿Qué le regalas a quien *lo tiene todo*?',
    tresExp: ['sleep_stress', 'glow', 'massage_plus'], verTodas: 'Ver las seis experiencias',
    enMano: '¿Prefieres darlo en mano? Recoge la tarjeta en el estudio, a un paso de casa.',
    legal: 'Sin compra necesaria. Mayores de 18 años. Bases en revostudios.eu/navidad-bases.',
    abre: 'Las inscripciones abren el {desde}.',
    // plazo (Eric puede cambiarlo hasta el 25-nov). Si la Platform manda sorteo.desde / hasta / abierto, manda ella.
    DESDE: '2026-11-26', HASTA: '2026-12-18', DIA: '2026-12-19',
    acepto: 'Al apuntarte aceptas las {bases} y nuestra {privacidad}.', privacidad: 'política de privacidad',
    enlaceBases: '/navidad-bases', enlacePrivacidad: '/privacidad.html',
    nombre: 'Nombre', email: 'Email', telefono: 'Teléfono', opcional: 'opcional',
    novedades: 'Quiero recibir novedades de REVO. Puedes darte de baja cuando quieras.',
    boton: 'Activar mi participación',
    hecho: 'Ya estás dentro. Te escribimos si es para ti.',
    error: 'No hemos podido apuntarte. Inténtalo de nuevo en un momento.',
    errores: {
      datos: 'Revisa el nombre y el email: alguno no está bien escrito.',
      canal: 'Las inscripciones ya no están abiertas.',
      fechas: 'Las inscripciones ya se han cerrado. Gracias por tu interés.',
      demasiados: 'Demasiados intentos seguidos. Prueba de nuevo en unos minutos.'
    },
    bases: 'bases'
  },

  /* ---- preguntas frecuentes (solo lo que ya dice la web o la página del regalo) ---- */
  DUDAS_TITULO: 'Antes de *regalar*',
  DUDAS: [
    // la validez va SOLO en las condiciones (María, 30-nov): aquí, el enlace (`enlace`: [texto, dirección])
    ['¿Tiene fecha para usarla?', 'Sí, y es amplia. Está en las condiciones del regalo.', ['Leer las condiciones', '/navidad-bases#condiciones']],
    ['¿Cómo reserva su sesión?', 'Por WhatsApp o por teléfono, cuando le vaya bien. Le ayudamos a encontrar el día.'],
    ['¿Cuándo le llega?', 'Cuando tú quieras. Al pagar tienes su regalo listo y se lo envías tú, el día que elijas.'],
    ['¿Puedo darlo en mano?', 'Sí. Elige «Impreso» al regalar y recoge la tarjeta en el estudio, en Turó Park.']
  ],

  /* ---- pie ---- */
  PIE: { dir: 'REVO Studios · Carrer de Ferran Agulló, 24 · Turó Park, Barcelona', legal: [['Aviso legal', '/aviso-legal.html'], ['Privacidad', '/privacidad.html'], ['Cookies', '/cookies.html']] },

  /* ---- cierre ---- */
  CIERRE: { titulo: '¿Prefieres que te ayudemos a elegir?', boton: 'Escríbenos por WhatsApp', wa: 'Hola, quiero regalar una experiencia de REVO por Navidad. ¿Me ayudáis a elegir?' }
};
