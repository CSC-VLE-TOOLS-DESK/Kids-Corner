/* Kids Corner v3.13: quiz engine.
   Every lesson has a bank of 20 or more different questions. A quiz asks 10, 15, 20 or 30 of them
   (never the same question twice). Used by lesson.html and by Class mode (classroom.js).
   Questions come from: the lesson cards (card to answer and answer to card), the written questions
   in data.js (the "q" list) and, for the maths lessons, a sum maker. */
(function () {
  "use strict";
  var SIZES = [10, 15, 20, 30];
  function R(n) { return Math.floor(Math.random() * n); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function S(x) { return String(x); }
  function others(list, not) { var o = []; list.forEach(function (x) { x = S(x); if (x !== not && o.indexOf(x) < 0) o.push(x); }); return o; }

  /* ---------- numbers: three wrong answers close to the right one ---------- */
  function near(a, big) {
    var c = big ? [a + 10, a - 10, a + 20, a - 20, a + 100, a - 100] : [a + 1, a - 1, a + 2, a - 2, a + 3, a - 3, a + 10, a - 10];
    return shuf(c).filter(function (v, i, r) { return v >= 0 && v !== a && r.indexOf(v) === i; }).map(S);
  }

  /* ---------- sum maker for the maths lessons ---------- */
  function gen(L) {
    var x, y, a, q, big = false;
    if (L.gen === "add") { x = 1 + R(12); y = 1 + R(20 - x); a = x + y; q = x + " + " + y + " = ?"; }
    else if (L.gen === "sub") { x = 2 + R(19); y = 1 + R(x); a = x - y; q = x + " − " + y + " = ?"; }
    else if (L.gen === "tab") { x = L.tab[R(L.tab.length)]; y = 1 + R(10); a = x * y; q = x + " × " + y + " = ?"; }
    else if (L.gen === "muldiv") {
      var m = R(4);
      if (m === 0) { x = 2 + R(8); y = 2 + R(8); a = x * y; q = x + " × " + y + " = ?"; }
      else if (m === 1) { x = 10 + R(16); y = 2 + R(4); a = x * y; q = x + " × " + y + " = ?"; }
      else { x = 2 + R(9); y = 2 + R(9); a = x; q = (x * y) + " ÷ " + y + " = ?"; }
    }
    else if (L.gen === "add3") {
      big = true;
      if (R(2)) { x = (1 + R(8)) * 100 + R(10) * 10; y = (1 + R(8)) * 100 + R(10) * 10; a = x + y; q = x + " + " + y + " = ?"; }
      else { x = (5 + R(5)) * 100 + R(10) * 10; y = (1 + R(4)) * 100 + R(10) * 10; a = x - y; q = x + " − " + y + " = ?"; }
    }
    return { q: q, a: S(a), d: near(a, big) };
  }

  /* ---------- questions made from the lesson cards ---------- */
  function cardItems(L) {
    var c = L.cards || [], out = [], fronts = c.map(function (k) { return S(k[0]); }), backs = c.map(function (k) { return S(k[1]); });
    if (L.qt) c.forEach(function (k) {
      out.push({ q: L.qt.replace("{b}", k[0]), a: S(k[1]), d: others(backs, S(k[1])) });
    });
    if (L.rt) {
      var nb = {}, nf = {};
      backs.forEach(function (v) { nb[v] = (nb[v] || 0) + 1; });
      fronts.forEach(function (v) { nf[v] = (nf[v] || 0) + 1; });
      c.forEach(function (k) {
        var b = S(k[1]), f = S(k[0]);
        if (nb[b] > 1 || nf[f] > 1) return;           /* two cards share the answer: skip, it would be unfair */
        if (L.rsplit) { var p = b.split(L.rsplit); b = p[1] || b; }
        out.push({ q: L.rt.replace("{b}", b), a: f, d: others(fronts, f) });
      });
    }
    return out;
  }
  function writtenItems(L) {
    return (L.q || []).map(function (x) {
      var a = S(x[1][x[2]]);
      return { q: x[0], a: a, d: others(x[1], a) };
    });
  }
  function pool(L) {
    var items = (L.gen ? [] : cardItems(L)).concat(writtenItems(L)), seen = {}, out = [];
    items.forEach(function (it) { if (!seen[it.q]) { seen[it.q] = 1; out.push(it); } });
    return out;
  }
  function toQ(it) {
    var o = [it.a].concat(shuf(it.d).slice(0, 3));
    return { q: it.q, o: shuf(o), a: it.a };
  }

  /* how many different questions this lesson has (maths lessons make new sums, so we allow up to 30) */
  function bank(L) { return L.gen ? 30 : pool(L).length; }
  function sizes(L) { var b = bank(L); return SIZES.filter(function (n) { return n <= b; }); }
  function pick(L, want) {
    var s = sizes(L), best = s[0] || 10;
    s.forEach(function (n) { if (n <= want) best = n; });
    return best;
  }
  function saved() { try { return +localStorage.getItem("kc_qn") || 10; } catch (e) { return 10; } }
  function save(n) { try { localStorage.setItem("kc_qn", String(n)); } catch (e) { } }

  function build(L, N) {
    var items = [];
    if (L.gen) {
      var seen = {}, g = 0;
      while (items.length < N && g++ < 800) { var it = gen(L); if (seen[it.q]) continue; seen[it.q] = 1; items.push(it); }
    } else {
      items = shuf(pool(L)).slice(0, N);
    }
    return items.map(toQ);
  }

  /* ---------- Class mode: at least min boards (12). Small lessons get a revision round ---------- */
  function deck(L, min) {
    min = min || 12;
    var base = (L.cards || []).slice(0, 26), out = base.slice();
    if (out.length >= min) return out;
    if (L.gen && L.gen !== "tab") {
      var seen = {}, g = 0;
      out.forEach(function (k) { seen[S(k[0])] = 1; });
      while (out.length < min && g++ < 400) {
        var it = gen(L);
        if (seen[it.q.replace(" = ?", "")]) continue;
        seen[it.q.replace(" = ?", "")] = 1;
        out.push([it.q.replace(" = ?", ""), it.a, ""]);
      }
      return out;
    }
    while (out.length < min) {
      var round = shuf(base);
      if (out.length && round.length > 1 && S(round[0][0]) === S(out[out.length - 1][0])) round.push(round.shift());
      out = out.concat(round);
    }
    return out;
  }

  window.KCQuiz = { SIZES: SIZES, build: build, bank: bank, sizes: sizes, pick: pick, saved: saved, save: save, deck: deck };
})();
