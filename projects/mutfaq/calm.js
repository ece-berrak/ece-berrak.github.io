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
// Carousel: swipe, or use the two arrows.
(function () {
  var c = document.querySelector('.wc'); if (!c) return;
  var u = c.querySelector('ul'), n = u.children.length, b = c.querySelectorAll('button'), t = document.querySelector('.wi');
  function at() { return Math.round(u.scrollLeft / u.clientWidth); }
  function set() { var i = at(), x = (i + 1) + ' of ' + n; if (t.textContent !== x) t.textContent = x; b[0].disabled = i === 0; b[1].disabled = i === n - 1; }
  [].forEach.call(b, function (e) { e.onclick = function () { u.scrollTo({ left: (at() + +e.dataset.d) * u.clientWidth, behavior: 'smooth' }); }; });
  u.addEventListener('scroll', set, { passive: true }); set();
})();
// A highlight frame opens its highlight at that frame (case.js has already opened the lightbox).
[].forEach.call(document.querySelectorAll('[data-frame]'), function (b) {
  b.addEventListener('click', function () { var s = document.querySelector('dialog.lb .slider'); if (s) s._go(+b.dataset.frame); });
});
