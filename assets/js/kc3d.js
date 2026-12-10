/* Kids Corner v3.9/v3.10: Candy 3D helper (same ideas as SevaSphere candy3d.js).
   1. Click ripple on every button.
   2. Cards tilt toward the mouse (CSS reads --rx and --ry from assets/css/kc3d.css).
   Works for cards that are drawn later by other scripts, because it listens on the document. */
(function () {
  'use strict';
  if (window.__kc3d) return; window.__kc3d = 1;
  /* ---------- 0. mark the menu link of the page you are on ---------- */
  function markCurrent() {
    try {
      var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
      var links = document.querySelectorAll('.top nav a');
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        if (a.host !== location.host) continue;
        var page = (a.pathname.split('/').pop() || 'index.html').toLowerCase();
        var hash = a.hash;
        if (page === here && (!hash || hash === '#home')) { a.setAttribute('aria-current', 'page'); break; }
      }
    } catch (e) { }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', markCurrent); else markCurrent();

  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (calm) return;

  /* ---------- 1. ripple ---------- */
  var SEL = '.btn,.seva-btn,.play,.sa,.soc a,.cm .bk,.kc-tb,.kc-back,.kc-tab,.tab,.tabs2 button,.tb button,.ctl button,' +
            '.cm .fl button,.sj,.opt,.rw,.mic,.say,.snd,.xrp,.pk,.ask,.kb,.kb-say,.kc-lbtn,.kc-start,.kc-mini,.kl-nav,' +
            '.sa-more,.ks-back,#ssbar a,#ssbar button,#ssnav a,#ssnav button';

  function isLight(el) {
    var c = getComputedStyle(el).backgroundColor, m = c && c.match(/[\d.]+/g);
    if (!m) return true;
    var a = m.length > 3 ? +m[3] : 1;
    if (a < 0.35) return true;
    return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) > 215;
  }

  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest(SEL);
    if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
    var r = b.getBoundingClientRect();
    if (!r.width || !r.height || r.width > 600) return;
    var d = Math.max(r.width, r.height) * 2.2, s = document.createElement('span');
    s.className = 'cd-ring' + (isLight(b) ? ' lt' : '');
    s.setAttribute('aria-hidden', 'true');
    s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    var restore = null;
    if (getComputedStyle(b).position === 'static') { b.style.position = 'relative'; restore = true; }
    b.classList.add('cd-rip');
    b.appendChild(s);
    setTimeout(function () {
      if (s.parentNode) s.parentNode.removeChild(s);
      if (!b.querySelector('.cd-ring')) {
        b.classList.remove('cd-rip');
        if (restore) b.style.position = '';
      }
    }, 650);
  }, { passive: true });

  /* ---------- 2. card tilt (mouse only) ---------- */
  if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var TILT = '.card,.kc-card,.mc,.promo', cur = null, raf = 0, px = 0, py = 0;

  function reset(el) {
    if (!el) return;
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
  }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var el = e.target.closest && e.target.closest(TILT);
    if (cur && cur !== el) reset(cur);
    cur = el;
    if (!el) return;
    px = e.clientX; py = e.clientY;
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      if (!cur) return;
      var r = cur.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var x = (px - r.left) / r.width - 0.5, y = (py - r.top) / r.height - 0.5;
      cur.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
      cur.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
    });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { reset(cur); cur = null; });
  window.addEventListener('blur', function () { reset(cur); cur = null; });
})();
