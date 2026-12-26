// Background colour follows the section in the middle of the screen, as on qutum.app.
(function () {
  var s = [].slice.call(document.querySelectorAll('[data-wash]')), last = '', q = false;
  function set() {
    q = false; var m = innerHeight * .55, c = s[0];
    s.forEach(function (e) { if (e.getBoundingClientRect().top <= m) c = e; });
    var v = c.getAttribute('data-wash'); if (v !== last) { last = v; document.documentElement.style.setProperty('--wash', v); }
  }
  function ask() { if (!q) { q = true; requestAnimationFrame(set); } }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); set();
})();
// The film starts by itself without sound when it is in view; one tap turns the sound on, from the beginning.
(function () {
  var w = document.getElementById('pfilm'); if (!w) return;
  var v = w.querySelector('video'), b = w.querySelector('button'), seen = false, sound = false;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  function auto() {
    if (calm || sound) return; if (!seen) { v.pause(); return; }
    v.muted = true; var p = v.play(); if (p) p.then(function () { if (!sound) w.classList.add('auto'); }, function () {});
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (x) { seen = x[x.length - 1].isIntersecting; auto(); }, { threshold: .4 }).observe(w);
  b.onclick = function () { sound = true; w.classList.remove('auto'); w.classList.add('on'); v.loop = false; v.muted = false; v.controls = true; try { v.currentTime = 0; } catch (e) {} v.play(); v.focus(); };
  v.addEventListener('ended', function () { sound = false; calm = true; v.controls = false; w.classList.remove('on'); v.load(); });
})();
// What your phone shows: pick a game, see its screens. All content sits in #psdata.
(function () {
  var box = document.getElementById('ps'), d = document.getElementById('psdata'); if (!box || !d) return;
  var games = JSON.parse(d.textContent), P = '../../uploads/brands/qutum/phones/';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  var tabs = el('div', 'tabs'), line = el('p', 'pl'), row = el('ul', 'psr'), tv = el('figure', 'pst'), go = el('p', 'psg'), ga = el('a', 'tlink');
  var K = { 'last-signal': 'signal', saltwind: 'saltwind', 'night-ops': 'nightops', 'fog-harbour': 'knock', 'where-was-this': 'where', qonfetti: 'qonfetti', 'seven-crowns': 'crowns', 'rent-day': 'bazaar', underworld: 'underworld', 'bull-run': 'bullrun' };
  ga.target = '_blank'; ga.rel = 'noopener'; go.appendChild(ga);
  tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Pick a game');
  row.id = 'pspanel'; line.setAttribute('aria-live', 'polite');
  function show(i, focus) {
    [].forEach.call(tabs.children, function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1; });
    var g = games[i], b = tabs.children[i]; ga.textContent = 'Play ' + g.t + ' ↗'; ga.href = 'https://play.qutum.app/?lang=en&view=detail&g=' + K[g.f]; line.textContent = g.p; row.textContent = ''; row.scrollLeft = 0; tv.textContent = ''; tv.hidden = !g.tv;
    if (g.tv) { var ti = el('img'); ti.width = 1600; ti.height = 900; ti.loading = 'lazy'; ti.alt = g.t + ' on the TV'; ti.src = P + g.f + '-tv.webp'; tv.appendChild(ti); tv.appendChild(el('figcaption', '', g.tv)); }
    g.s.forEach(function (s) {
      var li = el('li'), im = el('img'); im.width = 390; im.height = 760; im.loading = 'lazy'; im.alt = g.t + ' on a phone: ' + s[1]; im.src = P + g.f + '-' + s[0] + '.webp';
      li.appendChild(im); li.appendChild(el('span', '', s[1])); row.appendChild(li);
    });
    if (focus) b.focus({ preventScroll: true });
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: b.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: focus === undefined ? 'auto' : 'smooth' });
  }
  games.forEach(function (g, i) {
    var b = el('button', '', g.t); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'pspanel');
    b.onclick = function () { show(i, true); };
    b.onkeydown = function (e) { var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (n) { e.preventDefault(); show((i + n + games.length) % games.length, true); } };
    tabs.appendChild(b);
  });
  box.appendChild(tabs); box.appendChild(line); box.appendChild(tv); box.appendChild(row); box.appendChild(go); show(0);
})();
