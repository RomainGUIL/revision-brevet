/* Révision Brevet — côté ludique : niveaux et points d'expérience, défis du jour, badges, série avec joker,
   pendu du lexique, jeu des paires (dates), minuteur de concentration, nouvelles sources du quiz chrono (solo et en classe).
   Principes retenus des études sur la ludification (voir README) : récompenser la réussite plutôt que le temps passé,
   peu de badges et liés à de vrais progrès, des défis courts liés aux révisions, une série qui pardonne un jour manqué,
   aucun classement public. Les points sont recalculés à partir de la progression : rien ne peut être « gonflé ». */
(function () {
'use strict';
(window.PlusModules = window.PlusModules || []).push(function (E) {
  var V = E.V, ACT = E.ACT, esc = E.esc, norm = E.norm, $ = E.$, shuffle = E.shuffle, pick = E.pick;
  function P() {
    var S = E.state(); if (!S.plus || typeof S.plus !== 'object') S.plus = {};
    var j = S.plus.jeu; if (!j || typeof j !== 'object' || Array.isArray(j)) j = S.plus.jeu = {};
    ['tot', 'badges', 'defis', 'jour', 'rec'].forEach(function (k) { if (!j[k] || typeof j[k] !== 'object' || Array.isArray(j[k])) j[k] = {}; });
    return j;
  }
  function today() { return E.dkey(new Date()); }
  function addNav(group, items, after) {
    var g = E.NAV.filter(function (x) { return x[0] === group; })[0]; if (!g) return;
    items.forEach(function (it) { if (g[1].some(function (x) { return x[0] === it[0]; })) return; var i = g[1].map(function (x) { return x[0]; }).indexOf(after); if (i >= 0) { g[1].splice(i + 1, 0, it); after = it[0]; } else g[1].push(it); });
  }
  addNav('', [['progres', 'Défis et badges']], 'accueil');
  E.NAV.splice(3, 0, ['Jeux', [['pendu', 'Pendu du lexique'], ['paires', 'Jeu des paires'], ['chrono', 'Quiz chrono']]]);
  E.NAV.forEach(function (g) { if (g[0] === 'S\'entraîner') g[1] = g[1].filter(function (x) { return x[0] !== 'chrono'; }); });
  addNav('Organisation', [['minuteur', 'Minuteur de concentration']], 'planning');
  Object.assign(E.ICO, {
    progres: 'M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z',
    pendu: 'M4 21h10 M7 21V3h8v3 M15 9a2 2 0 1 0 0 .01',
    paires: 'M3 4h8v8H3z M13 12h8v8h-8z M11 8h4v4',
    minuteur: 'M12 8v5l3 2 M12 22a9 9 0 1 0 0-18 9 9 0 0 0 0 18 M9 2h6'
  });

  /* ───── Points d'expérience (XP), calculés à partir de la progression réelle ───── */
  function sum(o, f) { return Object.keys(o || {}).reduce(function (s, k) { return s + (f(o[k]) || 0); }, 0); }
  function stats() {
    var S = E.state(), p = S.plus || {}, j = P(), t = j.tot;
    var rep = sum(S.answers, function (a) { return a.length; }), repNote = sum(S.answers, function (a) { return a.reduce(function (s, x) { return s + (x.note || 0); }, 0); });
    var o = {
      flashOk: sum(S.fstats, function (x) { return x.ok; }), appris: Object.keys(S.learned || {}).length, reponses: rep, repNote: repNote,
      exosOk: sum(S.exstats, function (x) { return x.ok; }), oral: sum(S.ostats, function (x) { return x.n; }), blancs: (S.examHist || []).length,
      dictees: Object.keys(p.dict || {}).length, dictMax: Math.max.apply(null, [0].concat(Object.keys(p.dict || {}).map(function (k) { return p.dict[k]; }))), dictPts: sum(p.dict, function (x) { return x; }),
      frOk: sum(p.fr, function (x) { return x.ok; }), autoOk: (p.auto || {}).ok || 0, autoParfait: (p.auto || {}).parfait || 0, autoBest: (p.auto || {}).best || 0,
      carte: (p.carte || {}).parties || 0, carteBest: (p.carte || {}).best || 0, frise: t.frise || 0, friseMax: Math.max((p.frise || {}).date || 0, ((p.frise || {}).ordre || 0) * 2),
      pendu: t.pendu || 0, paires: t.paires || 0, pomo: t.pomo || 0, dev: t.dev || 0, defis: Object.keys(j.defis).length,
      redac: sum(p.red, function (d) { return d && d.t && d.t.split(/\s+/).length >= 150 ? 1 : 0; }), reecOk: sum(p.reec, function (n) { return n === 0 ? 1 : 0; })
    };
    o.xp = Math.round(o.flashOk * 2 + o.appris * 5 + o.reponses * 4 + o.repNote * 6 + o.exosOk * 3 + o.oral * 3 + o.blancs * 30 + o.dictPts * 3 + o.frOk * 2 + o.autoOk * 3 + o.autoParfait * 20 +
      o.carte * 15 + o.frise * 15 + o.pendu * 8 + o.paires * 10 + o.pomo * 10 + o.dev * 15 + o.redac * 40 + o.reecOk * 10 + o.defis * 30);
    return o;
  }
  var NIVEAUX = ['Curieux', 'Apprenti', 'Explorateur', 'Studieux', 'Méthodique', 'Solide', 'Expert', 'Brillant', 'Excellence', 'Prêt pour le brevet'];
  function niveau(xp) { var L = 0; while (50 * (L + 1) * (L + 2) <= xp) L++; var bas = 50 * L * (L + 1), haut = 50 * (L + 1) * (L + 2); return { n: L + 1, nom: NIVEAUX[Math.min(L, NIVEAUX.length - 1)], bas: bas, haut: haut, pct: (xp - bas) / (haut - bas) }; }

  /* ───── Série avec joker : un jour manqué par semaine ne casse pas la série ───── */
  function serieJoker() {
    var D = E.state().days || {}, d = new Date(), n = 0, dernierJoker = -99, i = 0;
    if (!D[E.dkey(d)]) d.setDate(d.getDate() - 1);
    for (; i < 2000; i++) {
      if (D[E.dkey(d)]) n++;
      else { var veille = new Date(d); veille.setDate(veille.getDate() - 1); if (n > 0 && i - dernierJoker >= 7 && D[E.dkey(veille)]) dernierJoker = i; else break; }
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  /* ───── Badges (peu nombreux, chacun lié à un vrai progrès) ───── */
  var BADGES = [
    ['debut', '🌱', 'Premier pas', 'Faire une première activité', function (o, s) { return [s.jours, 1]; }],
    ['serie3', '🔥', 'Lancé', '3 jours de révision d\'affilée', function (o, s) { return [s.serie, 3]; }],
    ['serie7', '🔥', 'Régulier', '7 jours d\'affilée (joker compris)', function (o, s) { return [s.serie, 7]; }],
    ['serie30', '🏅', 'Marathonien', '30 jours d\'affilée (joker compris)', function (o, s) { return [s.serie, 30]; }],
    ['flash100', '🧠', 'Mémoire d\'éléphant', '100 flashcards réussies', function (o) { return [o.flashOk, 100]; }],
    ['notions40', '📚', 'Bibliothécaire', '40 notions apprises', function (o) { return [o.appris, 40]; }],
    ['auto', '⚡', 'Calcul éclair', 'Une série d\'automatismes sans faute', function (o) { return [o.autoParfait, 1]; }],
    ['dictee', '✒️', 'Plume d\'or', 'Une dictée à 9 / 10 ou plus', function (o) { return [o.dictMax >= 9 ? 1 : 0, 1]; }],
    ['fr50', '🔤', 'Grammairien', '50 exercices de français réussis', function (o) { return [o.frOk, 50]; }],
    ['frise', '🏛️', 'Historien', '10 / 10 au quiz des dates (ou 5 / 5 dans l\'ordre)', function (o) { return [o.friseMax >= 10 ? 1 : 0, 1]; }],
    ['carte', '🧭', 'Géographe', '80 / 100 de précision en plaçant les villes', function (o) { return [o.carteBest >= 80 ? 1 : 0, 1]; }],
    ['annales', '📝', 'Annales', '20 questions de sujets traitées', function (o) { return [o.reponses, 20]; }],
    ['redac', '📖', 'Écrivain', 'Une rédaction de 150 mots ou plus', function (o) { return [o.redac, 1]; }],
    ['pomo', '⏱️', 'Concentré', '4 sessions de concentration', function (o) { return [o.pomo, 4]; }],
    ['defis', '🎯', 'Défi relevé', '7 défis du jour complétés', function (o) { return [o.defis, 7]; }],
    ['niv5', '🚀', 'Niveau 5', 'Atteindre le niveau 5', function (o) { return [niveau(o.xp).n, 5]; }]
  ];
  function badgesEtat() { var o = stats(), s = { serie: serieJoker(), jours: Object.keys(E.state().days || {}).length }; return BADGES.map(function (b) { var v = b[4](o, s); return { b: b, v: Math.min(v[0], v[1]), max: v[1], ok: v[0] >= v[1] }; }); }
  function verifierBadges() {
    var j = P(), neufs = badgesEtat().filter(function (x) { return x.ok && !j.badges[x.b[0]]; });
    neufs.forEach(function (x) { j.badges[x.b[0]] = Date.now(); });
    if (neufs.length) { E.save(); E.toast('Nouveau badge : ' + neufs.map(function (x) { return x.b[1] + ' ' + x.b[2]; }).join(', ') + ' !'); setTimeout(confettis, 0); }
  }

  /* ───── Défis du jour : toujours des flashcards + deux défis tirés selon la date ───── */
  var POOL = [['auto', 1, 'Faire une série d\'automatismes', '#automatismes'], ['dict', 1, 'Faire une dictée', '#dictee'], ['fr', 10, 'Réussir 10 exercices de français', '#francais'],
    ['carte', 10, 'Répondre à 10 questions sur la carte', '#carte'], ['frise', 1, 'Terminer un quiz de dates', '#frise'], ['pendu', 1, 'Gagner une partie de pendu', '#pendu'],
    ['paires', 1, 'Terminer un jeu des paires', '#paires'], ['pomo', 1, 'Faire une session de concentration', '#minuteur'], ['dev', 1, 'Vérifier un développement construit', '#devconstruit']];
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function defis() {
    var d = today(), h = hash(d), a = POOL[h % POOL.length], b = POOL[(h >>> 8) % POOL.length]; if (b === a) b = POOL[(POOL.indexOf(a) + 3) % POOL.length];
    var j = P(); if (j.jour.d !== d) j.jour = { d: d, c: {} };
    var S = E.state(), flash = S.day && S.day.d === dayStr() ? S.day.flash || 0 : 0;
    return [['flash', 10, 'Revoir 10 flashcards', '#flash']].concat([a, b]).map(function (q) { var v = q[0] === 'flash' ? flash : (j.jour.c[q[0]] || 0); return { k: q[0], cible: q[1], label: q[2], href: q[3], v: Math.min(v, q[1]), ok: v >= q[1] }; });
  }
  function dayStr() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function verifierDefis() {
    var j = P(), L = defis(), d = today();
    if (L.every(function (q) { return q.ok; }) && !j.defis[d]) { j.defis[d] = 1; E.save(); E.toast('Les 3 défis du jour sont relevés, bravo ! +30 points'); setTimeout(confettis, 0); }
  }
  function quest(k, n) {
    var j = P(), d = today(); if (j.jour.d !== d) j.jour = { d: d, c: {} };
    j.jour.c[k] = (j.jour.c[k] || 0) + (n || 1); j.tot[k] = (j.tot[k] || 0) + (n || 1);
    E.save(); verifierDefis(); verifierBadges();
  }
  window.PlusJeu = { quest: quest };

  /* ───── Confettis (désactivés si l'élève a demandé moins d'animations) ───── */
  function confettis() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!document.body || !document.body.appendChild) return;
    var c = document.createElement('div'); c.className = 'confetti'; c.setAttribute('aria-hidden', 'true');
    var cols = ['#1d4ed8', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4'];
    for (var i = 0; i < 70; i++) { var s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = cols[i % cols.length]; s.style.animationDelay = Math.random() * .6 + 's'; s.style.animationDuration = 1.8 + Math.random() * 1.4 + 's'; s.style.transform = 'rotate(' + Math.random() * 360 + 'deg)'; c.appendChild(s); }
    document.body.appendChild(c); setTimeout(function () { c.remove(); }, 3800);
  }

  /* ───── Carte « niveau et défis » sur l'accueil, page « Défis et badges » ───── */
  function carteNiveau(complet) {
    var o = stats(), N = niveau(o.xp), D = defis(), sj = serieJoker();
    return '<div class="card niveau"><div class="row sp"><div><p class="eyebrow">Niveau ' + N.n + ' · ' + esc(N.nom) + '</p><b class="nxp">' + o.xp + ' points</b> <span class="small muted">— encore ' + (N.haut - o.xp) + ' pour le niveau ' + (N.n + 1) + '</span></div><span class="tag acc" title="Un jour manqué par semaine ne casse pas la série">🔥 ' + sj + ' jour' + (sj > 1 ? 's' : '') + ' (joker compris)</span></div>' +
      '<div class="bar"><i style="width:' + Math.round(N.pct * 100) + '%"></i></div>' +
      '<p class="eyebrow" style="margin-top:.9rem">Défis du jour</p><div class="defis">' + D.map(function (q) { return '<a class="defi' + (q.ok ? ' ok' : '') + '" href="' + q.href + '"><b>' + (q.ok ? '✓' : q.v + ' / ' + q.cible) + '</b><span>' + esc(q.label) + '</span></a>'; }).join('') + '</div>' +
      (complet ? '' : '<div class="row" style="margin-top:.6rem"><a class="btn ghost small" href="#progres">Mes badges et mes points</a></div>') + '</div>';
  }
  var accueil0 = V.accueil;
  V.accueil = function (a, b) { var h = accueil0(a, b), i = h.indexOf('</section>'); return i >= 0 ? h.slice(0, i + 10) + carteNiveau() + h.slice(i + 10) : carteNiveau() + h; };
  V.progres = function () {
    verifierBadges();
    var o = stats(), B = badgesEtat(), nb = B.filter(function (x) { return x.ok; }).length;
    var src = [['Flashcards réussies', o.flashOk, 2], ['Notions apprises', o.appris, 5], ['Questions de sujets', o.reponses, '4 + note'], ['Exercices de maths réussis', o.exosOk, 3], ['Automatismes réussis', o.autoOk, 3], ['Exercices de français réussis', o.frOk, 2], ['Points de dictée', o.dictPts, 3], ['Parties de carte', o.carte, 15], ['Quiz de dates terminés', o.frise, 15], ['Pendus gagnés', o.pendu, 8], ['Jeux des paires', o.paires, 10], ['Sessions de concentration', o.pomo, 10], ['Défis du jour complétés', o.defis, 30]];
    return E.pageHead('Défis et badges', 'Tes points viennent de ce que tu <b>réussis</b> (flashcards sues, bonnes réponses, dictées…), pas du temps passé. Trois défis courts chaque jour, des badges pour les vrais progrès, et une série qui pardonne un jour manqué par semaine.') +
      carteNiveau(true) +
      '<h2>Badges : ' + nb + ' / ' + B.length + '</h2><div class="badges">' + B.map(function (x) { return '<div class="badge' + (x.ok ? ' ok' : '') + '"><span class="bi" aria-hidden="true">' + x.b[1] + '</span><b>' + esc(x.b[2]) + '</b><span class="small muted">' + esc(x.b[3]) + '</span>' + (x.ok ? '<span class="tag good">obtenu</span>' : '<div class="bar"><i style="width:' + Math.round(x.v / x.max * 100) + '%"></i></div><span class="small muted">' + x.v + ' / ' + x.max + '</span>') + '</div>'; }).join('') + '</div>' +
      '<h2>D\'où viennent mes points</h2><div class="card"><table class="small"><tr><th>Activité</th><th>Total</th><th>Points</th></tr>' + src.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="n">' + Math.round(r[1] * 10) / 10 + '</td><td class="n">× ' + r[2] + '</td></tr>'; }).join('') + '</table></div>';
  };

  /* ───── Pendu du lexique ───── */
  var pe = null;
  function motsPendu() { return (window.GLOSSAIRE || []).filter(function (g) { return /^[A-Za-zÀ-ÖØ-öø-ÿœŒ-]{4,16}$/.test(g[0]); }); }
  function lettre(c) { return norm(c).replace(/œ/g, 'oe').toUpperCase(); }
  V.pendu = function () {
    var L = motsPendu(), j = P();
    if (!pe) pe = { g: pick(L), essais: [], fin: false };
    var mot = pe.g[0], lettres = mot.split('');
    var fautes = pe.essais.filter(function (l) { return !lettres.some(function (c) { return lettre(c).indexOf(l) >= 0; }); }).length, vies = 7 - fautes;
    var indice = pe.g[1].replace(new RegExp(mot, 'ig'), '…');
    return E.pageHead('Pendu du lexique', 'Retrouve les mots du programme (français, histoire-géographie, sciences) à partir de leur définition. Bon pour le vocabulaire et l\'orthographe.') +
      '<div class="card frq"><div class="row sp"><span class="eyebrow">' + esc(pe.g[3]) + '</span><span class="vies" aria-label="' + vies + ' vies">' + '♥'.repeat(Math.max(0, vies)) + '<span class="muted">' + '♡'.repeat(Math.min(7, fautes)) + '</span></span></div>' +
      '<p class="frbig"><b>Indice :</b> ' + esc(indice) + '</p>' +
      '<p class="pmot" aria-live="polite">' + lettres.map(function (c) { return /[A-Za-zÀ-ÿœŒ]/.test(c) ? '<span>' + (lettre(c).split('').every(function (x) { return pe.essais.indexOf(x) >= 0; }) || pe.fin ? esc(c.toUpperCase()) : '&nbsp;') + '</span>' : '<span class="sep">' + esc(c) + '</span>'; }).join('') + '</p>' +
      (pe.fin ? '<div class="verdict ' + (pe.gagne ? 'good' : 'bad') + '"><b>' + (pe.gagne ? 'Gagné !' : 'Perdu…') + '</b> ' + esc(pe.g[0]) + ' : ' + esc(pe.g[1]) + '. ' + esc(pe.g[2]) + '</div><div class="row"><button class="btn" data-a="pnew">Nouveau mot</button></div>'
        : '<div class="clavier">' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(function (l) { var u = pe.essais.indexOf(l) >= 0, bon = u && lettres.some(function (c) { return lettre(c).indexOf(l) >= 0; }); return '<button class="btn ghost small' + (u ? (bon ? ' on' : ' rec') : '') + '" data-a="plet" data-v="' + l + '"' + (u ? ' disabled' : '') + '>' + l + '</button>'; }).join('') + '</div><p class="small muted">Tu peux aussi taper les lettres au clavier. Les accents ne comptent pas.</p>') +
      '</div><p class="small muted">Parties gagnées : ' + (j.tot.pendu || 0) + '</p>';
  };
  function pJouer(l) {
    if (!pe || pe.fin || pe.essais.indexOf(l) >= 0) return;
    pe.essais.push(l);
    var lettres = pe.g[0].split(''), trouve = lettres.every(function (c) { return !/[A-Za-zÀ-ÿœŒ]/.test(c) || lettre(c).split('').every(function (x) { return pe.essais.indexOf(x) >= 0; }); });
    var fautes = pe.essais.filter(function (x) { return !lettres.some(function (c) { return lettre(c).indexOf(x) >= 0; }); }).length;
    if (trouve) { pe.fin = true; pe.gagne = true; quest('pendu'); E.dayCount('q'); }
    else if (fautes >= 7) { pe.fin = true; pe.gagne = false; E.save(); }
    E.rerender();
  }
  ACT.plet = function (el) { pJouer(el.dataset.v); };
  ACT.pnew = function () { pe = null; E.rerender(); };
  document.addEventListener('keydown', function (e) { if (E.curRoute() === 'pendu' && /^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !(e.target.matches && e.target.matches('input,textarea'))) pJouer(e.key.toUpperCase()); });

  /* ───── Jeu des paires : associer une date et un événement ───── */
  var pa = null;
  function paNouveau() {
    var R = (window.REPERES || []).filter(function (r) { return r[4] === 3; }), sel = [];
    shuffle(R).forEach(function (r) { if (sel.length < 6 && sel.every(function (x) { return x[1] !== r[1]; })) sel.push(r); });
    pa = { sel: sel, dates: shuffle(sel.map(function (r, i) { return i; })), evs: shuffle(sel.map(function (r, i) { return i; })), ok: {}, choix: null, err: 0, t0: Date.now(), fin: 0, faux: null };
  }
  V.paires = function () {
    if (!pa) paNouveau();
    var j = P(), best = j.rec.paires;
    var col = function (L, type) { return L.map(function (i) { var r = pa.sel[i], fait = pa.ok[i], ch = pa.choix && pa.choix[0] === type && pa.choix[1] === i, fx = pa.faux && pa.faux[0] === type && pa.faux[1] === i; return '<button class="btn ghost pa' + (fait ? ' good-b' : '') + (ch ? ' on' : '') + (fx ? ' rec' : '') + '" data-a="paclic" data-t="' + type + '" data-v="' + i + '"' + (fait ? ' disabled' : '') + '>' + esc(type === 'd' ? r[1] : r[2]) + '</button>'; }).join(''); };
    return E.pageHead('Jeu des paires', 'Associe chaque date à son événement le plus vite possible, avec le moins d\'erreurs. Clique sur une date, puis sur l\'événement qui va avec.') +
      '<p class="small muted">' + (best ? 'Record : ' + best + ' s' : 'Pas encore de record') + ' · erreurs : ' + pa.err + '</p>' +
      (pa.fin ? '<div class="verdict ' + (pa.err === 0 ? 'good' : pa.err <= 3 ? 'mid' : 'bad') + '"><b>Terminé en ' + Math.round((pa.fin - pa.t0) / 1000) + ' s avec ' + pa.err + ' erreur' + (pa.err > 1 ? 's' : '') + '.</b>' + (pa.record ? ' Nouveau record !' : '') + '</div><div class="row"><button class="btn" data-a="panew">Rejouer</button><a class="btn ghost" href="#frise">Revoir la frise</a></div>' : '') +
      '<div class="pacols"><div>' + col(pa.dates, 'd') + '</div><div>' + col(pa.evs, 'e') + '</div></div>';
  };
  ACT.panew = function () { paNouveau(); E.rerender(); };
  ACT.paclic = function (el) {
    var t = el.dataset.t, i = +el.dataset.v; pa.faux = null;
    if (!pa.choix || pa.choix[0] === t) { pa.choix = [t, i]; E.rerender(); return; }
    if (pa.choix[1] === i) { pa.ok[i] = 1; } else { pa.err++; pa.faux = [t, i]; }
    pa.choix = null;
    if (Object.keys(pa.ok).length === pa.sel.length) {
      pa.fin = Date.now(); var s = Math.round((pa.fin - pa.t0) / 1000) + pa.err * 5, j = P();
      if (!j.rec.paires || s < j.rec.paires) { j.rec.paires = s; pa.record = true; }
      quest('paires'); E.dayCount('q');
    }
    E.rerender();
  };

  /* ───── Minuteur de concentration (méthode Pomodoro) ───── */
  var pm = null, MODES = [[25, 5, '25 min de travail, 5 min de pause'], [45, 10, '45 min de travail, 10 min de pause'], [15, 3, '15 min de travail, 3 min de pause']];
  function mmss(ms) { ms = Math.max(0, ms); var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  V.minuteur = function () {
    var j = P(), m = pm ? pm.m : (V.minuteur.m || 0), rest = pm ? (pm.pause ? pm.rest : pm.fin - Date.now()) : MODES[m][0] * 60000;
    return E.pageHead('Minuteur de concentration', 'Travailler par blocs courts, sans téléphone ni notifications, puis faire une vraie pause : c\'est la méthode « Pomodoro ». Pendant le travail, choisis une seule tâche (une fiche, une série de flashcards, une dictée).') +
      '<div class="card pomo"><div class="seg">' + MODES.map(function (x, i) { return '<button class="' + (m === i ? 'on' : '') + '" data-a="pmmode" data-v="' + i + '"' + (pm ? ' disabled' : '') + '>' + x[0] + ' / ' + x[1] + '</button>'; }).join('') + '</div>' +
      '<p class="eyebrow" style="margin-top:1rem">' + (pm ? (pm.phase === 'travail' ? 'Travail' : 'Pause') : 'Prêt') + '</p><div class="pomot" id="pomot">' + mmss(rest) + '</div>' +
      '<div class="row center">' + (!pm ? '<button class="btn big" data-a="pmgo">Démarrer</button>' : '<button class="btn" data-a="pmpause">' + (pm.pause ? 'Reprendre' : 'Pause') + '</button><button class="btn ghost" data-a="pmstop">Arrêter</button>') + '</div>' +
      '<p class="small muted center-t">' + esc(MODES[m][2]) + ' · sessions terminées : ' + (j.tot.pomo || 0) + '</p></div>' +
      '<div class="card"><h4>Idées de tâches pour une session</h4><ul class="small"><li>20 flashcards en retard, puis 1 série d\'automatismes.</li><li>Une dictée et sa correction.</li><li>Un développement construit sur un sujet tiré au hasard.</li><li>Une question de sujet du brevet et sa correction.</li></ul></div>';
  };
  function bip() { try { var C = window.AudioContext || window.webkitAudioContext; if (!C) return; var c = new C(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = .08; o.connect(g); g.connect(c.destination); o.start(); setTimeout(function () { o.stop(); c.close(); }, 350); } catch (e) {} }
  ACT.pmmode = function (el) { V.minuteur.m = +el.dataset.v; E.rerender(); };
  ACT.pmgo = function () { var m = V.minuteur.m || 0; pm = { m: m, phase: 'travail', fin: Date.now() + MODES[m][0] * 60000, pause: false }; pmTick(); E.rerender(); pill(); };
  ACT.pmpause = function () { if (!pm) return; if (pm.pause) { pm.fin = Date.now() + pm.rest; pm.pause = false; } else { pm.rest = pm.fin - Date.now(); pm.pause = true; } E.rerender(); };
  ACT.pmstop = function () { pm = null; E.rerender(); pill(); };
  function pill() {
    var el = document.getElementById('pomopill');
    if (!pm || E.curRoute() === 'minuteur') { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('a'); el.id = 'pomopill'; el.href = '#minuteur'; document.body.appendChild(el); }
    el.textContent = (pm.phase === 'travail' ? '⏱ Travail ' : '☕ Pause ') + mmss(pm.pause ? pm.rest : pm.fin - Date.now());
  }
  /* Le minuteur ne tourne que pendant une session (pas de tâche de fond inutile). */
  var pmTimer = null;
  function pmTick() { if (!pmTimer) pmTimer = setInterval(pmStep, 1000); }
  function pmStep() {
    if (!pm) { clearInterval(pmTimer); pmTimer = null; return; }
    if (pm.pause) return;
    var r = pm.fin - Date.now(), t = document.getElementById('pomot'); if (t) t.textContent = mmss(r); pill();
    if (r > 0) return;
    bip();
    if (pm.phase === 'travail') { quest('pomo'); E.dayCount('q'); pm.phase = 'pause'; pm.fin = Date.now() + MODES[pm.m][1] * 60000; E.toast('Session terminée, bravo ! Pause de ' + MODES[pm.m][1] + ' minutes.'); }
    else { pm = null; E.toast('Pause terminée. Prêt pour une nouvelle session ?'); }
    if (E.curRoute() === 'minuteur') E.rerender(); pill();
  }
  window.addEventListener('hashchange', function () { setTimeout(function () { pill(); verifierBadges(); }, 0); });

  /* ───── Bilan de la semaine : ce qui est su, ce qui est fragile, quoi réviser ensuite ───── */
  function bilanSemaine() {
    var S = E.state(), now = Date.now(), J7 = now - 7 * 86400000, NOT = E.allNotions();
    var jours = 0, activites = 0;
    for (var i = 0; i < 7; i++) { var d = new Date(now - i * 86400000), v = (S.days || {})[E.dkey(d)] || 0; if (v) jours++; activites += v; }
    var revues = Object.keys(S.cards || {}).filter(function (id) { return (S.cards[id].last || 0) >= J7; });
    var parId = {}; NOT.forEach(function (n) { parId[n.id] = n; });
    var fragiles = Object.keys(S.cards || {}).filter(function (id) { var c = S.cards[id]; return parId[id] && !S.learned[id] && c.n && ((c.lapses || 0) > 0 || (c.s || 0) < 3); })
      .map(function (id) { return parId[id]; }).sort(function (a, b) { return b.imp - a.imp || (S.cards[b.id].lapses || 0) - (S.cards[a.id].lapses || 0); });
    var solides = NOT.filter(function (n) { var c = (S.cards || {})[n.id]; return S.learned[n.id] || c && (c.s || 0) >= 21; }).length;
    var rep = [], th = {}, C = window.CORRECTIONS || {}, T = window.THEMES_PLUS || window.THEMES || {};
    Object.keys(S.answers || {}).forEach(function (id) {
      var p = id.split('#'), corr = C[p[0]] && C[p[0]][p[1]];
      (S.answers[id] || []).forEach(function (a) {
        if (a.d < J7) return; rep.push(a.note);
        if (corr) corr[0].split(' ').forEach(function (t) { if (!t) return; th[t] = th[t] || { n: 0, s: 0 }; th[t].n++; th[t].s += a.note; });
      });
    });
    var moy = rep.length ? rep.reduce(function (a, b) { return a + b; }, 0) / rep.length : null;
    var faibles = Object.keys(th).map(function (t) { return { t: t, m: th[t].s / th[t].n, n: th[t].n }; }).filter(function (x) { return x.m < 0.6; }).sort(function (a, b) { return a.m - b.m; }).slice(0, 3);
    var jamais = NOT.filter(function (n) { return n.imp === 3 && !(S.cards || {})[n.id] && !S.learned[n.id]; }).slice(0, 3);
    var conseils = [];
    if (jours < 4) conseils.push('Viser au moins 4 jours de révision la semaine prochaine, même 15 minutes : la régularité compte plus que la durée.');
    fragiles.slice(0, 3).forEach(function (n) { conseils.push('Revoir « ' + n.titre + ' » (' + E.matLabel(n.mat) + ') : notion encore fragile.'); });
    faibles.forEach(function (x) { conseils.push('Retravailler le thème « ' + ((T[x.t] || [x.t])[0]) + ' » : moyenne de ' + E.sur20(x.m) + ' / 20 cette semaine.'); });
    jamais.forEach(function (n) { conseils.push('Découvrir « ' + n.titre + ' » (indispensable, jamais révisé).'); });
    if (!conseils.length) conseils.push('Très bonne semaine : continue avec les défis du jour et un sujet complet en conditions d\'examen.');
    return { jours: jours, activites: activites, revues: revues.length, fragiles: fragiles, solides: solides, total: NOT.length, rep: rep.length, moy: moy, conseils: conseils.slice(0, 6) };
  }
  function bilanHtml() {
    var b = bilanSemaine();
    return '<h2>Bilan des 7 derniers jours</h2><div class="card"><div class="grid stats">' +
      [[b.jours + ' / 7', 'jours de révision'], [b.revues, 'flashcards revues'], [b.rep ? b.rep + (b.moy != null ? ' · ' + E.sur20(b.moy) + '/20' : '') : '0', 'questions de sujets'], [b.solides + ' / ' + b.total, 'notions solides']]
        .map(function (x) { return '<div class="stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
      (b.fragiles.length ? '<p class="small"><b>Encore fragile :</b> ' + b.fragiles.slice(0, 6).map(function (n) { return esc(n.titre); }).join(', ') + (b.fragiles.length > 6 ? '…' : '') + '</p>' : '') +
      '<h4>À réviser ensuite</h4><ol class="small">' + b.conseils.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol>' +
      '<div class="row"><button class="btn ghost small" data-a="bilancopie">Copier le bilan (pour un parent ou un professeur)</button></div></div>';
  }
  ACT.bilancopie = function () {
    var b = bilanSemaine(), t = 'Bilan de révision du brevet — 7 derniers jours\n' + b.jours + ' jours de révision sur 7 ; ' + b.revues + ' flashcards revues ; ' + b.rep + ' questions de sujets' + (b.moy != null ? ' (moyenne ' + E.sur20(b.moy) + ' / 20)' : '') + ' ; ' + b.solides + ' notions solides sur ' + b.total + '.\nÀ réviser ensuite :\n- ' + b.conseils.join('\n- ');
    try { navigator.clipboard.writeText(t).then(function () { E.toast('Bilan copié.'); }, function () { E.toast('Copie impossible : sélectionne le texte à la main.'); }); } catch (e) { E.toast('Copie impossible dans ce navigateur.'); }
  };
  var progres0 = V.progres;
  V.progres = function (a, b) { var h = progres0(a, b), i = h.indexOf('<h2>Badges'); return i >= 0 ? h.slice(0, i) + bilanHtml() + h.slice(i) : h + bilanHtml(); };

  /* ───── Installer l'application sur le téléphone ou l'ordinateur (application web, fonctionne hors ligne) ───── */
  var invite = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); invite = e; if (E.curRoute() === 'accueil') E.rerender(); });
  window.addEventListener('appinstalled', function () { invite = null; E.toast('Application installée : elle s\'ouvre maintenant depuis l\'écran d\'accueil.'); });
  function installee() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function carteInstall() {
    if (installee() || !/^https?:/.test(location.protocol)) return '';
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    if (!invite && !ios) return '';
    return '<div class="card install"><div class="row sp"><div><b>Installer Révision Brevet</b><p class="small muted" style="margin:.2rem 0 0">Une icône sur l\'écran d\'accueil, en plein écran, et utilisable sans connexion.</p></div>' +
      (invite ? '<button class="btn" data-a="installer">Installer</button>' : '<p class="small" style="margin:0">Sur iPhone : touche <b>Partager</b> puis <b>Sur l\'écran d\'accueil</b>.</p>') + '</div></div>';
  }
  ACT.installer = function () { if (!invite) return; invite.prompt(); invite.userChoice.then(function () { invite = null; E.rerender(); }); };
  var accueil1 = V.accueil;
  V.accueil = function (a, b) { var h = accueil1(a, b), c = carteInstall(); if (!c) return h; var i = h.indexOf('<div class="card niveau"'); return i >= 0 ? h.slice(0, i) + c + h.slice(i) : c + h; };

  /* ───── Nouvelles sources du quiz chrono (solo et partie à plusieurs, pour jouer en classe) ───── */
  function qcmDe(q, ok, faux, ex) { var o = [ok]; faux.forEach(function (f) { if (o.length < 4 && f != null && o.indexOf(String(f)) < 0) o.push(String(f)); }); return { q: q, ok: ok, opts: shuffle(o), ex: ex }; }
  var F = function (x) { return window.PlusAuto ? window.PlusAuto.fmt(x) : String(x); };
  window.KH_EXTRA = {
    xauto: ['Automatismes de maths', function () {
      return window.PlusAuto.serie(10).map(function (it) {
        if (it.opts) return { q: it.q, ok: it.ok, opts: it.opts, ex: it.ex };
        if (it.f) { var m = /^(−?\d+)\/(\d+)$/.exec(it.rep) || [0, it.rep, '1'], n = +String(m[1]).replace('−', '-'), d = +m[2]; return qcmDe(it.q, it.rep, [(n + 1) + '/' + d, n + '/' + (d + 1), d + '/' + n, (n * 2) + '/' + (d * 2 + 1)], it.ex); }
        var ok = F(it.v); return qcmDe(it.q, ok, (it.faux || []).map(F).concat([F(it.v + 1), F(it.v * 10), F(it.v - 1), F(it.v / 10)]), it.ex);
      });
    }],
    xconj: ['Conjugaison', function () {
      var FR = window.PlusFR, L = FR.verbes(), T = Object.keys(FR.TEMPS);
      return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function () {
        var v = pick(L), t = pick(T), i = Math.floor(Math.random() * 6), ok = FR.conj(v, t)[i][0];
        var faux = shuffle(T.filter(function (u) { return u !== t; })).map(function (u) { return FR.conj(v, u)[i][0]; });
        return qcmDe('« ' + v.inf + ' » au ' + FR.TEMPS[t] + ' : ' + FR.pron(i, ok, t).trim() + ' …', ok, faux, FR.pron(i, ok, t) + ok + ' (' + FR.TEMPS[t] + ').');
      });
    }],
    xhomo: ['Homophones', function () { return shuffle(window.HOMOPHONES || []).slice(0, 10).map(function (h) { return qcmDe(h[0].replace('___', '……'), h[1], h[2].split('|'), h[3]); }); }],
    xpp: ['Accords du participe passé', function () { return shuffle(window.ACCORDS_PP || []).slice(0, 10).map(function (h) { return qcmDe(h[0].replace('___', '……'), h[1], h[2].split('|'), h[3]); }); }],
    xdates: ['Dates d\'histoire', function () {
      var R = window.REPERES || [];
      return shuffle(R.filter(function (r) { return r[4] === 3; })).slice(0, 10).map(function (r) {
        var proches = shuffle(R.filter(function (x) { return x[1] !== r[1] && Math.abs(x[0] - r[0]) < 25; }).map(function (x) { return x[1]; }));
        return qcmDe('Quand : ' + r[2] + ' ?', r[1], proches, r[1] + ' : ' + r[2] + '.');
      });
    }],
    xvilles: ['Villes de France', function () {
      var VI = window.VILLES || [];
      return shuffle(VI).slice(0, 10).map(function (v) { return qcmDe('Quelle ville ? ' + v[4], v[0], shuffle(VI.filter(function (w) { return w !== v; })).map(function (w) { return w[0]; }), v[0] + ' : ' + v[4]); });
    }],
    xom: ['Outre-mer', function () { return shuffle(window.PlusCarte ? window.PlusCarte.omQuestions() : []).slice(0, 10).map(function (q) { return { q: q.q, ok: q.ok, opts: q.opts, ex: q.ex }; }); }]
  };
});
})();
