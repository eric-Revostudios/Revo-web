/* ===========================================================
   REVO — Desde qué sitio llega quien compra (10-dic-2026)
   En la PRIMERA página que abre la persona mira de dónde viene y lo recuerda mientras dure la pestaña. Al comprar una
   experiencia, experiencias.html y revo-regalar.js lo mandan a la Platform (campo `procedencia` de /api/regalo), que
   lo enseña en Experiencias → Canales → «La web».
   - Solo el nombre del sitio («www.google.com»), nunca la dirección entera ni lo que buscó. Sin cookies: vive en
     sessionStorage («rv_de») y se borra al cerrar la pestaña. Quien rechaza la analítica no lo manda.
   - Valores: la marca del enlace (utm_source, «google-ads», «instagram», «meta») › el sitio anterior › «directo»
     (el navegador no dice nada: escribió la dirección, un favorito, WhatsApp…).
   - Manda lo primero: pasar por Momence o por el banco y volver no lo cambia.
   - Los nombres que se leen los pone la Platform (lib/regalos/procedencia.ts): aquí no se traduce nada.
   Uso: window.REVO.procedencia() → 'www.google.com' o undefined
   =========================================================== */
(function () {
  'use strict';
  var CLAVE = 'rv_de', SALTO = 'rv_ref', BIEN = /^[a-z0-9._-]{1,80}$/;

  function rechazada() {
    try { return JSON.parse(localStorage.getItem('revo-consent') || '{}').analytics === false; } catch (e) { return false; }
  }
  function marca(q) {
    if (/[?&](gclid|gbraid|wbraid)=/.test(q)) return 'google-ads';
    var m = /[?&]utm_source=([^&]*)/.exec(q), v = '';
    if (m) { try { v = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) {} }
    v = v.trim().toLowerCase().replace(/\s+/g, '-');
    if (BIEN.test(v)) return v;
    if (/[?&]igsh(id)?=/.test(q)) return 'instagram';
    return '';
  }
  function calcular(ref, q) {
    // dominio del sitio anterior; en las apps de Android viene como android-app://com.google.android…
    var sitio = ((/^[a-z-]+:\/\/([^\/?#:]+)/i.exec(ref) || [])[1] || '').toLowerCase();
    var m = marca(q);
    if (m) return m;
    if (/(^|\.)revostudios\.eu$/.test(sitio) || sitio === location.hostname) return '';   // ya estaba en la web: no se sabe
    if (BIEN.test(sitio)) return sitio;
    if (/[?&]fbclid=/.test(q)) return 'meta';   // enlace de Instagram o Facebook abierto sin decir de cuál
    return ref ? '' : 'directo';
  }

  try {
    // /navidad manda sola a /en/navidad a quien no tiene el móvil en castellano: deja aquí el sitio del que venía
    var salto = sessionStorage.getItem(SALTO);
    if (salto !== null) sessionStorage.removeItem(SALTO);
    if (rechazada()) sessionStorage.removeItem(CLAVE);
    else if (!sessionStorage.getItem(CLAVE)) {
      var de = calcular(salto === null ? document.referrer : salto, location.search);
      if (de) sessionStorage.setItem(CLAVE, de);
    }
  } catch (e) {}

  window.REVO = window.REVO || {};
  window.REVO.procedencia = function () {
    try {
      var v = sessionStorage.getItem(CLAVE) || '';
      return BIEN.test(v) && !rechazada() ? v : undefined;
    } catch (e) { return undefined; }
  };
})();
