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
