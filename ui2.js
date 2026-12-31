/* cuhme UI v2 — marquee, profile decorations, reveal, card tilt.
   Purely presentational; no ids/classes existing JS depends on are touched. */
(function () {
  'use strict';
  var HEART = '<svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><rect x="2" y="0" width="2" height="1"/><rect x="12" y="0" width="2" height="1"/><rect x="1" y="1" width="5" height="1"/><rect x="10" y="1" width="5" height="1"/><rect x="0" y="2" width="7" height="2"/><rect x="9" y="2" width="7" height="2"/><rect x="0" y="4" width="16" height="6"/><rect x="2" y="10" width="12" height="2"/><rect x="4" y="12" width="8" height="2"/><rect x="6" y="14" width="4" height="2"/></svg>';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function marquee() {
    var main = document.querySelector('main.page') || document.querySelector('main');
    if (!main || document.querySelector('.ui2-marquee')) return;
    var words = ['CUHME', 'DETERMINATION', 'SINCE WHEN WERE YOU THE ONE IN CONTROL?', 'TOOLS', 'ARCADE', 'MUSIC', 'SOUL', 'STAY DETERMINED'];
    var half = words.map(function (w) { return '<span>' + w + ' <b>♥</b></span>'; }).join('');
    var bar = document.createElement('div');
    bar.className = 'ui2-marquee'; bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<div class="ui2-marquee-track">' + half + half + '</div>';
    var hero = main.querySelector('.hero');
    if (hero && hero.nextSibling) main.insertBefore(bar, hero.nextSibling);
    else main.insertBefore(bar, main.firstChild);
  }

  function profile() {
    var panel = document.querySelector('.oc-panel');
    if (!panel || panel.querySelector('.ui2-vname')) return;
    var name = document.createElement('span');
    name.className = 'ui2-vname'; name.textContent = 'cuhme — LV 19';
    var badge = document.createElement('span');
    badge.className = 'ui2-badge'; badge.innerHTML = HEART + '<span>Determination</span>';
    panel.appendChild(name); panel.appendChild(badge);
  }

  function reveal() {
    if (reduced || !('IntersectionObserver' in window)) return;
    var els = document.querySelectorAll('.panel,.apps-section,.freelance-panel,.arcade-panel,.x-sec,.hub-card,.game-card,.app-card,.char-card,.wp-card,.feat-card');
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
      document.querySelectorAll('.ui2-reveal:not(.ui2-in)').forEach(function (el) { el.classList.add('ui2-in'); });
    }, 3500);
  }

  function tilt() {
    if (reduced || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    document.querySelectorAll('.hub-card,.game-card,.app-card,.char-card,.wp-card,.feat-card,.social').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'translate(-3px,-3px) perspective(700px) rotateX(' + (-y * 7) + 'deg) rotateY(' + (x * 7) + 'deg)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  function init() { marquee(); profile(); reveal(); tilt(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
