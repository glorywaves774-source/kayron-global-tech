/* KENDRA pitch deck navigation: arrows, keyboard, swipe, dots, #slide-N links, full screen and print. */
(function () {
  var deck = document.querySelector('[data-kp-deck]');
  if (!deck) return;
  var slides = Array.prototype.slice.call(deck.querySelectorAll('.kp-slide'));
  var now = document.querySelector('[data-kp-now]'), total = document.querySelector('[data-kp-total]');
  var bar = document.querySelector('[data-kp-progress]'), dots = document.querySelector('[data-kp-dots]');
  var prev = document.querySelector('[data-kp-prev]'), next = document.querySelector('[data-kp-next]');
  var i = 0;
  total.textContent = slides.length;

  slides.forEach(function (s, n) {
    s.id = 'slide-' + (n + 1);
    var d = document.createElement('button');
    d.type = 'button'; d.setAttribute('aria-label', 'Go to slide ' + (n + 1));
    d.addEventListener('click', function () { go(n); });
    dots.appendChild(d);
  });

  function go(n, quiet) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    deck.style.transform = 'translateX(' + (-100 * i) + 'vw)';
    now.textContent = i + 1;
    bar.style.width = ((i + 1) / slides.length * 100) + '%';
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    slides.forEach(function (s, k) { s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); if (k === i) s.scrollTop = 0; });
    document.body.classList.toggle('kp-light', !slides[i].classList.contains('kp-dark'));
    if (!quiet && history.replaceState) history.replaceState(null, '', '#slide-' + (i + 1));
  }

  prev.addEventListener('click', function () { go(i - 1); });
  next.addEventListener('click', function () { go(i + 1); });

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') { e.preventDefault(); go(i + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); go(i - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'f' || k === 'F') full();
  });

  var x0 = null, y0 = null;
  deck.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  deck.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(i + (dx < 0 ? 1 : -1));
    x0 = y0 = null;
  });

  function full() {
    var el = document.documentElement;
    if (!document.fullscreenElement) { if (el.requestFullscreen) el.requestFullscreen().catch(function () {}); }
    else if (document.exitFullscreen) document.exitFullscreen();
  }
  var fb = document.querySelector('[data-kp-full]'); if (fb) fb.addEventListener('click', full);
  var pb = document.querySelector('[data-kp-print]'); if (pb) pb.addEventListener('click', function () { window.print(); });

  window.addEventListener('resize', function () { go(i, true); });
  var m = /^#slide-(\d+)$/.exec(location.hash);
  go(m ? parseInt(m[1], 10) - 1 : 0, true);
})();
