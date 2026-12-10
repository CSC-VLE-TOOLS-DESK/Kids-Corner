/* SevaSphere navigation bar for Kids Corner (v4.21)
   Adds two big buttons at the top: "Back" and "SevaSphere Home".
   Add ONE line before </body> in the Kids Corner index.html:   <script src="sevasphere-nav.js"></script> */
(function () {
  if (window.__ssNav) return; window.__ssNav = 1;
  var HOME = 'https://csc-vle-tools-desk.github.io/SevaSphere/';
  var css = '#ssnav{position:fixed;top:8px;left:8px;z-index:2147483000;display:flex;gap:8px;font:800 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
    '#ssnav a,#ssnav button{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:14px;padding:10px 14px;color:#fff;text-decoration:none;cursor:pointer;font:inherit;' +
    'background:linear-gradient(160deg,#60a5fa,#2563eb);box-shadow:0 4px 0 #1e3a8a,0 8px 14px rgba(37,99,235,.4);text-shadow:0 1px 1px rgba(0,0,0,.35)}' +
    '#ssnav a.h{background:linear-gradient(160deg,#fbbf24,#f97316);box-shadow:0 4px 0 #9a3412,0 8px 14px rgba(249,115,22,.45)}' +
    '#ssnav a:hover,#ssnav button:hover{filter:brightness(1.1);transform:translateY(-2px)}#ssnav a:active,#ssnav button:active{transform:translateY(3px);box-shadow:none}' +
    '#ssnav a:focus-visible,#ssnav button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '@media(max-width:520px){#ssnav{top:6px;left:6px;gap:6px}#ssnav a,#ssnav button{padding:9px 11px;font-size:13px}#ssnav .t{display:none}}@media print{#ssnav{display:none}}';
  function go() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var n = document.createElement('div'); n.id = 'ssnav';
    n.innerHTML = '<button type="button" id="ssBack" aria-label="Go back"><span aria-hidden="true">\u2190</span><span class="t">Back</span></button>' +
      '<a class="h" href="' + HOME + '" aria-label="SevaSphere Home"><span aria-hidden="true">\ud83c\udfe0</span><span class="t">SevaSphere Home</span></a>';
    document.body.appendChild(n);
    document.getElementById('ssBack').onclick = function () {
      var ok = false; try { ok = !!document.referrer && history.length > 1; } catch (e) { }
      if (ok) history.back(); else location.href = HOME;
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
