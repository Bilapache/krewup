// Abre la invitacion en la app, o muestra como bajarla.
// El codigo sale de la direccion: se valida antes de usarlo y se escribe
// siempre como texto, nunca como HTML.
(function () {
  var TIENDAS = { ios: null, android: null };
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
    // Si la app esta instalada, el telefono ofrece abrirla solo.
    setTimeout(function () { location.href = app; }, 400);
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
    a.textContent = 'Bajala en ' + t[1];
    tiendas.appendChild(a);
  });
  if (hay) pronto.hidden = true;
})();
