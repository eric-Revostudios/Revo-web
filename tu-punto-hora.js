/* Elegir día y hora dentro de la landing «Tu punto de partida» (/tu-punto y /punto-de-partida). Sin dependencias.
   EN PRUEBA (1-dic-2026): solo se enciende con «?hora=1» en el enlace (tu-punto.js decide cuándo llamarlo).

   Por qué existe: en la reserva doble de Momence la persona puede tocar la tarjeta «Servicios», quitar una de las dos
   citas o añadir otra, y Momence no deja bloquearla. Si el día y la hora se eligen aquí, Momence se abre con las dos
   citas Y la hora ya puestas, directamente en el formulario de datos: no hay nada que elegir allí.

   Cómo:
   - Las horas libres se piden a Momence directamente desde el navegador, con la misma llamada que hace su propio
     calendario (POST …/appointments/multi/boards/146913/available-times, pública, sin cookies, deja llamarla desde
     cualquier web). Se piden las dos citas juntas, así que solo salen horas en que las dos salas están libres.
     Tres semanas, en tres peticiones a la vez (cada una tarda ~1 s; una sola de tres semanas, ~10 s).
   - Momence da huecos cada 10 minutos. Para no enseñar 59 botones, de cada media hora se enseña el primer hueco
     libre: así nunca se esconde una franja con sitio.
   - Al elegir, se abre el enlace de siempre con &date=AAAA-MM-DD&time=<hora exacta de Momence>&staffId=-1, DENTRO de la
     misma tarjeta (Eric, 1-dic-2026: «que se abra como continuando, lo máximo fluido»), no en otra página.
     Si entretanto alguien ha cogido esa hora, Momence la quita y enseña su calendario (comprobado el 1-dic-2026).
   - Si Momence no contesta o no hay horas, se ofrece el calendario de Momence de siempre: nunca se pierde una reserva.
   - Los servicios y el tablero salen del propio enlace (window.REVO_TU_PUNTO_URL): no hay ids repetidos aquí. */
(function () {
  'use strict';
  var ZONA = 'Europe/Madrid';
  var SEMANAS = 3;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // Lo que la llamada de Momence necesita, sacado del enlace de reserva.
  function deEnlace(enlace) {
    var u = new URL(enlace);
    var m = u.pathname.match(/\/appointment-multi-service-reservation\/(\d+)/);
    var servicios = u.searchParams.getAll('services').map(function (s) { try { return JSON.parse(s).serviceId; } catch (e) { return null; } }).filter(Boolean);
    var tablero = u.searchParams.get('boardId');
    if (!m || !tablero || !servicios.length) return null;
    return { host: m[1], tablero: tablero, servicios: servicios };
  }

  function pideSemana(d, desde, hasta) {
    var url = 'https://momence.com/_api/primary/checkout/host/' + d.host + '/appointments/multi/boards/' + d.tablero + '/available-times';
    var cuerpo = {
      venueId: -1, attendeeCount: 1, from: desde.toISOString(), to: hasta.toISOString(),
      // La primera cita lleva «persona al azar» (-1), como en el calendario de Momence; las demás, sin persona.
      services: d.servicios.map(function (id, i) { var s = { id: id, variantId: null, addonIds: [] }; if (i === 0) s.staffId = -1; return s; })
    };
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, 12000) : null;
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), credentials: 'omit', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error('momence ' + r.status); return r.json(); })
      .then(function (j) { if (t) clearTimeout(t); return [].concat.apply([], (j && j.times) || []); });
  }

  var fDia = new Intl.DateTimeFormat('es-ES', { timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit' });
  var fHora = new Intl.DateTimeFormat('es-ES', { timeZone: ZONA, hour: '2-digit', minute: '2-digit', hour12: false });
  var fSemana = new Intl.DateTimeFormat('es-ES', { timeZone: ZONA, weekday: 'short' });
  var fSemanaLarga = new Intl.DateTimeFormat('es-ES', { timeZone: ZONA, weekday: 'long', day: 'numeric', month: 'long' });
  var fMes = new Intl.DateTimeFormat('es-ES', { timeZone: ZONA, month: 'short' });
  function claveDia(f) { var p = fDia.formatToParts(f), v = function (t) { return p.filter(function (x) { return x.type === t; })[0].value; }; return v('year') + '-' + v('month') + '-' + v('day'); }
  function hora(f) { return fHora.format(f).replace(/^24/, '00'); }
  function limpio(s) { return s.replace(/\.$/, ''); }

  // Los huecos libres, por día (hora de Madrid) y, de cada media hora, solo el primero.
  function ordena(huecos) {
    var ahora = Date.now(), dias = {}, orden = [];
    huecos.forEach(function (h) {
      if (!h || h.isTaken || h.isCutOff || h.isAvailableForSelectedStaffIds === false) return;
      var f = new Date(h.value);
      if (isNaN(f) || f.getTime() < ahora + 5 * 60000) return;
      var dia = claveDia(f), hh = hora(f), media = hh.slice(0, 2) + (+hh.slice(3) < 30 ? 'a' : 'b');
      if (!dias[dia]) { dias[dia] = { clave: dia, fecha: f, medias: {} }; orden.push(dia); }
      var ya = dias[dia].medias[media];
      if (!ya || f < ya.fecha) dias[dia].medias[media] = { valor: h.value, fecha: f, hora: hh };
    });
    return orden.sort().map(function (k) {
      var d = dias[k];
      d.horas = Object.keys(d.medias).map(function (m) { return d.medias[m]; }).sort(function (a, b) { return a.fecha - b.fecha; });
      return d;
    });
  }

  /* Momence tarda de 2 a 6 s en contestar. Por eso las horas se piden ANTES de que la persona pulse (tu-punto.js llama
     a precarga() al pintar la página con la invitación) y se guardan 3 minutos. Cada semana se enseña según llega. */
  var cache = null, VIDA = 3 * 60000;
  function carga(datos) {
    if (cache && Date.now() - cache.desde < VIDA) return cache;
    var ahora = new Date(), semana = 7 * 864e5, pet = [];
    for (var i = 0; i < SEMANAS; i++) pet.push(pideSemana(datos, new Date(ahora.getTime() + i * semana), new Date(ahora.getTime() + (i + 1) * semana)).catch(function () { return null; }));
    cache = { desde: Date.now(), semanas: pet };
    // Si fallan todas, la próxima vez se vuelve a intentar.
    Promise.all(pet).then(function (rs) { if (rs.every(function (r) { return r === null; }) && cache && cache.semanas === pet) cache = null; });
    return cache;
  }
  function precarga(enlace) {
    try { var d = deEnlace(enlace); if (d) carga(d); } catch (e) {}
  }

  var abierto = null;

  function abrir(op) {
    // op: { enlace (el de reserva, con sus utm), textos, minutos, alIr(enlaceFinal, elegido) }
    if (abierto) return;
    var T = op.textos, datos = null;
    try { datos = deEnlace(op.enlace); } catch (e) { datos = null; }
    if (!datos) { location.href = op.enlace; return; }
    var lote = carga(datos);

    var antes = document.activeElement;
    var capa = document.createElement('div');
    capa.className = 'hora-capa';
    capa.innerHTML =
      '<div class="hora" role="dialog" aria-modal="true" aria-labelledby="hora-t">' +
        '<div class="hora-cab">' +
          '<div><button type="button" class="hora-atras" data-atras hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>' + esc(T.cambiar) + '</button>' +
          '<p class="ojo" data-rotulo>' + esc(T.rotulo) + (op.minutos ? ' · ' + op.minutos + ' min' : '') + '</p>' +
          '<h2 class="hora-t" id="hora-t" tabindex="-1">' + esc(T.titulo) + '</h2></div>' +
          '<button type="button" class="hora-x" data-cerrar aria-label="' + esc(T.cerrar) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        '</div>' +
        '<div class="hora-cuerpo" aria-live="polite"><p class="hora-aviso"><span class="hora-gira" aria-hidden="true"></span>' + esc(T.cargando) + '</p></div>' +
        '<div class="hora-pie" hidden>' +
          '<p class="hora-elegida"></p>' +
          '<button type="button" class="boton boton--tinta" data-ir><span>' + esc(T.continuar) + '</span><svg class="ir" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' +
          '<p class="hora-despues">' + esc(T.despues) + '</p>' +
        '</div>' +
        // Paso 2: Momence, dentro de la misma tarjeta (con la hora ya puesta: solo pide los datos).
        '<div class="hora-marco" hidden><p class="hora-aviso hora-cargando"><span class="hora-gira" aria-hidden="true"></span>' + esc(T.preparando) + '</p></div>' +
      '</div>';
    document.body.appendChild(capa);
    document.documentElement.classList.add('hora-abierta');
    abierto = capa;
    requestAnimationFrame(function () { capa.classList.add('on'); });
    var titulo = capa.querySelector('#hora-t');
    try { titulo.focus({ preventScroll: true }); } catch (e) {}

    var cuerpo = capa.querySelector('.hora-cuerpo'), pie = capa.querySelector('.hora-pie'), marco = capa.querySelector('.hora-marco');
    var tarjeta = capa.querySelector('.hora'), atras = capa.querySelector('[data-atras]'), rotulo = capa.querySelector('[data-rotulo]');
    var rotuloHora = rotulo.textContent;
    var dias = [], diaSel = 0, elegido = null, eligioDia = false;

    function cerrar() {
      if (!abierto) return;
      abierto = null;
      document.removeEventListener('keydown', teclas);
      capa.classList.remove('on');
      document.documentElement.classList.remove('hora-abierta');
      setTimeout(function () { if (capa.parentNode) capa.parentNode.removeChild(capa); }, 380);
      if (antes && antes.focus) { try { antes.focus({ preventScroll: true }); } catch (e) {} }
    }
    function teclas(e) { if (e.key === 'Escape') cerrar(); }
    document.addEventListener('keydown', teclas);
    capa.addEventListener('click', function (e) { if (e.target === capa || e.target.closest('[data-cerrar]')) cerrar(); });

    function sinHoras(texto) {
      cuerpo.innerHTML = '<p class="hora-aviso">' + esc(texto) + '</p>' +
        '<a class="boton boton--tinta" href="' + esc(op.enlace) + '" data-calendario><span>' + esc(T.calendario) + '</span></a>';
      cuerpo.querySelector('[data-calendario]').addEventListener('click', function () { op.alIr(op.enlace, null); });
    }

    function pintaDias() {
      var tiras = dias.map(function (d, i) {
        return '<button type="button" class="hora-dia" role="tab" aria-selected="' + (i === diaSel) + '" data-dia="' + i + '">' +
          '<span class="s">' + limpio(fSemana.format(d.fecha)) + '</span><b>' + +d.clave.slice(8) + '</b><span class="m">' + limpio(fMes.format(d.fecha)) + '</span></button>';
      }).join('');
      var d = dias[diaSel];
      var manana = d.horas.filter(function (h) { return h.hora < '14:00'; }), tarde = d.horas.filter(function (h) { return h.hora >= '14:00'; });
      function grupo(nombre, lista) {
        if (!lista.length) return '';
        return '<div class="hora-grupo"><p class="hora-g">' + esc(nombre) + '</p><div class="hora-rejilla">' +
          lista.map(function (h) { return '<button type="button" class="hora-h" aria-pressed="' + (elegido && elegido.valor === h.valor) + '" data-h="' + esc(h.valor) + '">' + h.hora + '</button>'; }).join('') +
          '</div></div>';
      }
      cuerpo.innerHTML = '<div class="hora-dias" role="tablist">' + tiras + '</div>' +
        '<p class="hora-hoy">' + esc(fSemanaLarga.format(d.fecha)) + '</p>' + grupo(T.manana, manana) + grupo(T.tarde, tarde);
    }

    cuerpo.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dia]');
      if (b) { var tira = cuerpo.querySelector('.hora-dias'), x = tira ? tira.scrollLeft : 0; diaSel = +b.getAttribute('data-dia'); eligioDia = true; pintaDias(); var t2 = cuerpo.querySelector('.hora-dias'); if (t2) t2.scrollLeft = x; return; }
      var h = e.target.closest('[data-h]');
      if (!h) return;
      var v = h.getAttribute('data-h');
      eligioDia = true;
      dias[diaSel].horas.forEach(function (x) { if (x.valor === v) elegido = { valor: v, fecha: x.fecha, hora: x.hora, dia: dias[diaSel].clave }; });
      cuerpo.querySelectorAll('[data-h]').forEach(function (o) { o.setAttribute('aria-pressed', String(o.getAttribute('data-h') === v)); });
      var f = fSemanaLarga.format(elegido.fecha);
      pie.querySelector('.hora-elegida').innerHTML = esc(f.charAt(0).toUpperCase() + f.slice(1)) + ' · <b>' + elegido.hora + '</b>';
      if (pie.hidden) { pie.hidden = false; requestAnimationFrame(function () { pie.classList.add('on'); }); }
    });

    pie.querySelector('[data-ir]').addEventListener('click', function () {
      if (!elegido) return;
      var u = new URL(op.enlace);
      if (!u.searchParams.has('staffId')) u.searchParams.set('staffId', '-1');
      u.searchParams.set('date', elegido.dia);
      u.searchParams.set('time', elegido.valor);
      var final = u.toString();
      op.alIr(final, elegido);
      momence(final);
    });

    /* Paso 2: Momence dentro de la tarjeta. Es su misma página, en un marco (Momence la prepara para eso: sin su
       cabecera). Al reservar, Momence carga /reserva-hecha DENTRO del marco y esa página salta sola a la pantalla
       entera (ver su cabecera). «Cambiar hora» vuelve al paso 1 con todo como estaba. */
    function momence(url) {
      var f = fSemanaLarga.format(elegido.fecha);
      rotulo.textContent = f.charAt(0).toUpperCase() + f.slice(1) + ' · ' + elegido.hora;
      titulo.textContent = T.titulo2;
      atras.hidden = false;
      marco.innerHTML = '<p class="hora-aviso hora-cargando"><span class="hora-gira" aria-hidden="true"></span>' + esc(T.preparando) + '</p>' +
        '<p class="hora-fuera">' + esc(T.noCarga) + ' <a href="' + esc(url) + '" target="_top">' + esc(T.abrirFuera) + '</a></p>';
      var fr = document.createElement('iframe');
      fr.title = T.titulo2;
      fr.src = url;
      fr.setAttribute('allow', 'payment');
      var listo = function () { marco.classList.add('listo'); };
      fr.addEventListener('load', listo);
      setTimeout(listo, 7000);
      marco.appendChild(fr);
      marco.hidden = false;
      tarjeta.classList.add('en-momence');
      try { titulo.focus({ preventScroll: true }); } catch (e) {}
    }
    atras.addEventListener('click', function () {
      tarjeta.classList.remove('en-momence');
      marco.hidden = true;
      marco.classList.remove('listo');
      marco.innerHTML = '';
      atras.hidden = true;
      rotulo.textContent = rotuloHora;
      titulo.textContent = T.titulo;
      try { titulo.focus({ preventScroll: true }); } catch (e) {}
    });

    // Cada semana se pinta en cuanto llega, sin perder el día ni la hora que ya estén elegidos.
    var llegadas = [], pendientes = lote.semanas.length;
    lote.semanas.forEach(function (p, i) {
      p.then(function (r) {
        pendientes--;
        llegadas[i] = r;
        if (abierto !== capa) return;
        var todos = [].concat.apply([], llegadas.filter(Boolean));
        var nuevos = ordena(todos);
        if (nuevos.length && nuevos.length !== dias.length) {
          var clave = dias[diaSel] && dias[diaSel].clave, cuerpoY = cuerpo.scrollTop, tira = cuerpo.querySelector('.hora-dias'), tiraX = tira ? tira.scrollLeft : 0, primera = !dias.length;
          dias = nuevos;
          diaSel = 0;
          // Si la persona ya ha tocado un día, se queda en ese; si no, siempre el primero con sitio.
          if (eligioDia) dias.forEach(function (d, k) { if (d.clave === clave) diaSel = k; });
          pintaDias();
          cuerpo.scrollTop = cuerpoY;
          var t2 = cuerpo.querySelector('.hora-dias'); if (t2 && !primera) t2.scrollLeft = tiraX;
        }
        if (!pendientes && !dias.length) sinHoras(llegadas.every(function (x) { return x === null; }) ? T.error : T.sinHoras);
      });
    });
  }

  window.TuPuntoHora = { abrir: abrir, precarga: precarga };
})();
