/* Révision Brevet — ateliers : automatismes de maths, carte de France, réécriture, rédaction, développement construit.
   Module branché par js/app.js (window.PlusModules) ; données : data/carte.js, data/ateliers.js. Progression dans S.plus. */
(function () {
'use strict';
(window.PlusModules = window.PlusModules || []).push(function (E) {
  var V = E.V, ACT = E.ACT, esc = E.esc, norm = E.norm, $ = E.$, shuffle = E.shuffle, pick = E.pick;
  function P() { var S = E.state(); if (!S.plus || typeof S.plus !== 'object') S.plus = {}; ['auto', 'carte', 'reec', 'red', 'dev'].forEach(function (k) { if (!S.plus[k] || typeof S.plus[k] !== 'object' || Array.isArray(S.plus[k])) S.plus[k] = {}; }); return S.plus; }
  function quest(k, n) { if (window.PlusJeu) window.PlusJeu.quest(k, n); }
  function addNav(group, items, after) {
    var g = E.NAV.filter(function (x) { return x[0] === group; })[0]; if (!g) return;
    items.forEach(function (it) { if (g[1].some(function (x) { return x[0] === it[0]; })) return; var i = g[1].map(function (x) { return x[0]; }).indexOf(after); if (i >= 0) { g[1].splice(i + 1, 0, it); after = it[0]; } else g[1].push(it); });
  }
  addNav('S\'entraîner', [['automatismes', 'Automatismes de maths']], 'exos');
  addNav('S\'entraîner', [['reecriture', 'Réécriture'], ['redaction', 'Rédaction'], ['devconstruit', 'Développement construit'], ['carte', 'Carte de France']], 'francais');
  Object.assign(E.ICO, {
    automatismes: 'M12 7v5l3 2 M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18 M5 3 2 6 M19 3l3 3',
    reecriture: 'M4 20h4L19 9l-4-4L4 16z M3 4h8 M3 8h5',
    redaction: 'M6 3h9l4 4v14H6z M9 10h7 M9 14h7 M9 18h4',
    devconstruit: 'M4 5h16 M4 10h10 M4 15h16 M4 20h8',
    carte: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14'
  });
  function fmt(x) { var r = Math.round(x * 1000) / 1000; return String(r).replace('-', '−').replace('.', ','); }
  function r(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function frac(n, d) { var g = pgcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? fmt(n) : fmt(n) + '/' + d; }

  /* ───── 1) Automatismes de maths (partie 1 de l'épreuve depuis 2026 : 20 min, sans calculatrice, 6 points) ───── */
  var GEN = [
    ['Priorités', function () { var a = r(2, 9), b = r(2, 9), c = r(2, 9); return { q: 'Calcule : ' + a + ' + ' + b + ' × ' + c, v: a + b * c, ex: 'La multiplication est prioritaire : ' + b + ' × ' + c + ' = ' + b * c + ', puis ' + a + ' + ' + b * c + ' = ' + (a + b * c) + '.', faux: [(a + b) * c] }; }],
    ['Priorités', function () { var a = r(6, 15), b = r(1, 5), c = r(2, 6); return { q: 'Calcule : (' + a + ' − ' + b + ') × ' + c, v: (a - b) * c, ex: 'Les parenthèses d\'abord : ' + (a - b) + ' × ' + c + ' = ' + (a - b) * c + '.', faux: [a - b * c] }; }],
    ['Nombres relatifs', function () { var a = r(2, 9), b = r(2, 9); return { q: 'Calcule : (−' + a + ') × (−' + b + ')', v: a * b, ex: 'Deux nombres de même signe : le produit est positif. ' + a + ' × ' + b + ' = ' + a * b + '.', faux: [-a * b] }; }],
    ['Nombres relatifs', function () { var a = r(5, 15), b = r(1, 4); return { q: 'Calcule : −' + a + ' + ' + b, v: b - a, ex: 'On part de −' + a + ' et on avance de ' + b + ' : on obtient ' + fmt(b - a) + '.', faux: [a - b, -(a + b)] }; }],
    ['Fractions', function () { var d = pick([3, 4, 5, 6, 7, 8, 9]), a = r(1, d - 1), b = r(1, d - 1); return { q: 'Calcule et donne le résultat sous forme de fraction : ' + a + '/' + d + ' + ' + b + '/' + d, v: (a + b) / d, f: true, rep: frac(a + b, d), ex: 'Même dénominateur : on additionne les numérateurs. ' + a + ' + ' + b + ' = ' + (a + b) + ', donc ' + (a + b) + '/' + d + (pgcd(a + b, d) > 1 ? ' = ' + frac(a + b, d) : '') + '.', faux: [(a + b) / (2 * d)] }; }],
    ['Fractions', function () { var d = pick([2, 3, 4, 5]), n = r(1, d - 1), k = d * r(2, 12); return { q: 'Calcule : ' + n + '/' + d + ' de ' + k, v: k / d * n, ex: k + ' ÷ ' + d + ' = ' + k / d + ', puis × ' + n + ' = ' + k / d * n + '.', faux: [k / n * d, k - n] }; }],
    ['Pourcentages', function () { var t = pick([10, 20, 25, 50, 75, 30]), n = 20 * r(2, 15); return { q: 'Calcule ' + t + ' % de ' + n + '.', v: n * t / 100, ex: t + ' % de ' + n + ' = ' + n + ' × ' + t + ' ÷ 100 = ' + fmt(n * t / 100) + '.', faux: [n * t / 10, n + t] }; }],
    ['Pourcentages', function () { var t = pick([10, 20, 25, 50]), p = 20 * r(2, 10), up = Math.random() < .5; return { q: 'Un article coûte ' + p + ' €. Son prix ' + (up ? 'augmente' : 'baisse') + ' de ' + t + ' %. Quel est son nouveau prix (en €) ?', v: p * (1 + (up ? 1 : -1) * t / 100), ex: (up ? 'Augmenter' : 'Baisser') + ' de ' + t + ' %, c\'est multiplier par ' + fmt(1 + (up ? 1 : -1) * t / 100) + ' : ' + p + ' × ' + fmt(1 + (up ? 1 : -1) * t / 100) + ' = ' + fmt(p * (1 + (up ? 1 : -1) * t / 100)) + ' €.', faux: [p + (up ? 1 : -1) * t, p * t / 100] }; }],
    ['Puissances', function () { var a = r(-4, 6), b = r(-4, 6); return { q: 'Complète : 10^' + a + ' × 10^' + b + ' = 10^… (donne l\'exposant)', v: a + b, ex: 'On additionne les exposants : ' + a + ' + ' + (b < 0 ? '(' + b + ')' : b) + ' = ' + (a + b) + '.', faux: [a * b, a - b] }; }],
    ['Puissances', function () { var m = pick([12, 25, 35, 48, 72]), k = r(2, 5), n = m * Math.pow(10, k); return { q: 'Écris ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' en notation scientifique : ' + fmt(m / 10) + ' × 10^… (donne l\'exposant)', v: k + 1, ex: 'On place la virgule après le premier chiffre : la virgule recule de ' + (k + 1) + ' rangs.', faux: [k, k + 2] }; }],
    ['Conversions', function () { var c = pick([['km', 'm', 1000], ['m', 'cm', 100], ['L', 'cL', 100], ['kg', 'g', 1000], ['m²', 'dm²', 100], ['dm³', 'L', 1]]), x = pick([1.5, 2.5, 3.2, 0.8, 4.25, 12]); return { q: 'Convertis : ' + fmt(x) + ' ' + c[0] + ' = … ' + c[1], v: x * c[2], ex: '1 ' + c[0] + ' = ' + c[2] + ' ' + c[1] + ', donc ' + fmt(x) + ' × ' + c[2] + ' = ' + fmt(x * c[2]) + ' ' + c[1] + '.', faux: [x * c[2] / 10, x * c[2] * 10] }; }],
    ['Conversions', function () { var h = pick([1.5, 2.25, 0.75, 1.2, 3.5, 0.25]); return { q: 'Convertis ' + fmt(h) + ' h en minutes.', v: h * 60, ex: '1 h = 60 min, donc ' + fmt(h) + ' × 60 = ' + fmt(h * 60) + ' min. (Attention : 1,5 h = 1 h 30 min.)', faux: [h * 100, Math.floor(h) * 60 + Math.round((h % 1) * 10)] }; }],
    ['Équations', function () { var x = r(-5, 9), a = r(2, 7), b = r(-9, 9), c = a * x + b; return { q: 'Résous : ' + a + 'x ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' = ' + fmt(c) + '. Donne la valeur de x.', v: x, ex: a + 'x = ' + fmt(c) + ' ' + (b < 0 ? '+ ' + -b : '− ' + b) + ' = ' + fmt(a * x) + ', puis x = ' + fmt(a * x) + ' ÷ ' + a + ' = ' + fmt(x) + '.', faux: [(c + b) / a, c - b - a] }; }],
    ['Proportionnalité', function () { var u = pick([1.5, 2, 2.5, 3, 4]), n = r(2, 5), m = r(6, 12); return { q: n + ' cahiers coûtent ' + fmt(u * n) + ' €. Combien coûtent ' + m + ' cahiers (en €) ?', v: u * m, ex: 'Un cahier coûte ' + fmt(u * n) + ' ÷ ' + n + ' = ' + fmt(u) + ' €, donc ' + m + ' cahiers coûtent ' + fmt(u * m) + ' €.', faux: [u * n + m - n, u * (m + 1)] }; }],
    ['Statistiques', function () { var L, s; do { L = [r(4, 18), r(4, 18), r(4, 18), r(4, 18)]; s = L.reduce(function (a, b) { return a + b; }, 0); } while (s % 4); return { q: 'Calcule la moyenne de : ' + L.join(' ; '), v: s / 4, ex: 'Somme = ' + s + ', puis ' + s + ' ÷ 4 = ' + s / 4 + '.', faux: [s, (Math.max.apply(null, L) + Math.min.apply(null, L)) / 2] }; }],
    ['Statistiques', function () { var L = [r(1, 20), r(1, 20), r(1, 20), r(1, 20), r(1, 20)], T = L.slice().sort(function (a, b) { return a - b; }); return { q: 'Quelle est la médiane de la série : ' + L.join(' ; ') + ' ?', v: T[2], ex: 'On range la série : ' + T.join(' ; ') + '. La valeur du milieu (3e sur 5) est ' + T[2] + '.', faux: [L[2], T.reduce(function (a, b) { return a + b; }, 0) / 5] }; }],
    ['Probabilités', function () { var a = r(1, 6), b = r(1, 8); return { q: 'Un sac contient ' + a + ' boule' + (a > 1 ? 's' : '') + ' rouge' + (a > 1 ? 's' : '') + ' et ' + b + ' boule' + (b > 1 ? 's' : '') + ' bleue' + (b > 1 ? 's' : '') + '. On tire une boule au hasard. Quelle est la probabilité qu\'elle soit rouge ? (fraction)', v: a / (a + b), f: true, rep: frac(a, a + b), ex: 'Issues favorables ÷ issues possibles = ' + a + '/' + (a + b) + (pgcd(a, a + b) > 1 ? ' = ' + frac(a, a + b) : '') + '.', faux: [a / b] }; }],
    ['Aires et périmètres', function () { var b = r(3, 12), h = 2 * r(2, 6); return { q: 'Calcule l\'aire (en cm²) d\'un triangle de base ' + b + ' cm et de hauteur ' + h + ' cm.', v: b * h / 2, ex: 'Aire = base × hauteur ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + b * h / 2 + ' cm².', faux: [b * h, b + h] }; }],
    ['Aires et périmètres', function () { var L = r(3, 15), l = r(2, 9); return { q: 'Calcule le périmètre (en cm) d\'un rectangle de longueur ' + L + ' cm et de largeur ' + l + ' cm.', v: 2 * (L + l), ex: 'Périmètre = 2 × (L + l) = 2 × ' + (L + l) + ' = ' + 2 * (L + l) + ' cm.', faux: [L * l, L + l] }; }],
    ['Racines carrées', function () { var k = r(2, 13); return { q: 'Calcule : √' + k * k, v: k, ex: k + ' × ' + k + ' = ' + k * k + ', donc √' + k * k + ' = ' + k + '.', faux: [k * k / 2] }; }],
    ['Vitesse', function () { var v = pick([40, 50, 60, 80, 90, 100, 120]), t = pick([0.5, 1.5, 2, 2.5, 3]); return { q: 'Une voiture parcourt ' + fmt(v * t) + ' km en ' + fmt(t) + ' h. Quelle est sa vitesse moyenne (en km/h) ?', v: v, ex: 'v = d ÷ t = ' + fmt(v * t) + ' ÷ ' + fmt(t) + ' = ' + v + ' km/h.', faux: [v * t * t, v * t] }; }],
    ['Arrondis', function () { var x = r(100, 999) / 100 + r(1, 9) / 1000; x = Math.round(x * 1000) / 1000; var a = Math.round(x * 10) / 10; return { q: 'Arrondis ' + fmt(x) + ' au dixième.', v: a, ex: 'On regarde le chiffre des centièmes : ' + (Math.round(x * 100) % 10 >= 5 ? '5 ou plus, on arrondit au-dessus' : 'moins de 5, on garde') + ' → ' + fmt(a) + '.', faux: [Math.floor(x * 10) / 10 === a ? a + 0.1 : Math.floor(x * 10) / 10] }; }],
    ['Calcul littéral', function () { var k = r(2, 7), a = r(1, 9), s = Math.random() < .5 ? 1 : -1; var ok = k + 'x ' + (s > 0 ? '+ ' : '− ') + k * a; return { q: 'Développe : ' + k + '(x ' + (s > 0 ? '+ ' : '− ') + a + ')', qcm: [ok, k + 'x ' + (s > 0 ? '+ ' : '− ') + a, 'x ' + (s > 0 ? '+ ' : '− ') + k * a, (k + a) + 'x'], ex: 'On multiplie chaque terme par ' + k + ' : ' + k + ' × x et ' + k + ' × ' + a + ' = ' + k * a + '.' }; }],
    ['Calcul littéral', function () { var x = r(-4, 5), a = r(2, 5), b = r(-6, 6); return { q: 'Calcule ' + a + 'x² ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' pour x = ' + fmt(x) + '.', v: a * x * x + b, ex: 'x² = ' + fmt(x) + ' × ' + fmt(x) + ' = ' + x * x + ', puis ' + a + ' × ' + x * x + ' ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' = ' + fmt(a * x * x + b) + '.', faux: [a * 2 * x + b, (a * x) * (a * x) + b] }; }]
  ];
  function parseRep(s) {
    s = String(s || '').replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/[a-zA-Zéèàù€%²³]+$/g, '').replace(',', '.');
    var m = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(s); if (m) return +m[2] ? +m[1] / +m[2] : null;
    return /^-?\d+(?:\.\d+)?$/.test(s) ? +s : null;
  }
  function serie(n) {
    var cats = shuffle(GEN.map(function (g, i) { return i; })), L = [];
    for (var i = 0; i < n; i++) { var g = GEN[cats[i % cats.length]], it = g[1](); it.cat = g[0]; if (it.qcm) { it.ok = it.qcm[0]; it.opts = shuffle(it.qcm.filter(function (o, j, a) { return a.indexOf(o) === j; })); } L.push(it); }
    return L;
  }
  window.PlusAuto = { serie: serie, fmt: fmt };
  var au = null;
  V.automatismes = function () {
    var st = P().auto;
    if (!au) return E.pageHead('Automatismes de maths', 'Depuis 2026, l\'épreuve de maths commence par une partie <b>automatismes</b> : 20 minutes, sans calculatrice, notée sur 6 points. Calcul, fractions, pourcentages, puissances, conversions, équations, statistiques, probabilités… Des séries tirées au hasard, à l\'infini.') +
      '<div class="grid"><div class="card"><h4>Entraînement libre</h4><p class="small">10 questions, sans limite de temps, correction après chaque réponse.</p><button class="btn" data-a="austart" data-v="libre">Commencer</button></div>' +
      '<div class="card"><h4>Conditions de l\'examen</h4><p class="small">10 questions en 20 minutes, sans calculatrice et sans correction avant la fin, note sur 6.</p><button class="btn" data-a="austart" data-v="exam">Commencer</button></div></div>' +
      (st.n ? '<p class="small muted">Bilan : ' + st.ok + ' bonnes réponses sur ' + st.n + (st.best != null ? ' · meilleure note en conditions d\'examen : ' + fmt(st.best) + ' / 6' : '') + '</p>' : '') +
      '<div class="card"><h4>Les réflexes à avoir</h4><ul class="small"><li>Priorités : parenthèses, puis × et ÷, puis + et −.</li><li>Pourcentages : t % de n = n × t ÷ 100 ; augmenter de t % = × (1 + t/100).</li><li>Fractions : même dénominateur pour additionner ; « de » = multiplier.</li><li>Puissances de 10 : on additionne les exposants pour un produit.</li><li>1 h = 60 min ; 1 L = 1 dm³ ; 1 m² = 100 dm².</li><li>Médiane : on range d\'abord la série.</li></ul><a class="btn ghost small" href="#exos">Exercices de maths détaillés</a></div>';
    var it = au.items[au.i];
    if (au.fini) {
      var ok = au.items.filter(function (x) { return x.juste; }).length, note = Math.round(ok / au.items.length * 6 * 4) / 4;
      return E.pageHead('Automatismes : résultat', '') + '<div class="verdict ' + (ok >= 8 ? 'good' : ok >= 5 ? 'mid' : 'bad') + '"><b>' + ok + ' / ' + au.items.length + ' — ' + fmt(note) + ' / 6</b>' + (au.mode === 'exam' ? ' · temps : ' + Math.round((au.fin - au.t0) / 60000) + ' min' : '') + '</div>' +
        '<div class="card"><ol class="small">' + au.items.map(function (x) { return '<li><b>' + esc(x.q) + '</b><br>' + (x.juste ? '<span class="tag good">juste</span> ' : '<span class="tag bad">' + (x.rep ? 'ta réponse : ' + esc(x.rep) : 'pas de réponse') + '</span> ') + 'Réponse : <b>' + esc(x.ok || (x.f ? x.repf : fmt(x.v))) + '</b> — ' + esc(x.ex) + '</li>'; }).join('') + '</ol></div>' +
        '<div class="row"><button class="btn" data-a="austart" data-v="' + au.mode + '">Nouvelle série</button><button class="btn ghost" data-a="auquit">Retour</button></div>';
    }
    var head = '<div class="row sp"><span class="eyebrow">Question ' + (au.i + 1) + ' / ' + au.items.length + ' · ' + esc(it.cat) + '</span>' + (au.mode === 'exam' ? '<span class="timer" id="autimer">' + tps(au.t0 + 20 * 60000 - Date.now()) + '</span>' : '') + '</div><div class="bar"><i style="width:' + au.i / au.items.length * 100 + '%"></i></div>';
    var rep = it.opts ? '<div class="row">' + it.opts.map(function (o) { var c = it.fait ? (o === it.ok ? ' on' : o === it.rep ? ' rec' : '') : ''; return '<button class="btn ghost' + c + '" data-a="auqcm" data-v="' + esc(o) + '"' + (it.fait ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div>'
      : '<div class="row"><input id="aurep" inputmode="text" autocomplete="off" placeholder="' + (it.f ? 'ex. 3/4' : 'ta réponse') + '" value="' + esc(it.rep || '') + '"' + (it.fait ? ' disabled' : '') + ' style="max-width:14rem"><button class="btn" data-a="aucheck"' + (it.fait ? ' disabled' : '') + '>Valider</button></div>';
    var fb = it.fait && au.mode === 'libre' ? '<div class="verdict ' + (it.juste ? 'good' : 'bad') + '"><b>' + (it.juste ? 'Juste !' : 'Réponse : ' + esc(it.ok || (it.f ? it.repf : fmt(it.v)))) + '</b> — ' + esc(it.ex) + '</div>' : '';
    return E.pageHead('Automatismes de maths', au.mode === 'exam' ? 'Conditions de l\'examen : sans calculatrice, 20 minutes.' : 'Entraînement libre : correction après chaque question.') +
      '<div class="card frq">' + head + '<p class="frbig">' + esc(it.q) + '</p>' + rep + fb + '</div>' +
      '<div class="row">' + (it.fait || au.mode === 'exam' ? '<button class="btn" data-a="aunext">' + (au.i + 1 < au.items.length ? 'Question suivante →' : 'Voir le résultat') + '</button>' : '') + '<button class="btn ghost small" data-a="auquit">Arrêter</button></div>';
  };
  function tps(ms) { ms = Math.max(0, ms); var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ' min ' + ('0' + s % 60).slice(-2) + ' s'; }
  ACT.austart = function (el) { au = { mode: el.dataset.v, items: serie(10), i: 0, t0: Date.now() }; au.items.forEach(function (x) { if (x.f) x.repf = x.rep; x.rep = ''; }); E.rerender(); var i = $('#aurep'); if (i) i.focus(); };
  ACT.auquit = function () { au = null; E.rerender(); };
  function auJuger(it, val) {
    it.rep = val; it.fait = true;
    if (it.opts) it.juste = val === it.ok;
    else { var x = parseRep(val); it.juste = x != null && Math.abs(x - it.v) < 1e-9; }
    var st = P().auto; st.n = (st.n || 0) + 1; if (it.juste) st.ok = (st.ok || 0) + 1;
  }
  ACT.aucheck = function () { var it = au.items[au.i], v = ($('#aurep') || {}).value || ''; if (!v.trim() && au.mode === 'libre') { E.toast('Écris ta réponse.'); return; } auJuger(it, v.trim()); E.save(); if (au.mode === 'exam') ACT.aunext(); else { E.rerender(); var b = document.querySelector('[data-a="aunext"]'); if (b) b.focus(); } };
  ACT.auqcm = function (el) { var it = au.items[au.i]; if (it.fait) return; auJuger(it, el.dataset.v); E.save(); if (au.mode === 'exam') ACT.aunext(); else E.rerender(); };
  ACT.aunext = function () {
    var it = au.items[au.i]; if (!it.fait) { var v = ($('#aurep') || {}).value || ''; auJuger(it, v.trim()); }
    au.i++; if (au.i >= au.items.length) aufin(); E.rerender(); var i = $('#aurep'); if (i) i.focus();
  };
  function aufin() {
    au.i = au.items.length - 1; au.fini = true; au.fin = Date.now();
    var ok = au.items.filter(function (x) { return x.juste; }).length, st = P().auto;
    if (au.mode === 'exam') { var note = Math.round(ok / au.items.length * 6 * 4) / 4; if (st.best == null || note > st.best) st.best = note; }
    st.series = (st.series || 0) + 1; if (ok === au.items.length) st.parfait = (st.parfait || 0) + 1;
    E.dayCount('q'); quest('auto'); E.save();
  }
  setInterval(function () {
    if (!au || au.fini || au.mode !== 'exam') return;
    var rest = au.t0 + 20 * 60000 - Date.now(), t = $('#autimer');
    if (t) { t.textContent = tps(rest); t.classList.toggle('low', rest < 120000); }
    if (rest <= 0) { au.items.forEach(function (x) { if (!x.fait) auJuger(x, ''); }); aufin(); if (E.curRoute() === 'automatismes') E.rerender(); E.toast('Temps écoulé : la série est corrigée.'); }
  }, 1000);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'aurep' && au && !au.items[au.i].fait) { e.preventDefault(); ACT.aucheck(); } });

  /* ───── 2) Carte de France interactive ───── */
  var CT = window.FRANCE_CONTOUR || [], VI = window.VILLES || [], ca = null;
  function proj(lat, lon) { return [Math.round(((lon + 5.2) * 0.69 * 60 + 10) * 10) / 10, Math.round(((51.4 - lat) * 60 + 10) * 10) / 10]; }
  function inv(x, y) { return [51.4 - (y - 10) / 60, (x - 10) / (0.69 * 60) - 5.2]; }
  function km(a, b) { var R = 6371, t = Math.PI / 180, dl = (b[0] - a[0]) * t, dg = (b[1] - a[1]) * t, h = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * t) * Math.cos(b[0] * t) * Math.sin(dg / 2) * Math.sin(dg / 2); return 2 * R * Math.asin(Math.sqrt(h)); }
  function chemin(L, ferme) { return L.map(function (p, i) { var q = proj(p[0], p[1]); return (i ? 'L' : 'M') + q[0] + ' ' + q[1]; }).join(' ') + (ferme ? ' Z' : ''); }
  var DEC = { 'Le Havre': [-7, 0], 'Rouen': [6, 13], 'Marseille': [-7, 4], 'Toulon': [6, 14], 'Caen': [-7, 6], 'Montpellier': [-7, -6], 'Besançon': [7, 12] };   // étiquettes décalées pour ne pas se chevaucher
  function carteSvg(o) {
    var h = '<svg id="carte-svg" class="carte" viewBox="0 0 640 625" role="img" aria-label="Carte de France métropolitaine">' +
      '<path class="ct-terre" d="' + chemin(CT, true) + '"/><path class="ct-terre" d="' + chemin(window.CORSE_CONTOUR || [], true) + '"/>';
    if (o.fleuves) h += (window.FLEUVES || []).map(function (f) { var m = f[1][Math.floor(f[1].length / 2)], q = proj(m[0], m[1]); return '<path class="ct-fl" d="' + chemin(f[1]) + '"/>' + (o.noms ? '<text class="ct-fn" x="' + (q[0] + 4) + '" y="' + (q[1] - 4) + '">' + esc(f[0]) + '</text>' : ''); }).join('');
    if (o.massifs) h += (window.MASSIFS || []).map(function (m) { var q = proj(m[1], m[2]); return '<text class="ct-ms" x="' + q[0] + '" y="' + q[1] + '" text-anchor="middle">' + esc(m[0]) + '</text>'; }).join('');
    (o.villes || []).forEach(function (v) { var q = proj(v[1], v[2]); h += '<circle class="ct-v' + (v[3] === 1 ? ' m' : '') + (o.hi === v[0] ? ' hi' : '') + '" cx="' + q[0] + '" cy="' + q[1] + '" r="' + (o.hi === v[0] ? 8 : v[3] === 1 ? 5.5 : 4) + '"><title>' + esc(v[0]) + '</title></circle>' + (o.noms ? '<text class="ct-vn" x="' + (q[0] + (DEC[v[0]] || [7, 4])[0]) + '" y="' + (q[1] + (DEC[v[0]] || [7, 4])[1]) + '"' + ((DEC[v[0]] || [0])[0] < 0 ? ' text-anchor="end"' : '') + '>' + esc(v[0]) + '</text>' : ''); });
    if (o.clic) { var a = proj(o.clic[0], o.clic[1]), b = proj(o.cible[1], o.cible[2]); h += '<line class="ct-err" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/><circle class="ct-clic" cx="' + a[0] + '" cy="' + a[1] + '" r="6"/><circle class="ct-v hi" cx="' + b[0] + '" cy="' + b[1] + '" r="8"/><text class="ct-vn b" x="' + (b[0] + 10) + '" y="' + (b[1] + 4) + '">' + esc(o.cible[0]) + '</text>'; }
    return h + '</svg>';
  }
  V.carte = function () {
    var st = P().carte, f = V.carte.f = V.carte.f || { fl: true };
    var tabs = '<div class="seg">' + [['', 'Explorer'], ['placer', 'Placer les villes'], ['nommer', 'Reconnaître les villes'], ['om', 'Outre-mer']].map(function (x) { return '<button class="' + ((ca ? ca.mode : '') === x[0] ? 'on' : '') + '" data-a="castart" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    var corps;
    if (!ca) corps = '<div class="cols"><div class="card">' + carteSvg({ villes: VI, noms: true, fleuves: f.fl, massifs: f.fl }) + '<label class="chk small"><input type="checkbox" id="cafl"' + (f.fl ? ' checked' : '') + '> Fleuves et massifs</label></div>' +
      '<div class="card"><h4>Les grandes villes</h4><ul class="small">' + VI.map(function (v) { return '<li><b>' + esc(v[0]) + '</b> — ' + esc(v[4]) + '</li>'; }).join('') + '</ul><p class="small muted">Carte simplifiée, tracée pour l\'application à partir des coordonnées géographiques réelles des villes.</p></div></div>';
    else if (ca.fini) corps = '<div class="verdict ' + (ca.score >= ca.n * 70 ? 'good' : ca.score >= ca.n * 40 ? 'mid' : 'bad') + '"><b>' + (ca.mode === 'placer' ? Math.round(ca.score / ca.n) + ' / 100 de précision moyenne' : ca.score + ' / ' + ca.n) + '</b></div><div class="row"><button class="btn" data-a="castart" data-v="' + ca.mode + '">Rejouer</button><button class="btn ghost" data-a="castart" data-v="">Explorer la carte</button></div>';
    else if (ca.mode === 'placer') {
      var c = ca.items[ca.i];
      corps = '<div class="card frq"><p class="eyebrow">Ville ' + (ca.i + 1) + ' / ' + ca.n + ' · ' + Math.round(ca.score) + ' points</p><p class="frbig">Clique sur la carte à l\'endroit de <b>' + esc(c[0]) + '</b>.</p>' +
        carteSvg({ fleuves: true, villes: [], clic: ca.clic, cible: ca.clic ? c : null }) +
        (ca.clic ? '<div class="verdict ' + (ca.pts >= 70 ? 'good' : ca.pts >= 30 ? 'mid' : 'bad') + '"><b>' + Math.round(ca.d) + ' km d\'écart — ' + ca.pts + ' points.</b> ' + esc(c[4]) + '</div><div class="row"><button class="btn" data-a="canext">Suivante →</button></div>' : '<p class="small muted">Repère-toi avec les fleuves et les côtes.</p>') + '</div>';
    } else if (ca.mode === 'nommer') {
      var q = ca.items[ca.i];
      corps = '<div class="card frq"><p class="eyebrow">Question ' + (ca.i + 1) + ' / ' + ca.n + ' · score ' + ca.score + '</p><p class="frbig">Quelle est la ville marquée en couleur ?</p>' + carteSvg({ fleuves: true, villes: VI, hi: q.v[0] }) +
        '<div class="kopts">' + q.opts.map(function (o, i) { var cl = ca.rep == null ? '' : o === q.v[0] ? ' good' : o === ca.rep ? ' bad' : ' dim'; return '<button class="kopt ' + ['kr', 'kb', 'ky', 'kg'][i] + cl + '" data-a="carep" data-v="' + esc(o) + '"' + (ca.rep == null ? '' : ' disabled') + '><span class="ol">' + 'ABCD'[i] + '</span>' + esc(o) + '</button>'; }).join('') + '</div>' +
        (ca.rep != null ? '<p class="small">' + esc(q.v[4]) + '</p><div class="row"><button class="btn" data-a="canext">Suivante →</button></div>' : '') + '</div>';
    } else {
      var o = ca.items[ca.i];
      corps = '<div class="card frq"><p class="eyebrow">Question ' + (ca.i + 1) + ' / ' + ca.n + ' · score ' + ca.score + '</p><p class="frbig">' + esc(o.q) + '</p><div class="kopts">' + o.opts.map(function (x, i) { var cl = ca.rep == null ? '' : x === o.ok ? ' good' : x === ca.rep ? ' bad' : ' dim'; return '<button class="kopt ' + ['kr', 'kb', 'ky', 'kg'][i] + cl + '" data-a="carep" data-v="' + esc(x) + '"' + (ca.rep == null ? '' : ' disabled') + '><span class="ol">' + 'ABCD'[i] + '</span>' + esc(x) + '</button>'; }).join('') + '</div>' +
        (ca.rep != null ? '<p class="small">' + esc(o.ex) + '</p><div class="row"><button class="btn" data-a="canext">Suivante →</button></div>' : '') + '</div>';
    }
    return E.pageHead('Carte de France', 'Situer les grandes villes, les fleuves, les massifs et les territoires d\'outre-mer : indispensable pour les croquis et les questions de géographie du brevet.') + tabs +
      (st.best != null || st.nom != null ? '<p class="small muted" style="margin-top:.6rem">Records : ' + (st.best != null ? 'placer ' + st.best + ' / 100' : '') + (st.nom != null ? ' · reconnaître ' + st.nom + ' / 10' : '') + (st.om != null ? ' · outre-mer ' + st.om + ' / 8' : '') + '</p>' : '') + corps;
  };
  function omQuestions() {
    var OM = window.OUTREMER || [], Q = [];
    OM.forEach(function (t) {
      var lieux = OM.map(function (x) { return x[2]; }).filter(function (x, i, a) { return a.indexOf(x) === i && x !== t[2]; });
      Q.push({ q: 'Où se trouve ' + t[0] + ' ?', ok: t[2], opts: shuffle([t[2]].concat(shuffle(lieux).slice(0, 3))), ex: t[0] + ' : ' + t[1] + ', ' + t[2] + '. ' + t[4] });
      var caps = OM.filter(function (x) { return x !== t; }).map(function (x) { return x[3]; });
      Q.push({ q: 'Quel est le chef-lieu de ' + t[0] + ' ?', ok: t[3], opts: shuffle([t[3]].concat(shuffle(caps).slice(0, 3))), ex: t[0] + ' : chef-lieu ' + t[3] + '. ' + t[4] });
    });
    return Q;
  }
  window.PlusCarte = { omQuestions: omQuestions };
  ACT.castart = function (el) {
    var m = el.dataset.v;
    if (!m) ca = null;
    else if (m === 'placer') ca = { mode: m, n: 10, i: 0, score: 0, items: shuffle(VI).slice(0, 10) };
    else if (m === 'nommer') ca = { mode: m, n: 10, i: 0, score: 0, items: shuffle(VI).slice(0, 10).map(function (v) { return { v: v, opts: shuffle([v[0]].concat(shuffle(VI.filter(function (w) { return w !== v; })).slice(0, 3).map(function (w) { return w[0]; }))) }; }) };
    else ca = { mode: m, n: 8, i: 0, score: 0, items: shuffle(omQuestions()).slice(0, 8) };
    E.rerender();
  };
  ACT.carep = function (el) { if (ca.rep != null) return; ca.rep = el.dataset.v; var it = ca.items[ca.i]; if (ca.rep === (ca.mode === 'nommer' ? it.v[0] : it.ok)) ca.score++; quest('carte'); E.rerender(); };
  ACT.canext = function () {
    ca.i++; ca.rep = null; ca.clic = null;
    if (ca.i >= ca.n) {
      ca.fini = true; var st = P().carte;
      if (ca.mode === 'placer') { var moy = Math.round(ca.score / ca.n); if (st.best == null || moy > st.best) st.best = moy; }
      else if (ca.mode === 'nommer') { if (st.nom == null || ca.score > st.nom) st.nom = ca.score; }
      else if (st.om == null || ca.score > st.om) st.om = ca.score;
      st.parties = (st.parties || 0) + 1; E.dayCount('q'); E.save();
    }
    E.rerender();
  };
  document.addEventListener('click', function (e) {
    var svg = e.target.closest && e.target.closest('#carte-svg');
    if (!svg || !ca || ca.mode !== 'placer' || ca.clic || ca.fini) return;
    var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var m = svg.getScreenCTM(); if (!m) return;
    var p = pt.matrixTransform(m.inverse()), ll = inv(p.x, p.y), c = ca.items[ca.i];
    ca.clic = ll; ca.d = km(ll, [c[1], c[2]]); ca.pts = ca.d <= 20 ? 100 : Math.max(0, Math.round(100 - (ca.d - 20) * 100 / 230)); ca.score += ca.pts;
    quest('carte'); E.rerender();
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'cafl') { V.carte.f.fl = e.target.checked; E.rerender(); }
    if (e.target.id === 'ficheSch') { V.fiches.sch = e.target.checked; E.rerender(); }   // fiches à imprimer : avec ou sans les schémas
  });

  /* ───── 3) Réécriture guidée ───── */
  var RE = window.REECRITURES || [], rx = null;
  V.reecriture = function (id) {
    var st = P().reec, it = id && RE.filter(function (x) { return x.id === id; })[0];
    if (!it) return E.pageHead('Réécriture', 'Exercice présent dans chaque sujet de français : on transforme un passage (personne, temps, nombre) en faisant <b>toutes</b> les modifications nécessaires. L\'application compare ta réponse mot à mot avec le corrigé.') +
      '<div class="cols">' + RE.map(function (x) { var b = st[x.id]; return '<div class="card"><p class="small"><b>' + esc(x.consigne) + '</b></p><p class="small muted">« ' + esc(x.texte) + ' »</p>' + (b != null ? '<span class="tag ' + (b === 0 ? 'good' : 'bad') + '">' + (b === 0 ? 'Réussie sans erreur' : 'Meilleur essai : ' + b + ' erreur' + (b > 1 ? 's' : '')) + '</span> ' : '') + '<a class="btn small" href="#reecriture/' + x.id + '">S\'entraîner</a></div>'; }).join('') + '</div>';
    if (!rx || rx.id !== id) rx = { id: id, rep: '', res: null };
    var res = rx.res;
    return '<p class="crumbs"><a href="#reecriture">Réécriture</a></p>' + E.pageHead('Réécriture', esc(it.consigne)) +
      '<div class="card"><p class="eyebrow">Texte de départ</p><p class="frbig">« ' + esc(it.texte) + ' »</p></div>' +
      '<textarea id="rxrep" spellcheck="false" placeholder="Réécris le passage ici…"' + (res ? ' disabled' : '') + '>' + esc(rx.rep || '') + '</textarea>' +
      (res ? '<div class="verdict ' + (res.n === 0 ? 'good' : res.n <= 2 ? 'mid' : 'bad') + '"><b>' + (res.n === 0 ? 'Parfait, aucune erreur !' : res.n + ' erreur' + (res.n > 1 ? 's' : '') + '.') + '</b> ' + esc(it.regle) + '</div>' +
        '<div class="card"><p class="eyebrow">Correction mot à mot</p><p class="dcorr">' + res.html + '</p><p class="small"><b>Corrigé :</b> ' + esc(it.attendu) + '</p></div>' +
        '<div class="row"><button class="btn" data-a="rxagain">Recommencer</button><a class="btn ghost" href="#reecriture">Autres réécritures</a></div>'
        : '<div class="row"><button class="btn" data-a="rxcheck">Corriger</button><button class="btn ghost small" data-a="rxcopy">Recopier le texte de départ</button></div>');
  };
  ACT.rxcopy = function () { var it = RE.filter(function (x) { return x.id === rx.id; })[0], t = $('#rxrep'); if (t) { t.value = it.texte; rx.rep = it.texte; t.focus(); } };
  ACT.rxagain = function () { rx.res = null; E.rerender(); };
  ACT.rxcheck = function () {
    var it = RE.filter(function (x) { return x.id === rx.id; })[0], F = window.PlusFR; if (!rx.rep.trim()) { E.toast('Écris ta réécriture.'); return; }
    var ops = F.aligner(F.tokens(it.attendu), F.tokens(rx.rep)), n = ops.filter(function (o) { return o[0] !== 'ok'; }).length;
    rx.res = { n: n, html: F.opsHtml(ops) };
    var st = P().reec; if (st[it.id] == null || n < st[it.id]) st[it.id] = n;
    E.dayCount('q'); quest('fr', n === 0 ? 3 : 1); E.save(); E.rerender();
  };

  /* ───── 4) Rédaction ───── */
  var RD = window.REDACTIONS || [];
  function mots(t) { return (String(t).match(/[A-Za-zÀ-ÖØ-öø-ÿœŒ0-9]+(?:['’-][A-Za-zÀ-ÖØ-öø-ÿœŒ0-9]+)*/g) || []).length; }
  var CHECK = ['J\'ai respecté toutes les consignes (personne, temps, type de texte).', 'Mon texte a une introduction, des paragraphes et une conclusion (ou un début, un milieu et une fin).', 'Je vais à la ligne à chaque nouvelle idée.', 'J\'utilise des connecteurs logiques ou temporels variés.', 'J\'ai vérifié les accords sujet-verbe et les participes passés.', 'J\'ai vérifié les homophones (a/à, et/est, son/sont, ces/ses…).', 'J\'ai utilisé un vocabulaire précis et varié (pas de répétitions).'];
  V.redaction = function (id) {
    var st = P().red, it = id && RD.filter(function (x) { return x.id === id; })[0];
    if (!it) {
      var f = V.redaction.f = V.redaction.f || { t: '' };
      return E.pageHead('Rédaction', 'La rédaction vaut 40 points sur 100 en français. Choisis un sujet d\'imagination ou de réflexion, suis les pistes et le plan, écris ton texte (il est enregistré automatiquement), puis vérifie ta copie avec la liste et fais-la corriger par l\'IA si tu le souhaites.') +
        '<div class="chips">' + [['', 'Tous'], ['imagination', 'Imagination'], ['reflexion', 'Réflexion']].map(function (x) { return '<button class="chip' + (f.t === x[0] ? ' on' : '') + '" data-a="redf" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
        '<div class="cols">' + RD.filter(function (x) { return !f.t || x.type === f.t; }).map(function (x) { var d = st[x.id]; return '<div class="card"><span class="tag acc">' + (x.type === 'imagination' ? 'Imagination' : 'Réflexion') + '</span><p class="small">' + esc(x.sujet) + '</p>' + (d && d.t ? '<p class="small muted">Brouillon : ' + mots(d.t) + ' mots</p>' : '') + '<a class="btn small" href="#redaction/' + x.id + '">' + (d && d.t ? 'Continuer' : 'Écrire') + '</a></div>'; }).join('') + '</div>' +
        '<div class="card"><h4>Méthode</h4><ul class="small"><li>10 minutes de brouillon : idées, plan, mots utiles.</li><li>Imagination : respecter le point de vue, le temps et la situation imposés ; insérer description, sentiments, dialogue.</li><li>Réflexion : un argument + un exemple précis par paragraphe, des connecteurs, une conclusion qui répond à la question.</li><li>10 minutes de relecture à la fin.</li></ul><a class="btn ghost small" href="#methode">Fiches de méthode</a></div>';
    }
    var d = st[it.id] || { t: '', c: {} }, n = mots(d.t);
    return '<p class="crumbs"><a href="#redaction">Rédaction</a> › ' + (it.type === 'imagination' ? 'Imagination' : 'Réflexion') + '</p>' + E.pageHead('Sujet de rédaction', esc(it.sujet)) +
      '<div class="cols"><div class="card"><h4>Pistes</h4><ul class="small">' + it.pistes.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div><div class="card"><h4>Plan possible</h4><ol class="small">' + it.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol></div></div>' +
      '<textarea id="redtxt" class="big" data-id="' + it.id + '" placeholder="Écris ta rédaction ici. Elle est enregistrée automatiquement dans ce navigateur.">' + esc(d.t) + '</textarea>' +
      '<p class="small muted" id="redcnt">' + n + ' mots · environ ' + Math.round(n / 11) + ' lignes manuscrites</p>' +
      '<div class="card"><h4>Avant de rendre</h4>' + CHECK.map(function (c, i) { return '<label class="chk small" style="display:flex;gap:.5rem;margin:.25rem 0"><input type="checkbox" class="redck" data-id="' + it.id + '" data-i="' + i + '"' + ((d.c || {})[i] ? ' checked' : '') + '> ' + esc(c) + '</label>'; }).join('') + '</div>' +
      '<div class="row"><button class="btn ia" data-a="redia" data-id="' + it.id + '">✦ Faire corriger par l\'IA</button><a class="btn ghost" href="#redaction">Autres sujets</a></div>' +
      '<p class="small muted">Le bouton copie ton texte avec une consigne de correction (barème du brevet) et ouvre l\'IA choisie dans les réglages. Rien n\'est envoyé sans ton clic.</p>';
  };
  ACT.redf = function (el) { V.redaction.f.t = el.dataset.v; E.rerender(); };
  ACT.redia = function (el) {
    var it = RD.filter(function (x) { return x.id === el.dataset.id; })[0], d = P().red[it.id] || { t: '' };
    if (mots(d.t) < 40) { E.toast('Écris au moins quelques paragraphes avant de demander une correction.'); return; }
    var prompt = E.IA_INTRO + 'Corrige ma rédaction du brevet comme un correcteur (sur 40 points) : respect de la consigne, cohérence et organisation, richesse du vocabulaire, correction de la langue. Donne une note indicative, mes 3 points forts, mes 3 priorités d\'amélioration et la liste de mes erreurs d\'orthographe corrigées. Ne réécris pas tout le texte.\n\nSujet : ' + it.sujet + '\n\nMa rédaction :\n' + d.t;
    E.iaBtn('redia', prompt, 'IA'); ACT.ia({ dataset: { k: 'redia' } });
  };

  /* ───── 5) Développement construit (histoire-géographie) ───── */
  var DV = window.DEVELOPPEMENTS || [];
  function devCheck(it, t) { var n = norm(t); return it.attendus.map(function (g) { return g.some(function (k) { return n.indexOf(norm(k)) >= 0; }); }); }
  V.devconstruit = function (id) {
    var st = P().dev, it = id && DV.filter(function (x) { return x.id === id; })[0];
    if (!it) return E.pageHead('Développement construit', 'En histoire-géographie, le développement construit est un texte organisé qui répond à une question avec des connaissances précises (dates, acteurs, lieux, notions). Les sujets de référence 2027 le rendent plus exigeant. Écris le tien : l\'application vérifie la présence des notions attendues.') +
      ['histoire', 'geo'].map(function (m) { return '<h2>' + (m === 'geo' ? 'Géographie' : 'Histoire') + '</h2><div class="cols">' + DV.filter(function (x) { return x.mat === m; }).map(function (x) { var d = st[x.id]; return '<div class="card"><p class="small"><b>' + esc(x.sujet) + '</b></p>' + (d && d.best != null ? '<span class="tag ' + (d.best >= x.attendus.length * .7 ? 'good' : '') + '">Notions : ' + d.best + ' / ' + x.attendus.length + '</span> ' : '') + '<a class="btn small" href="#devconstruit/' + x.id + '">' + (d && d.t ? 'Continuer' : 'Écrire') + '</a></div>'; }).join('') + '</div>'; }).join('') +
      '<div class="card"><h4>Méthode</h4><ul class="small"><li>Introduction : présenter le sujet (dates, lieux) et annoncer le plan.</li><li>Deux ou trois paragraphes, chacun avec une idée, des exemples précis et du vocabulaire du cours.</li><li>Conclusion : répondre clairement à la question.</li><li>Viser au moins 20 à 30 lignes.</li></ul></div>';
    var d = st[it.id] || { t: '' }, ok = devCheck(it, d.t), n = mots(d.t), show = V.devconstruit.show === it.id;
    return '<p class="crumbs"><a href="#devconstruit">Développement construit</a> › ' + (it.mat === 'geo' ? 'Géographie' : 'Histoire') + '</p>' + E.pageHead('Développement construit', esc(it.sujet)) +
      '<textarea id="devtxt" class="big" data-id="' + it.id + '" placeholder="Rédige ton développement construit ici (enregistré automatiquement)…">' + esc(d.t) + '</textarea>' +
      '<p class="small muted" id="devcnt">' + n + ' mots · environ ' + Math.round(n / 11) + ' lignes</p>' +
      '<div class="row"><button class="btn" data-a="devverif" data-id="' + it.id + '">Vérifier les notions</button><button class="btn ia" data-a="devia" data-id="' + it.id + '">✦ Faire corriger par l\'IA</button><a class="btn ghost" href="#devconstruit">Autres sujets</a></div>' +
      (show ? '<div class="card"><h4>Notions attendues : ' + ok.filter(Boolean).length + ' / ' + ok.length + '</h4><div class="row">' + it.attendus.map(function (g, i) { return '<span class="tag ' + (ok[i] ? 'good' : 'bad') + '">' + (ok[i] ? '✓ ' : '✗ ') + esc(g[0]) + '</span>'; }).join(' ') + '</div><p class="small muted">Vérification automatique des mots du cours : elle ne juge ni l\'organisation ni l\'exactitude des phrases.</p>' +
        '<h4>Plan possible</h4><ol class="small">' + it.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol></div>' : '');
  };
  ACT.devverif = function (el) {
    var it = DV.filter(function (x) { return x.id === el.dataset.id; })[0], d = P().dev[it.id] || { t: '' };
    if (mots(d.t) < 30) { E.toast('Écris d\'abord ton développement (au moins quelques phrases).'); return; }
    var n = devCheck(it, d.t).filter(Boolean).length; d.best = Math.max(d.best || 0, n); P().dev[it.id] = d;
    V.devconstruit.show = it.id; E.dayCount('q'); quest('dev'); E.save(); E.rerender();
  };
  ACT.devia = function (el) {
    var it = DV.filter(function (x) { return x.id === el.dataset.id; })[0], d = P().dev[it.id] || { t: '' };
    if (mots(d.t) < 30) { E.toast('Écris d\'abord ton développement.'); return; }
    var prompt = E.IA_INTRO + 'Corrige mon développement construit d\'histoire-géographie du brevet : organisation (introduction, paragraphes, conclusion), connaissances précises (dates, acteurs, lieux, notions), réponse à la question, expression. Donne une note indicative sur 20, ce qui manque et comment l\'améliorer, sans tout réécrire.\n\nSujet : ' + it.sujet + '\n\nMon texte :\n' + d.t;
    E.iaBtn('devia', prompt, 'IA'); ACT.ia({ dataset: { k: 'devia' } });
  };

  /* Saisie : enregistrement automatique des textes */
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'rxrep' && rx) rx.rep = t.value;
    if (t.id === 'redtxt' || t.id === 'devtxt') {
      var box = t.id === 'redtxt' ? P().red : P().dev, d = box[t.dataset.id] = box[t.dataset.id] || { t: '' }; d.t = t.value.slice(0, 20000);
      var n = mots(d.t), c = $(t.id === 'redtxt' ? '#redcnt' : '#devcnt'); if (c) c.textContent = n + ' mots · environ ' + Math.round(n / 11) + ' lignes' + (t.id === 'redtxt' ? ' manuscrites' : '');
      clearTimeout(V.redaction.t); V.redaction.t = setTimeout(E.save, 700);
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.classList || !t.classList.contains('redck')) return;
    var d = P().red[t.dataset.id] = P().red[t.dataset.id] || { t: '' }; d.c = d.c || {}; if (t.checked) d.c[t.dataset.i] = 1; else delete d.c[t.dataset.i]; E.save();
  });
});
})();
