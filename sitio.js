/* GlassDock - sitio: idioma y demo de la barra. Sin dependencias. */
(function () {
  var raiz = document.documentElement;

  /* ---------- idioma ---------- */
  function ponerIdioma(l) {
    raiz.setAttribute('data-lang', l);
    raiz.lang = l;
    try { localStorage.setItem('gd-idioma', l); } catch (e) {}
    document.querySelectorAll('.idioma button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.idioma === l ? 'true' : 'false');
    });
    var t = document.querySelector('title[data-es]');
    if (t) document.title = t.dataset[l];
  }
  var guardado = null;
  try { guardado = localStorage.getItem('gd-idioma'); } catch (e) {}
  ponerIdioma(guardado || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en'));
  document.querySelectorAll('.idioma button').forEach(function (b) {
    b.addEventListener('click', function () { ponerIdioma(b.dataset.idioma); });
  });

  /* ---------- demo ---------- */
  var esc = document.querySelector('.escritorio');
  if (!esc) return;
  var botones = document.querySelectorAll('.modos button');
  var pistas = document.querySelectorAll('.pista [data-modo]');
  var orden = ['aero', 'cristal', 'linterna', 'ambiente', 'clasico'];
  var auto = true, paso = 0, temporizador = null, dentro = false, t0 = performance.now();
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ponerModo(m) {
    esc.setAttribute('data-modo', m);
    botones.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.modo === m ? 'true' : 'false'); });
    pistas.forEach(function (p) { p.hidden = p.dataset.modo !== m; });
  }
  botones.forEach(function (b) {
    b.addEventListener('click', function () {
      auto = false; clearInterval(temporizador);
      ponerModo(b.dataset.modo);
    });
  });
  ponerModo('aero');
  if (!reducido) {
    temporizador = setInterval(function () {
      if (!auto) return;
      paso = (paso + 1) % orden.length;
      ponerModo(orden[paso]);
    }, 4200);
  }

  /* linterna: sigue al puntero; sin puntero, recorre la barra sola */
  function mover(e) {
    var r = esc.getBoundingClientRect();
    esc.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    esc.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }
  esc.addEventListener('pointermove', function (e) { dentro = true; mover(e); });
  esc.addEventListener('pointerleave', function () { dentro = false; });
  function barrido(t) {
    if (!dentro && esc.getAttribute('data-modo') === 'linterna') {
      var r = esc.getBoundingClientRect();
      var f = (Math.sin((t - t0) / 900) + 1) / 2;
      esc.style.setProperty('--mx', (r.width * (0.3 + 0.4 * f)) + 'px');
      esc.style.setProperty('--my', (r.height * 0.18) + 'px');
    }
    requestAnimationFrame(barrido);
  }
  if (!reducido) requestAnimationFrame(barrido);
})();
