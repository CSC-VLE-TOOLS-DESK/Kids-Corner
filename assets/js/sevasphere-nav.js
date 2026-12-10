/* Kids Corner: Back + SevaSphere Home bar (v4.21). Loaded on every page. Styles are in assets/css/sevasphere-candy.css */
(function () {
  if (window.__ssNav) return; window.__ssNav = 1;
  var HOME = 'https://csc-vle-tools-desk.github.io/SevaSphere/';
  function back() { var ok = false; try { ok = !!document.referrer && history.length > 1; } catch (e) { } if (ok) history.back(); else location.href = HOME; }
  function go() {
    if (document.getElementById('ssbar')) return;
    var bar = document.createElement('div'); bar.id = 'ssbar';
    bar.innerHTML = '<button type="button" id="ssBack" aria-label="Go back">← Back</button><a class="h" href="' + HOME + '" aria-label="SevaSphere Home">🏠 SevaSphere Home</a><small>Kids Corner by SevaSphere</small>';
    document.body.insertBefore(bar, document.body.firstChild);
    var fab = document.createElement('div'); fab.id = 'ssfab';
    fab.innerHTML = '<button type="button" id="ssBack2" aria-label="Go back">←</button><a href="' + HOME + '" aria-label="SevaSphere Home">🏠</a>';
    document.body.appendChild(fab);
    document.getElementById('ssBack').onclick = back; document.getElementById('ssBack2').onclick = back;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
