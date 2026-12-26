// Promo films: the one most in view plays without sound, one at a time. Click a film to play or pause it, "Sound on" starts it again with sound.
(function () {
  var f = [].slice.call(document.querySelectorAll('[data-film]')); if (!f.length) return;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  var seen = f.map(function () { return 0; }), held = false, wait; // held: the visitor chose what plays
  function vid(b) { return b.querySelector('video'); }
  function sound(b, on) { vid(b).muted = !on; var s = b.querySelector('.so'); if (!s) return; s.setAttribute('aria-pressed', on ? 'true' : 'false'); s.textContent = on ? 'Sound off' : 'Sound on'; }
  function play(b) { f.forEach(function (o) { if (o !== b) { vid(o).pause(); sound(o, false); } }); var p = vid(b).play(); if (p) p.catch(function () {}); }
  function pick() {
    f.forEach(function (b, i) { if (seen[i] < .25 && !vid(b).paused) { vid(b).pause(); held = false; } });
    if (calm || held) return; var m = Math.max.apply(null, seen); if (m < .5) return;
    var b = f[seen.indexOf(m)]; if (vid(b).paused) play(b);
  }
  f.forEach(function (b, i) {
    var v = vid(b);
    v.addEventListener('play', function () { b.classList.add('on'); }); v.addEventListener('pause', function () { b.classList.remove('on'); });
    v.addEventListener('click', function () { held = true; if (v.paused) play(b); else v.pause(); });
    b.querySelector('.pl').addEventListener('click', function () { held = true; play(b); });
    if (b.querySelector('.so')) b.querySelector('.so').addEventListener('click', function () { held = true; var on = v.muted; sound(b, on); if (on) { try { v.currentTime = 0; } catch (e) {} play(b); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen[i] = e[e.length - 1].intersectionRatio; clearTimeout(wait); wait = setTimeout(pick, 160); }, { threshold: [0, .25, .5, .75, 1] }).observe(b);
  });
})();
