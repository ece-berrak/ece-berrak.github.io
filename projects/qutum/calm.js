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
