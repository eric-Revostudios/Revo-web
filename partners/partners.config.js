/* ============================================================================
   REVO · CENTROS ASOCIADOS — ARCHIVO ÚNICO DE CONFIGURACIÓN
   ----------------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar cada mes.
   No hace falta saber programar. Solo cambiar el texto que va ENTRE COMILLAS.

   EL DÍA 1 DE CADA MES
   1. Abre este archivo en GitHub → botón del lápiz (Edit).
   2. Cambia el valor de "codigo" de cada centro (línea marcada con  ← CÓDIGO).
   3. Commit changes. Vercel publica solo en ~1 minuto.

   REGLAS PARA NO ROMPER NADA
   · Cambia solo lo que está entre "comillas".
   · No borres comas, llaves { } ni corchetes [ ].
   · Si un código todavía no está, déjalo vacío ("") y la página avisará
     al miembro de que lo pida en recepción. Nunca se rompe.

   UN CENTRO QUE NO USA CÓDIGO (se reserva por WhatsApp, teléfono, en recepción…)
   · En vez de la línea "codigo", pon:  sinCodigo: true
   · Así no aparece el recuadro del código. Si dejas  codigo: ""  en su lugar, la
     página diría "código en actualización", que no es el caso.

   CONDICIONES DE UN CENTRO (horas excluidas, salas, antelación…)
   · Añade  condiciones: ["Primera condición", "Segunda condición"]  dentro
     de "es" y de "en". Se muestran en un recuadro justo debajo del código.
   · Si un centro deja de tener condiciones, borra la lista entera.

   PAUSAR UN CENTRO (vacaciones, cierre, acuerdo en revisión)
   · estado: "pausado"  +  mensajePausa: "Texto que verá el miembro."
   · El bloque sigue visible y su ancla sigue funcionando (los QR de la
     revista impresa apuntan a #barrys #corehaus #casabarre #yogaone y
     seguirán existiendo durante meses). No borres nunca un centro.
   · Para reactivarlo: estado: "activo".

   AÑADIR OTRO CENTRO
   · Copia un bloque entero { ... } de centros y cambia sus valores.
   · El "id" es el ancla del QR: id "nuevocentro" → revostudios.eu/partners#nuevocentro
   · "pasos" admite dos formatos:
       a) lista de textos:      pasos: ["Primer paso", "Segundo paso"]
       b) enlace externo:       pasos: { enlace: "https://...", texto: "Ver el paso a paso" }
   ========================================================================== */

window.REVO_PARTNERS = {

  /* ---- PUERTA DE ACCESO --------------------------------------------------
     Una sola palabra, la misma para todos los miembros. Se comunica en el
     estudio, en la revista y en el mail mensual. No distingue mayúsculas,
     acentos ni espacios sobrantes. Se recuerda 90 días en el navegador.   */
  palabraAcceso: "member",

  /* Palabras que ya se retiraron. Quien use una de estas recibe un aviso
     distinto ("ya no está activa") en vez de un error genérico.
     Al cambiar la palabra: mueve la anterior a esta lista.               */
  palabrasRetiradas: [],

  /* ---- CENTROS ---------------------------------------------------------- */
  centros: [

    {
      id: "goodfit",
      nombre: "GoodFit",
      sesionesMes: 2,
      sinCodigo: true,                         /* ← SIN CÓDIGO: se activa por WhatsApp diciendo que eres miembro de REVO (así lo explicó GoodFit, 14-oct). REVOxxxGOODFIT es NUESTRO código para los de GoodFit en REVO, no va aquí */
      enlace: "",                              /* los enlaces van dentro de cada fase */
      estado: "activo",
      es: {
        descripcion: "Entrenamiento en grupo. Clases de bootcamp o de indoor cycling.",
        pasos: [
          {
            titulo: "Solo la primera vez",
            plegable: true,
            pasos: [
              "Escribe a GoodFit por WhatsApp (648 239 104). Diles que eres miembro de REVO y que quieres activar tus sesiones.",
              "Facilítales tu nombre completo y tu correo. Crearán tu perfil y añadirán tus 2 sesiones."
            ],
            cta: "Activar mis sesiones por WhatsApp",
            enlace: "https://wa.me/34648239104?text=Hola.%20Soy%20miembro%20de%20REVO%20y%20quiero%20activar%20mis%20sesiones."
          },
          {
            titulo: "Los meses siguientes",
            nota: "Tu cuenta ya está creada. Escríbeles cada mes por WhatsApp y añadirán tus 2 sesiones a tu perfil.",
            cta: "Pedir las sesiones de este mes",
            enlace: "https://wa.me/34648239104?text=Hola.%20Soy%20miembro%20de%20REVO%20y%20quiero%20mis%202%20sesiones%20de%20este%20mes."
          },
          {
            titulo: "Reserva tu clase",
            nota: "Con las sesiones en tu cuenta, entra en la app o en el calendario de GoodFit, inicia sesión y elige clase y horario.",
            cta: "Reservar en GoodFit",
            enlace: "https://goodfitbarcelona.com/horarios/"
          }
        ]
      },
      en: {
        descripcion: "Group training. Bootcamp or indoor cycling classes.",
        pasos: [
          {
            titulo: "First time only",
            plegable: true,
            pasos: [
              "Message GoodFit on WhatsApp (+34 648 239 104). Tell them you're a REVO member and want to activate your sessions.",
              "Give them your full name and email. They'll create your profile and add your 2 sessions."
            ],
            cta: "Activate my sessions on WhatsApp",
            enlace: "https://wa.me/34648239104?text=Hi.%20I%27m%20a%20REVO%20member%20and%20I%27d%20like%20to%20activate%20my%20sessions."
          },
          {
            titulo: "The following months",
            nota: "Your account is already set up. Message them on WhatsApp each month and they'll add your 2 sessions to your profile.",
            cta: "Request this month's sessions",
            enlace: "https://wa.me/34648239104?text=Hi.%20I%27m%20a%20REVO%20member%20and%20I%27d%20like%20my%202%20sessions%20for%20this%20month."
          },
          {
            titulo: "Book your class",
            nota: "Once the sessions are in your account, open the GoodFit app or booking calendar, log in, and pick your class and time.",
            cta: "Book at GoodFit",
            enlace: "https://goodfitbarcelona.com/horarios/"
          }
        ]
      }
    },

    {
      id: "barrys",
      nombre: "Barry's Barcelona",
      sesionesMes: 2,
      codigo: "1001CLASSREVOIB0112",           /* ← CÓDIGO */
      enlace: "https://www.barrys.com/pricing/barcelona?_mt=%2Fbuy%2F10273",
      estado: "activo",
      es: {
        descripcion: "Alta intensidad por intervalos. 50 minutos alternando cinta y fuerza.",
        cta: "Reservar en Barry's",
        pasos: [
          "Abre el enlace de Barry's.",
          "Baja hasta “Class Packages”.",
          "Selecciona “1 Class”.",
          "Crea tu cuenta o inicia sesión.",
          "Aplica el código en el pago.",
          "Elige sesión y posición en la sala."
        ]
      },
      en: {
        descripcion: "High-intensity intervals. 50 minutes alternating treadmill and strength.",
        cta: "Book at Barry's",
        pasos: [
          "Open the Barry's link.",
          "Scroll down to “Class Packages”.",
          "Select “1 Class”.",
          "Create your account or log in.",
          "Apply the code at checkout.",
          "Pick your session and your spot in the room."
        ]
      }
    },

    {
      id: "corehaus",
      nombre: "Corehaus",
      sesionesMes: 2,
      codigo: "REVODEC26",                     /* ← CÓDIGO */
      enlace: "https://corehaus.es/schedule",
      estado: "activo",
      es: {
        descripcion: "Fuerza sin impacto. 50 minutos de resistencia sobre el Coreformer.",
        mensajePausa: "Cerrado por vacaciones durante agosto. Vuelve en septiembre.",
        /* Horas punta en las que el código NO funciona. Si Corehaus cambia
           las horas, edita solo los textos entre comillas.                 */
        condiciones: [
          "El código no es válido en las clases de hora punta.",
          "De lunes a viernes: 17:15, 18:15 y 19:15.",
          "Sábados y domingos: 09:30 y 10:30.",
          "En el resto de horarios funciona con normalidad."
        ],
        resumen: "Reserva tu clase en la plataforma de Corehaus y aplica el código en el pago.",
        cta: "Reservar en Corehaus",
        pasos: {
          enlace: "https://app.tango.us/app/workflow/Book-Appointment-and-Apply-Promo-Code-af9f573183c04e298fdf95e5e3074286",
          texto: "Ver el paso a paso en vídeo"
        }
      },
      en: {
        descripcion: "Strength without impact. 50 minutes of resistance on the Coreformer.",
        mensajePausa: "Closed for holidays throughout August. Back in September.",
        condiciones: [
          "The code is not valid for peak-time classes.",
          "Monday to Friday: 17:15, 18:15 and 19:15.",
          "Saturday and Sunday: 09:30 and 10:30.",
          "It works as usual at every other time."
        ],
        resumen: "Book your class on the Corehaus platform and apply the code at checkout.",
        cta: "Book at Corehaus",
        pasos: {
          enlace: "https://app.tango.us/app/workflow/Book-Appointment-and-Apply-Promo-Code-af9f573183c04e298fdf95e5e3074286",
          texto: "Watch the step-by-step video"
        }
      }
    },

    {
      id: "casabarre",
      nombre: "Casa Barré",
      sesionesMes: 1,
      codigo: "CASAREVODIC2026",                   /* ← CÓDIGO */
      enlace: "https://casabarre.com/barcelona/horarios",
      estado: "activo",
      es: {
        descripcion: "Postura, equilibrio y control. Barré al ritmo de la música.",
        cta: "Reservar en Casa Barré",
        pasos: [
          "Abre el enlace de Casa Barré.",
          "Selecciona «Clase suelta - 1 mes».",
          "Introduce el código en el pago, en mayúsculas y sin espacios.",
          "Reserva la clase que te encaje desde su plataforma."
        ]
      },
      en: {
        descripcion: "Posture, balance and control. Barre to the beat of the music.",
        cta: "Book at Casa Barré",
        pasos: [
          "Open the Casa Barré link.",
          "Select «Clase suelta - 1 mes».",
          "Enter the code at checkout, in capitals and with no spaces.",
          "Book the class that suits you on their platform."
        ]
      }
    },

    {
      id: "yogaone",
      nombre: "YogaOne Aragó-Eixample",
      sesionesMes: 2,
      sinCodigo: true,                         /* ← SIN CÓDIGO: no hay checkout donde aplicarlo */
      enlace: "",                              /* se reserva por WhatsApp con el centro */
      estado: "activo",
      es: {
        descripcion: "Movilidad y regulación. Yoga, pilates y meditación.",
        /* Condiciones: se muestran ANTES de que el miembro rellene nada. */
        condiciones: [
          "Acceso a las clases de la Sala I, de lunes a viernes.",
          "Reserva con un máximo de 48 horas de antelación.",
          "Solo en el centro YogaOne Aragó-Eixample."
        ],
        /* Dos fases dentro del mismo bloque. La primera es plegable. */
        pasos: [
          {
            titulo: "Solo la primera vez",
            plegable: true,
            pasos: [
              "Rellena el formulario de alta.",
              "YogaOne tramitará tu alta y te contactará para explicarte el funcionamiento de las reservas."
            ],
            cta: "Rellenar el formulario de alta",
            enlace: "https://form.jotform.com/261873005584056"
          },
          {
            titulo: "Cada vez que quieras reservar",
            nota: "Se reserva por WhatsApp directamente con el centro. Ellos confirman la disponibilidad de plaza."
          }
        ]
      },
      en: {
        descripcion: "Mobility and regulation. Yoga, pilates and meditation.",
        condiciones: [
          "Access to Sala I classes, Monday to Friday.",
          "Book no more than 48 hours in advance.",
          "Only at the YogaOne Aragó-Eixample centre."
        ],
        pasos: [
          {
            titulo: "First time only",
            plegable: true,
            pasos: [
              "Fill in the sign-up form.",
              "YogaOne will process your registration and contact you to explain how booking works."
            ],
            cta: "Fill in the sign-up form",
            enlace: "https://form.jotform.com/261873005584056"
          },
          {
            titulo: "Every time you want to book",
            nota: "Booking is done over WhatsApp directly with the centre. They confirm availability."
          }
        ]
      }
    }

  ]
};
