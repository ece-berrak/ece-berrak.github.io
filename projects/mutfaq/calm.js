// The light in the background follows the section, as on the new mutfaq.co.
(function () {
  var s = [].slice.call(document.querySelectorAll('[data-light]')), r = document.documentElement, q = false;
  function set() {
    q = false; var m = innerHeight * .55, c = s[0];
    s.forEach(function (e) { if (e.getBoundingClientRect().top <= m) c = e; });
    if (r.dataset.w !== c.dataset.light) r.dataset.w = c.dataset.light;
  }
  function ask() { if (!q) { q = true; requestAnimationFrame(set); } }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); set();
})();
// Before and after: the range input moves the line.
(function () {
  var b = document.querySelector('.ba'); if (!b) return; var i = b.querySelector('input');
  i.addEventListener('input', function () { b.style.setProperty('--x', i.value); });
})();
