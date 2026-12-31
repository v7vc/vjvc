/* cuhme UI v2 (pretty edition) — gentle scroll reveal only.
   Purely presentational; no ids/classes existing JS depends on are touched. */
(function () {
  'use strict';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function reveal() {
    if (reduced || !('IntersectionObserver' in window)) return;
    var els = document.querySelectorAll(
      '.panel,.apps-section,.freelance-panel,.arcade-panel,.x-sec,.hub-card,.game-card,.app-card,.char-card,.wp-card,.feat-card'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('ui2-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(function (el, i) {
      el.classList.add('ui2-reveal');
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      io.observe(el);
    });
    /* safety: never leave content hidden */
    setTimeout(function () {
      document.querySelectorAll('.ui2-reveal:not(.ui2-in)').forEach(function (el) {
        el.classList.add('ui2-in');
      });
    }, 3500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reveal);
  else reveal();
})();
