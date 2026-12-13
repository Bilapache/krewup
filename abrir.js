// Abre la invitacion en la app, o muestra como bajarla.
// El codigo sale de la direccion: se valida antes de usarlo y se escribe
// siempre como texto, nunca como HTML.
(function () {
  var TIENDAS = { ios: 'https://apps.apple.com/app/id6833100134', android: null };

  // En el idioma del navegador: portugués o inglés si es el suyo, si no
  // español (como la app). Se cambia el texto tal cual, nunca HTML.
  var IDIOMA = (function () {
    var lista = navigator.languages || [navigator.language || 'es'];
    for (var i = 0; i < lista.length; i++) {
      var l = String(lista[i]).slice(0, 2).toLowerCase();
      if (l === 'es' || l === 'en' || l === 'pt') return l;
    }
    return 'es';
  })();
  var TEXTOS = {
    'Te pasaron un grupo': ['Someone sent you a group', 'Te mandaram um grupo'],
    'Tocá para verlo en KrewUp. Si todavía no la tenés, bajala y armá el tuyo.': ["Tap to see it on KrewUp. If you don't have the app yet, download it and set up yours.", 'Toque para ver no KrewUp. Se você ainda não tem o app, baixe e monte o seu.'],
    'Ver en KrewUp': ['View on KrewUp', 'Ver no KrewUp'],
    'Te invitaron a salir esta noche': ["You're invited to go out tonight", 'Te convidaram pra sair hoje à noite'],
    'Vale hasta las 6 de la mañana. Tocá para entrar desde KrewUp, o bajala y usá este código:': ['Valid until 6 a.m. Tap to join from KrewUp, or download the app and use this code:', 'Vale até as 6 da manhã. Toque pra entrar pelo KrewUp, ou baixe o app e use este código:'],
    'Te invitaron a un grupo': ["You're invited to a group", 'Te convidaram pra um grupo'],
    'Tocá para entrar desde KrewUp. Si todavía no la tenés, bajala y entrá con este código:': ["Tap to join from KrewUp. If you don't have the app yet, download it and join with this code:", 'Toque pra entrar pelo KrewUp. Se você ainda não tem o app, baixe e entre com este código:'],
    'Abrir en KrewUp': ['Open in KrewUp', 'Abrir no KrewUp'],
    'Ese link no está completo': ["This link isn't complete", 'Esse link não está completo'],
    'Pedíle a quien te lo pasó que te lo mande de nuevo.': ['Ask whoever sent it to send it again.', 'Peça pra quem te mandou enviar de novo.'],
    'Pedíle a quien te invitó que te lo mande de nuevo.': ['Ask whoever invited you to send it again.', 'Peça pra quem te convidou enviar de novo.'],
    'Muy pronto en App Store y Google Play.': ['Coming soon to the App Store and Google Play.', 'Em breve na App Store e no Google Play.'],
    'Privacidad': ['Privacy', 'Privacidade'],
    'Términos': ['Terms', 'Termos'],
    'Bajala en App Store': ['Get it on the App Store', 'Baixe na App Store'],
    'Bajala en Google Play': ['Get it on Google Play', 'Baixe no Google Play']
  };
  function enMiIdioma(texto) {
    var par = TEXTOS[texto];
    return IDIOMA === 'es' || !par ? texto : par[IDIOMA === 'en' ? 0 : 1];
  }
  // Solo se traduce la página en español: las de /en y /pt ya están en su idioma.
  var yaTraducida = !/^es/.test(document.documentElement.lang || 'es');
  if (yaTraducida) IDIOMA = document.documentElement.lang.slice(0, 2);
  if (IDIOMA !== 'es' && !yaTraducida) {
    document.documentElement.lang = IDIOMA === 'pt' ? 'pt-BR' : 'en';
    var cosas = document.querySelectorAll('h2, p, a');
    for (var k = 0; k < cosas.length; k++) {
      var el = cosas[k];
      if (el.children.length === 0 && TEXTOS[el.textContent]) el.textContent = enMiIdioma(el.textContent);
      // Los legales, en su carpeta del idioma.
      var ref = el.getAttribute && el.getAttribute('href');
      if (ref === '../privacidad.html' || ref === '../terminos.html') el.setAttribute('href', '../' + IDIOMA + ref.slice(2));
    }
  }
  var cuerpo = document.body;
  var tipo = cuerpo.getAttribute('data-tipo');
  var params = new URLSearchParams(location.search);
  // Un grupo del feed viaja por su id (g); una invitacion, por su codigo (c).
  var codigo = (tipo === 'perfil' ? params.get('g') : params.get('c')) || '';
  var valido = tipo === 'perfil'
    ? /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(codigo)
    : /^[A-Za-z0-9-]{4,40}$/.test(codigo);

  var elCodigo = document.getElementById('codigo');
  var abrir = document.getElementById('abrir');
  var error = document.getElementById('error');
  var invitacion = document.getElementById('invitacion');

  if (tipo && !valido) {
    invitacion.hidden = true;
    error.hidden = false;
  } else if (tipo) {
    if (elCodigo) elCodigo.textContent = codigo;
    var ruta = tipo === 'noche' ? 'noche/' : tipo === 'perfil' ? 'grupo/' : 'unirse/';
    var app = 'krewup://' + ruta + encodeURIComponent(codigo);
    abrir.setAttribute('href', app);
    // Se abre con un toque en el boton, nunca solo: en el navegador de
    // WhatsApp el salto solo a krewup:// dejaba la pagina cargando hasta
    // frenarla (Thiago 13/12, 3A).
  }

  var tiendas = document.getElementById('tiendas');
  var pronto = document.getElementById('pronto');
  var hay = false;
  [['ios', 'App Store'], ['android', 'Google Play']].forEach(function (t) {
    if (!TIENDAS[t[0]]) return;
    hay = true;
    var a = document.createElement('a');
    a.className = 'boton contorno';
    a.href = TIENDAS[t[0]];
    a.textContent = enMiIdioma('Bajala en ' + t[1]);
    tiendas.appendChild(a);
  });
  if (hay) pronto.hidden = true;
})();
