/* cuhme live fox companion — self-contained, no dependencies.
   A cute orange fox that follows your cursor, sits when idle, runs while
   you scroll, talks when clicked, and gets sleepy at night (Tehran time).
   Double-click the fox to hide it; a tiny paw button brings it back. */
(function () {
  'use strict';
  if (window.__cuhmeFox) return;
  window.__cuhmeFox = true;

  var HIDDEN_KEY = 'cuhme-fox-hidden';
  var GREETED_KEY = 'cuhme-fox-greeted';

  function lang() {
    try {
      var l = localStorage.getItem('lang');
      if (l === 'fa' || l === 'en') return l;
    } catch (e) {}
    return document.documentElement.lang === 'en' ? 'en' : 'fa';
  }

  var LINES = {
    fa: [
      'سلام! من روباه cuhme‌ام 🦊',
      'ابزارها رو دیدی؟ خیلی باحالن!',
      'نارنجی بهترین رنگه، نه؟ 🧡',
      'آرمین این سایت رو با عشق ساخته 😊',
      'یه کم استراحت کن، تایمر تمرکز هست!',
      'دنبالم بیا، نشونت می‌دم کجا چی هست!',
      'روباه‌ها عاشق بازی‌های low-poly‌ان 🎮',
      'اگه پروژه داری، آرمین رو خبر کن!',
      'مبدل تاریخ شمسی رو امتحان کردی؟',
      'هوای تهران رو از بات تلگرام بپرس 🌤️'
    ],
    en: [
      "Hi! I'm the cuhme fox 🦊",
      'Have you seen the tools? They are fun!',
      'Orange is the best color, right? 🧡',
      'Armin built this site with love 😊',
      'Take a break — try the focus timer!',
      'Follow me, I will show you around!',
      'Foxes love low-poly games 🎮',
      'Got a project? Tell Armin!',
      'Tried the Jalali date converter yet?',
      'Ask the Telegram bot about Tehran weather 🌤️'
    ]
  };
  var PAGE_LINES = {
    fa: {
      tools: 'تایمر تمرکز رو امتحان کن، خیلی خوبه ⏱️',
      arcade: 'بیا بازی کنیم! کدوم بازی رو دوست داری؟ 🎮',
      freelance: 'پروژه داری؟ آرمین رو استخدام کن! 💼',
      '404': 'اوه، گم شدی؟ بیا برگردیم خونه 🏠',
      index: 'خوش اومدی به cuhm.fun 🦊🧡'
    },
    en: {
      tools: 'Try the focus timer, it is great ⏱️',
      arcade: "Let's play! Which game do you like? 🎮",
      freelance: 'Got a project? Hire Armin! 💼',
      '404': 'Oops, lost? Let us go home 🏠',
      index: 'Welcome to cuhm.fun 🦊🧡'
    }
  };
  function pageKey() {
    var p = location.pathname.split('/').pop().replace(/\.html$/, '');
    return PAGE_LINES.fa[p] ? p : 'index';
  }

  function tehranHour() {
    try {
      return parseInt(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tehran', hour: 'numeric', hour12: false
      }).format(new Date()), 10) % 24;
    } catch (e) { return new Date().getHours(); }
  }
  function isNight() { var h = tehranHour(); return h >= 22 || h < 6; }

  var reduced = false;
  try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var coarse = false;
  try { coarse = window.matchMedia('(pointer: coarse)').matches; } catch (e) {}
  var SIZE = coarse ? 52 : 64;

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '#cuhme-fox{position:fixed;left:0;top:0;width:' + SIZE + 'px;height:' + SIZE + 'px;z-index:60;pointer-events:none;will-change:transform}',
    '#cuhme-fox .fox-hit{position:absolute;inset:0;pointer-events:auto;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
    '#cuhme-fox .fox-inner{position:absolute;inset:0;transform-origin:50% 92%;transition:transform .35s ease}',
    '#cuhme-fox svg{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 6px 10px rgba(249,115,22,.35))}',
    '#cuhme-fox .fox-tail{transform-origin:82% 78%}',
    '#cuhme-fox .fox-ear-l{transform-origin:26% 24%}',
    '#cuhme-fox .fox-ear-r{transform-origin:74% 24%}',
    '#cuhme-fox .fox-eye{transform-origin:center;transform-box:fill-box;transition:transform .12s ease}',
    '#cuhme-fox.blink .fox-eye,#cuhme-fox.sleepy .fox-eye{transform:scaleY(.08)}',
    '#cuhme-fox.walking .fox-inner{animation:cuhme-fox-bob .42s ease-in-out infinite}',
    '#cuhme-fox.running .fox-inner{animation:cuhme-fox-bob .2s ease-in-out infinite}',
    '#cuhme-fox.walking .fox-tail,#cuhme-fox.running .fox-tail{animation:cuhme-fox-wag .42s ease-in-out infinite}',
    '#cuhme-fox.sitting .fox-inner{transform:scale(1.06,.86)}',
    '#cuhme-fox.sitting .fox-tail{animation:cuhme-fox-wag 2.4s ease-in-out infinite}',
    '#cuhme-fox .fox-ear-l{animation:cuhme-fox-twitch 7s ease-in-out infinite}',
    '#cuhme-fox.jumping .fox-inner{animation:cuhme-fox-jump .55s ease}',
    '@keyframes cuhme-fox-bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}',
    '@keyframes cuhme-fox-wag{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(11deg)}}',
    '@keyframes cuhme-fox-twitch{0%,92%,100%{transform:rotate(0)}94%{transform:rotate(-13deg)}96%{transform:rotate(7deg)}98%{transform:rotate(0)}}',
    '@keyframes cuhme-fox-jump{0%{transform:translateY(0) scale(1,1)}35%{transform:translateY(-26px) scale(.94,1.08)}65%{transform:translateY(0) scale(1.1,.86)}100%{transform:translateY(0) scale(1,1)}}',
    '#cuhme-fox-bubble{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(4px);max-width:190px;width:max-content;padding:8px 12px;border-radius:14px;background:rgba(43,26,12,.88);border:1px solid rgba(249,115,22,.55);color:#fff6ec;font-size:13px;line-height:1.55;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.35);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;pointer-events:none;transition:opacity .25s ease,transform .25s ease}',
    '#cuhme-fox-bubble.show{opacity:1;transform:translateX(-50%) translateY(0)}',
    '#cuhme-fox-bubble.below{bottom:auto;top:calc(100% + 8px)}',
    '#cuhme-fox-bubble[dir="rtl"]{font-family:inherit}',
    '.cuhme-fox-heart{position:fixed;z-index:61;pointer-events:none;font-size:15px;will-change:transform,opacity}',
    '#cuhme-fox-paw{position:fixed;left:14px;bottom:14px;z-index:60;width:38px;height:38px;border-radius:50%;border:1px solid rgba(249,115,22,.55);background:rgba(43,26,12,.85);color:#fb923c;font-size:18px;line-height:1;cursor:pointer;display:none;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.35);-webkit-tap-highlight-color:transparent}',
    '#cuhme-fox-paw.show{display:flex}',
    '@media (prefers-reduced-motion: reduce){#cuhme-fox .fox-inner,#cuhme-fox .fox-tail,#cuhme-fox .fox-ear-l{animation:none!important;transition:none}}'
  ].join('\n');
  document.head.appendChild(css);

  /* ---------- fox svg (favicon style: orange, cream muzzle, teal eyes) ---------- */
  var foxSvg =
    '<svg viewBox="0 0 64 64" aria-hidden="true">' +
      '<g class="fox-tail">' +
        '<path d="M46 44 C58 42 62 32 58 22 C64 34 60 50 48 54 Z" fill="#ea580c"/>' +
        '<path d="M58 22 C60 27 60 32 58 37 C56 32 56 27 58 22 Z" fill="#fff6ec"/>' +
      '</g>' +
      '<g class="fox-ear-l"><path d="M10 6 L25 19 L13 30 Z" fill="#ea580c"/><path d="M13.5 12 L21 19.5 L15.5 25.5 Z" fill="#431407"/></g>' +
      '<g class="fox-ear-r"><path d="M54 6 L39 19 L51 30 Z" fill="#ea580c"/><path d="M50.5 12 L43 19.5 L48.5 25.5 Z" fill="#431407"/></g>' +
      '<path d="M32 57 C17 49 11 38 12.5 26 C14 15 22 11 32 11 C42 11 50 15 51.5 26 C53 38 47 49 32 57 Z" fill="#f97316"/>' +
      '<path d="M32 57 C23.5 51 18.5 44.5 17.5 36 C23.5 40.5 27.5 41.5 32 41.5 C36.5 41.5 40.5 40.5 46.5 36 C45.5 44.5 40.5 51 32 57 Z" fill="#fff6ec"/>' +
      '<circle class="fox-eye" cx="22.5" cy="29.5" r="3.1" fill="#134e4a"/>' +
      '<circle class="fox-eye" cx="41.5" cy="29.5" r="3.1" fill="#134e4a"/>' +
      '<circle cx="23.6" cy="28.4" r="1" fill="#fff"/>' +
      '<circle cx="42.6" cy="28.4" r="1" fill="#fff"/>' +
      '<ellipse cx="17" cy="37" rx="3.4" ry="2.2" fill="#fb923c" opacity=".65"/>' +
      '<ellipse cx="47" cy="37" rx="3.4" ry="2.2" fill="#fb923c" opacity=".65"/>' +
      '<path d="M27.8 44.5 Q32 41.3 36.2 44.5 Q34.2 49.5 32 49.5 Q29.8 49.5 27.8 44.5 Z" fill="#1c0a00"/>' +
      '<path d="M32 49.5 Q32 52.5 28.8 52.8 M32 49.5 Q32 52.5 35.2 52.8" stroke="#1c0a00" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  var root = document.createElement('div');
  root.id = 'cuhme-fox';
  root.innerHTML =
    '<div id="cuhme-fox-bubble" role="status"></div>' +
    '<div class="fox-inner">' + foxSvg + '</div>' +
    '<div class="fox-hit" role="button" aria-label="cuhme fox" title="🦊"></div>';
  var paw = document.createElement('button');
  paw.id = 'cuhme-fox-paw';
  paw.type = 'button';
  paw.textContent = '🐾';
  paw.setAttribute('aria-label', 'Show the fox');

  function mount() {
    document.body.appendChild(root);
    document.body.appendChild(paw);
    init();
  }
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);

  function init() {
    var bubble = root.querySelector('#cuhme-fox-bubble');
    var hit = root.querySelector('.fox-hit');

    var hidden = false;
    try { hidden = localStorage.getItem(HIDDEN_KEY) === '1'; } catch (e) {}

    /* state */
    var x = window.innerWidth - SIZE - 24;
    var y = window.innerHeight - SIZE - 96;
    var tx = x, ty = y;            /* target (cursor) */
    var hasTarget = false;
    var facing = -1;               /* -1 left, 1 right (svg faces front; flip for direction) */
    var lastMoveAt = Date.now();
    var scrollingUntil = 0;
    var raf = 0;
    var awakeUntil = 0;            /* night wake-up window */
    var bubbleTimer = 0;
    var lineIdx = Math.floor(Math.random() * 10);
    var clickCount = 0;

    function nightSleepy() { return isNight() && Date.now() > awakeUntil; }

    function place() {
      root.style.transform =
        'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      var svg = root.querySelector('svg');
      svg.style.transform = 'scaleX(' + facing + ')';
    }

    function say(text, ms) {
      var l = lang();
      bubble.textContent = text;
      bubble.setAttribute('dir', l === 'fa' ? 'rtl' : 'ltr');
      bubble.classList.toggle('below', y < 110);
      bubble.classList.add('show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(function () { bubble.classList.remove('show'); }, ms || 3200);
    }

    function hearts() {
      if (reduced) return;
      var glyphs = ['🧡', '✨', '🧡', '⭐', '🧡'];
      for (var i = 0; i < glyphs.length; i++) {
        (function (i) {
          var h = document.createElement('div');
          h.className = 'cuhme-fox-heart';
          h.textContent = glyphs[i];
          h.style.left = (x + SIZE / 2 - 8) + 'px';
          h.style.top = (y - 4) + 'px';
          document.body.appendChild(h);
          var dx = (i - 2) * 22 + (Math.random() * 10 - 5);
          var dy = -56 - Math.random() * 34;
          var start = null;
          function step(ts) {
            if (!start) start = ts;
            var t = Math.min(1, (ts - start) / 950);
            h.style.transform = 'translate(' + (dx * t) + 'px,' + (dy * t) + 'px) scale(' + (1 - t * 0.35) + ')';
            h.style.opacity = String(1 - t);
            if (t < 1) requestAnimationFrame(step);
            else h.remove();
          }
          requestAnimationFrame(step);
        })(i);
      }
    }

    function setMode(mode) {
      root.classList.toggle('walking', mode === 'walking');
      root.classList.toggle('running', mode === 'running');
      root.classList.toggle('sitting', mode === 'sitting');
      root.classList.toggle('sleepy', mode === 'sleepy');
    }

    function frame() {
      raf = 0;
      if (hidden) return;
      var now = Date.now();
      var sleepy = nightSleepy();
      var scrolling = now < scrollingUntil;

      var dx = tx - (x + SIZE / 2);
      var dy = ty - (y + SIZE / 2);
      var dist = Math.hypot(dx, dy);
      var polite = coarse ? 56 : 74;      /* stop this far from the cursor */
      var moving = false;

      if (!reduced && hasTarget && dist > polite) {
        var speed = sleepy ? 0.028 : 0.085;         /* lerp factor */
        var stepX = dx * speed, stepY = dy * speed;
        var maxStep = sleepy ? 2.2 : 9;
        var stepLen = Math.hypot(stepX, stepY);
        if (stepLen > maxStep) { stepX *= maxStep / stepLen; stepY *= maxStep / stepLen; }
        x += stepX; y += stepY;
        if (Math.abs(dx) > 6) facing = dx > 0 ? 1 : -1;
        moving = Math.hypot(stepX, stepY) > 0.25;
      }

      /* keep on screen, above the bottom dock */
      x = Math.max(4, Math.min(window.innerWidth - SIZE - 4, x));
      y = Math.max(4, Math.min(window.innerHeight - SIZE - 84, y));
      place();

      var idleFor = now - lastMoveAt;
      if (sleepy && !moving) setMode('sleepy');
      else if (scrolling) setMode('running');
      else if (moving) setMode('walking');
      else if (idleFor > 4000) setMode(sleepy ? 'sleepy' : 'sitting');
      else setMode('idle');

      /* keep animating while there is somewhere to go or a state to settle */
      if (!reduced && (moving || scrolling || (hasTarget && dist > polite) || idleFor < 4500)) {
        raf = requestAnimationFrame(frame);
      }
    }
    function kick() { if (!raf && !hidden) raf = requestAnimationFrame(frame); }

    /* blinking + occasional Zzz at night */
    setInterval(function () {
      if (hidden || document.hidden) return;
      if (nightSleepy()) {
        if (Math.random() < 0.55) say('💤', 2200);
        return;
      }
      root.classList.add('blink');
      setTimeout(function () { root.classList.remove('blink'); }, 150);
    }, 3400);

    /* follow cursor / touch drag (passive, transform-only) */
    function onPoint(cx, cy) {
      tx = cx; ty = cy; hasTarget = true;
      lastMoveAt = Date.now();
      kick();
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' && e.buttons === 0) return;
      onPoint(e.clientX, e.clientY);
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) onPoint(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('scroll', function () {
      scrollingUntil = Date.now() + 650;
      lastMoveAt = Date.now();
      kick();
    }, { passive: true });
    window.addEventListener('resize', function () { kick(); }, { passive: true });

    /* click: happy jump + hearts + a line (page-aware every few clicks) */
    var lastTapAt = 0;
    hit.addEventListener('click', function () {
      var now = Date.now();
      if (now - lastTapAt < 380) {          /* double-click / double-tap hides */
        lastTapAt = 0;
        hide(true);
        return;
      }
      lastTapAt = now;
      clickCount++;
      awakeUntil = now + 45000;             /* night: wake briefly */
      lastMoveAt = now;
      root.classList.remove('jumping');
      void root.offsetWidth;                /* restart animation */
      root.classList.add('jumping');
      setTimeout(function () { root.classList.remove('jumping'); }, 600);
      hearts();
      var l = lang();
      if (clickCount % 3 === 1) say(PAGE_LINES[l][pageKey()]);
      else { say(LINES[l][lineIdx % LINES[l].length]); lineIdx++; }
      kick();
    });

    function hide(remember) {
      hidden = true;
      root.style.display = 'none';
      paw.classList.add('show');
      if (remember) { try { localStorage.setItem(HIDDEN_KEY, '1'); } catch (e) {} }
    }
    function show() {
      hidden = false;
      root.style.display = '';
      paw.classList.remove('show');
      try { localStorage.removeItem(HIDDEN_KEY); } catch (e) {}
      lastMoveAt = Date.now();
      say(lang() === 'fa' ? 'برگشتم! 🦊' : "I'm back! 🦊", 2200);
      kick();
    }
    paw.addEventListener('click', show);

    if (reduced) {                          /* static corner fox, still clickable */
      x = window.innerWidth - SIZE - 20;
      y = window.innerHeight - SIZE - 96;
      hasTarget = false;
      place();
      setMode(nightSleepy() ? 'sleepy' : 'sitting');
    } else {
      place();
      setMode('sitting');
    }

    if (hidden) hide(false);
    else {
      /* first-visit greeting */
      var greeted = false;
      try { greeted = localStorage.getItem(GREETED_KEY) === '1'; } catch (e) {}
      if (!greeted) {
        setTimeout(function () {
          if (hidden) return;
          say(lang() === 'fa' ? 'سلام! 👋 من روباه cuhme‌ام' : "Hi! 👋 I'm the cuhme fox", 3600);
          try { localStorage.setItem(GREETED_KEY, '1'); } catch (e) {}
        }, 1000);
      }
      kick();
    }
  }
})();
