/* Révision Brevet — pages ajoutées : vidéos de cours, dictée audio, exercices de français, frise chronologique,
   simulateur de note du brevet, nouveaux sujets parus. JavaScript pur, aucune dépendance.
   Branché par js/app.js (PlusTools.install) avant le premier affichage ; les données viennent de data/videos.js,
   data/francais.js et data/frise.js. Progression enregistrée dans S.plus (comprise dans la sauvegarde). */
(function () {
'use strict';
function install(E) {
  var V = E.V, ACT = E.ACT, esc = E.esc, norm = E.norm, $ = E.$, shuffle = E.shuffle, pick = E.pick;
  function P() {   // état propre aux nouvelles pages, réparé s'il est incomplet
    var S = E.state(); if (!S.plus || typeof S.plus !== 'object' || Array.isArray(S.plus)) S.plus = {};
    var p = S.plus;
    ['pass', 'dict', 'frise', 'simu', 'fr'].forEach(function (k) { if (!p[k] || typeof p[k] !== 'object' || Array.isArray(p[k])) p[k] = {}; });
    return p;
  }
  var VIDEOS = window.VIDEOS || {}, CHAINES = window.VIDEO_CHAINES || {};
  var NOTS = E.notions;   // fonction : notions affichées

  /* ───── Menu ───── */
  function addNav(group, items, after) {
    var g = E.NAV.filter(function (x) { return x[0] === group; })[0]; if (!g) return;
    items.forEach(function (it) {
      if (g[1].some(function (x) { return x[0] === it[0]; })) return;
      var i = after ? g[1].map(function (x) { return x[0]; }).indexOf(after) : -1;
      if (i >= 0) { g[1].splice(i + 1, 0, it); after = it[0]; } else g[1].push(it);
    });
  }
  addNav('Cours et fiches', [['videos', 'Vidéos de cours'], ['frise', 'Frise et dates']], 'biblio');
  addNav('S\'entraîner', [['dictee', 'Dictée audio'], ['francais', 'Exercices de français']], 'exos');
  addNav('Organisation', [['simulateur', 'Simulateur de note']], 'notes');
  Object.assign(E.ICO, {
    videos: 'M3 5h18v14H3z M10 9l5 3-5 3z',
    frise: 'M3 12h18 M6 8v8 M12 6v12 M18 9v6',
    dictee: 'M11 5 6 9H3v6h3l5 4z M15 9a4 4 0 0 1 0 6 M18 6a8 8 0 0 1 0 12',
    francais: 'M4 20 10 4h1l6 16 M6.5 14h9 M17 8h4 M19 6v4',
    simulateur: 'M5 3h14v18H5z M8 7h8 M8 11h2 M12 11h2 M16 11h0 M8 15h2 M12 15h2 M8 18h6'
  });

  /* ───── 1) Vidéos de cours ───── */
  function fmtT(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function parseT(t) { var m = /^\s*(?:(\d+)\s*[:h]\s*)?(\d{1,2})\s*[:m']\s*(\d{1,2})\s*s?\s*$|^\s*(\d+)\s*$/.exec(t || ''); if (!m) return null; return m[4] != null ? +m[4] : (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]); }
  var vk = 0;
  function videoBox(v, nid) {
    var id = v[0], key = 'v' + (vk++), pass = (P().pass[id] || []).slice().sort(function (a, b) { return a[0] - b[0]; });
    return '<div class="vcard card"><div class="vhead"><b>' + esc(v[1]) + '</b><span class="tag acc">' + esc(v[2]) + '</span></div>' +
      '<div class="vfac" id="' + key + '"><button class="vplay" data-a="vplay" data-v="' + esc(id) + '" data-k="' + key + '" data-s="' + (v[3] || 0) + '" aria-label="Lire la vidéo ici : ' + esc(v[1]) + '">' +
        '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg" alt="" loading="lazy"><span class="vbtn">▶ Lire ici</span></button></div>' +
      '<div class="row small"><a class="btn ghost small" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + encodeURIComponent(id) + '">Ouvrir sur YouTube</a>' +
        '<span class="muted">La vidéo reste sur la chaîne de son auteur. Rien n\'est chargé avant le clic.</span></div>' +
      '<details class="vpass"' + (pass.length ? ' open' : '') + '><summary>Mes passages' + (pass.length ? ' (' + pass.length + ')' : '') + '</summary>' +
        (pass.length ? '<ul class="vplist">' + pass.map(function (p, i) { return '<li><button class="btn small" data-a="vplay" data-v="' + esc(id) + '" data-k="' + key + '" data-s="' + p[0] + '">▶ ' + fmtT(p[0]) + '</button> <span>' + esc(p[1]) + '</span> <button class="btn ghost small" data-a="vpdel" data-v="' + esc(id) + '" data-i="' + i + '" aria-label="Supprimer ce passage">✕</button></li>'; }).join('') + '</ul>' : '<p class="small muted">Note le moment exact où le prof explique ce dont tu as besoin (par exemple 3:25), puis relance la vidéo directement à ce passage.</p>') +
        '<div class="row"><input class="vp-t" id="vpt-' + key + '" placeholder="3:25" inputmode="numeric" style="width:6.5rem" aria-label="Moment de la vidéo (minutes:secondes)"><input id="vpn-' + key + '" placeholder="Ce que montre ce passage" style="flex:1;min-width:160px" aria-label="Note sur le passage"><button class="btn small" data-a="vpadd" data-v="' + esc(id) + '" data-k="' + key + '">Ajouter le passage</button></div>' +
      '</details></div>';
  }
  function rechercheLinks(n) {
    var ch = CHAINES[n.mat] || [], q = n.video || n.titre;
    return '<div class="row">' + ch.map(function (c) { return '<a class="btn ghost small" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(c + ' ' + q) + '">▶ ' + esc(c) + '</a>'; }).join('') +
      (n.video ? '<a class="btn ghost small" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(n.video) + '">▶ Toutes les vidéos</a>' : '') + '</div>';
  }
  V.videos = function (nid) {
    vk = 0;
    var all = NOTS(), n = nid && all.filter(function (x) { return x.id === nid; })[0];
    if (n) {
      var vs = VIDEOS[n.id] || [];
      return '<p class="crumbs"><a href="#videos">Vidéos de cours</a> › ' + esc(E.matLabel(n.mat)) + '</p>' + E.pageHead(n.titre, esc(n.a)) +
        (E.SCH[n.id] ? E.schemaHtml(n.id) : '') + (E.EXP[n.id] ? E.explication(E.EXP[n.id]) : '') +
        (vs.length ? '<h2>Les vidéos du cours</h2><div class="vgrid">' + vs.map(function (v) { return videoBox(v, n.id); }).join('') + '</div>' : '') +
        '<h2>' + (vs.length ? 'Chercher d\'autres explications' : 'Trouver une vidéo') + '</h2><div class="card">' + rechercheLinks(n) + '</div>' +
        '<div class="row"><a class="btn ghost" href="#biblio">Bibliothèque de notions</a>' + (n.theme ? '<a class="btn ghost" href="#cas/theme/' + esc(n.theme) + '">S\'entraîner sur ce thème</a>' : '') + '</div>';
    }
    var f = V.videos.f = V.videos.f || { m: 'maths' }, mats = Object.keys(E.MATIERES).filter(function (m) { return all.some(function (x) { return x.mat === m; }); });
    if (mats.indexOf(f.m) < 0) f.m = mats[0];
    var L = all.filter(function (x) { return x.mat === f.m; }).sort(function (a, b) { return (VIDEOS[b.id] ? 1 : 0) - (VIDEOS[a.id] ? 1 : 0) || b.imp - a.imp; });
    var nb = Object.keys(VIDEOS).reduce(function (s, k) { return s + VIDEOS[k].length; }, 0);
    return E.pageHead('Vidéos de cours', nb + ' vidéos de cours vérifiées dans toutes les matières (maths : Yvan Monka ; autres matières : Les Bons Profs, Lelivrescolai, SchoolMouv, Paul Olivier…), avec un schéma et une explication pour chaque notion. Ajoute tes propres « passages » pour retrouver le moment exact d\'une explication.') +
      '<div class="chips">' + mats.map(function (m) { var c = all.filter(function (x) { return x.mat === m && VIDEOS[x.id]; }).length; return '<button class="chip' + (f.m === m ? ' on' : '') + '" data-a="vmat" data-v="' + m + '">' + esc(E.MATIERES[m][4] || E.MATIERES[m][0]) + (c ? '<i>' + c + '</i>' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="cols">' + L.map(function (x) {
        var vs = VIDEOS[x.id] || [];
        return '<div class="card"><h4><a href="#videos/' + x.id + '">' + esc(x.titre) + '</a></h4><div class="row tags"><span class="tag i' + x.imp + '">' + E.IMP[x.imp] + '</span>' + (vs.length ? '<span class="tag good">' + vs.length + ' vidéo' + (vs.length > 1 ? 's' : '') + '</span>' : '') + (E.SCH[x.id] ? '<span class="tag">schéma</span>' : '') + '</div>' +
          (vs.length ? '<ul class="small">' + vs.map(function (v) { return '<li>' + esc(v[1]) + ' <span class="muted">— ' + esc(v[2]) + '</span></li>'; }).join('') + '</ul><a class="btn small" href="#videos/' + x.id + '">▶ Regarder</a>' : '<p class="small muted">Pas encore de vidéo choisie : schéma, explication et recherche ciblée.</p><a class="btn ghost small" href="#videos/' + x.id + '">Voir la fiche</a>') + '</div>';
      }).join('') + '</div>';
  };
  ACT.vmat = function (el) { V.videos.f.m = el.dataset.v; E.rerender(); };
  ACT.vplay = function (el) {
    var box = document.getElementById(el.dataset.k), id = el.dataset.v, s = Math.max(0, +el.dataset.s || 0);
    if (!box || !/^[\w-]{11}$/.test(id)) return;
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&autoplay=1' + (s ? '&start=' + s : '') + '" title="Vidéo de cours" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  ACT.vpadd = function (el) {
    var k = el.dataset.k, t = parseT(($('#vpt-' + k) || {}).value), note = (($('#vpn-' + k) || {}).value || '').trim();
    if (t == null) { E.toast('Écris le moment sous la forme minutes:secondes, par exemple 3:25.'); return; }
    var p = P().pass; (p[el.dataset.v] = p[el.dataset.v] || []).push([t, note.slice(0, 160) || 'Passage à revoir']); E.save(); E.rerender(); E.toast('Passage enregistré à ' + fmtT(t) + '.');
  };
  ACT.vpdel = function (el) { var L = (P().pass[el.dataset.v] || []).slice().sort(function (a, b) { return a[0] - b[0]; }); L.splice(+el.dataset.i, 1); if (L.length) P().pass[el.dataset.v] = L; else delete P().pass[el.dataset.v]; E.save(); E.rerender(); };

  /* ───── 2) Dictée audio (synthèse vocale du navigateur) ───── */
  var DIC = window.DICTEES || [], dic = null;
  var PONCT = { ',': 'virgule', '.': 'point', ';': 'point-virgule', ':': 'deux-points', '?': 'point d\'interrogation', '!': 'point d\'exclamation', '«': 'ouvrez les guillemets', '»': 'fermez les guillemets' };
  function voixFr() { var vs = window.speechSynthesis ? speechSynthesis.getVoices() : []; return vs.filter(function (v) { return /^fr(-|_|$)/i.test(v.lang) && /fr-FR|fr_FR/i.test(v.lang); })[0] || vs.filter(function (v) { return /^fr/i.test(v.lang); })[0] || null; }
  function dire(txt, lent) {
    if (!window.speechSynthesis) { E.toast('La lecture à voix haute n\'est pas disponible dans ce navigateur.'); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt), v = voixFr(); u.lang = 'fr-FR'; if (v) u.voice = v; u.rate = (dic ? dic.vitesse : 0.85) * (lent ? 0.85 : 1);
    speechSynthesis.speak(u);
  }
  function groupes(texte) { return texte.match(/[^,;:.!?]+[,;:.!?]*/g).map(function (s) { return s.trim(); }).filter(Boolean); }
  function aDicter(s) { return dic && dic.ponct ? s.replace(/\s*([,;:.!?«»])/g, function (m, c) { return ', ' + PONCT[c] + ', '; }) : s; }
  function tokens(s) { return (String(s).replace(/[’`]/g, '\'').match(/[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ0-9]+(?:['-][A-Za-zÀ-ÖØ-öø-ÿœŒæÆ0-9]+)*'?|[.,;:!?«»]/g) || []); }
  function aligner(a, b) {   // distance d'édition mot à mot (Levenshtein) avec chemin, pour montrer chaque erreur
    var n = a.length, m = b.length, D = [], i, j;
    for (i = 0; i <= n; i++) { D[i] = [i]; } for (j = 1; j <= m; j++) D[0][j] = j;
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    var ops = []; i = n; j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { ops.push([a[i - 1] === b[j - 1] ? 'ok' : 'sub', a[i - 1], b[j - 1]]); i--; j--; }
      else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { ops.push(['del', a[i - 1], '']); i--; }
      else { ops.push(['ins', '', b[j - 1]]); j--; }
    }
    return ops.reverse();
  }
  function opsHtml(ops) {   // texte corrigé : barré = ce qui a été écrit, surligné = la bonne forme
    return ops.map(function (o) {
      var tk = o[1] || o[2], sp = /^[.,)»]$/.test(tk) ? '' : ' ', h;   // pas d'espace avant le point et la virgule
      if (o[0] === 'ok') h = esc(o[1]);
      else if (o[0] === 'sub') h = '<del title="Tu as écrit">' + esc(o[2]) + '</del><ins title="Correction">' + esc(o[1]) + '</ins>';
      else if (o[0] === 'del') h = '<ins title="Oublié">' + esc(o[1]) + '</ins>';
      else h = '<del title="En trop">' + esc(o[2]) + '</del>';
      return sp + h;
    }).join('');
  }
  function estPonct(t) { return /^[.,;:!?«»]$/.test(t); }
  V.dictee = function (id) {
    var p = P();
    if (!id || !DIC.some(function (d) { return d.id === id; })) {
      dic = null;
      return E.pageHead('Dictée audio', 'L\'épreuve de français du brevet comporte une dictée (20 minutes, 10 points). Ici, le texte est lu par la voix de ton navigateur, groupe de mots par groupe de mots, comme en classe ; puis l\'application corrige mot à mot.') +
        (window.speechSynthesis ? '' : '<div class="verdict bad"><b>Lecture à voix haute indisponible.</b> Ouvre l\'application dans Chrome, Edge, Safari ou Firefox récent.</div>') +
        '<div class="cols">' + DIC.map(function (d) { var b = p.dict[d.id]; return '<div class="card"><h4>' + esc(d.titre) + '</h4><div class="row tags"><span class="tag acc">' + esc(d.theme) + '</span>' + (b != null ? '<span class="tag ' + (b >= 8 ? 'good' : b >= 5 ? '' : 'bad') + '">Meilleure note : ' + String(b).replace('.', ',') + ' / 10</span>' : '') + '</div><p class="small"><b>Difficultés :</b> ' + esc(d.difficultes) + '</p><p class="small muted">' + tokens(d.texte).filter(function (t) { return !estPonct(t); }).length + ' mots</p><a class="btn small" href="#dictee/' + d.id + '">Commencer</a></div>'; }).join('') + '</div>' +
        '<div class="card"><h4>Comment se passe la dictée au brevet</h4><ol class="small"><li>Le texte est lu une première fois en entier : on écoute sans écrire.</li><li>Il est dicté par groupes de mots, en indiquant la ponctuation.</li><li>Il est relu une dernière fois : on vérifie les accords (sujet-verbe, participes, adjectifs) et les homophones.</li></ol><p class="small">Méthode de relecture : une relecture pour les verbes (qui fait l\'action ?), une pour les noms et adjectifs (singulier/pluriel, masculin/féminin), une pour les homophones (a/à, et/est, son/sont…).</p></div>';
    }
    var d = DIC.filter(function (x) { return x.id === id; })[0];
    if (!dic || dic.id !== id) dic = { id: id, etape: 0, g: 0, rep: '', vitesse: 0.85, ponct: true, res: null };
    var G = groupes(d.texte);
    var ctrl = '<div class="row small"><label>Vitesse <select id="dvit">' + [[0.7, 'lente'], [0.85, 'normale'], [1, 'rapide']].map(function (o) { return '<option value="' + o[0] + '"' + (dic.vitesse === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="chk"><input type="checkbox" id="dponct"' + (dic.ponct ? ' checked' : '') + '> Annoncer la ponctuation</label>' + (voixFr() ? '' : '<span class="muted">Aucune voix française trouvée : la lecture peut avoir un accent.</span>') + '</div>';
    var etapes = ['1. Écoute', '2. Dictée', '3. Relecture', '4. Correction'].map(function (s, i) { return '<span class="tag' + (i === dic.etape ? ' acc' : i < dic.etape ? ' good' : '') + '">' + s + '</span>'; }).join(' ');
    var corps;
    if (dic.res) {
      var R = dic.res;
      corps = '<div class="verdict ' + (R.note >= 8 ? 'good' : R.note >= 5 ? 'mid' : 'bad') + '"><b>' + String(R.note).replace('.', ',') + ' / 10</b> — ' + R.mots + ' erreur' + (R.mots > 1 ? 's' : '') + ' de mots, ' + R.ponct + ' de ponctuation. <span class="small">(barème indicatif : −0,5 par mot, −0,25 par signe de ponctuation)</span></div>' +
        '<div class="card"><h4>Correction mot à mot</h4><p class="dcorr">' + opsHtml(R.ops) + '</p><p class="small muted"><del>barré</del> = ce que tu as écrit ; <ins>surligné</ins> = la bonne orthographe.</p></div>' +
        (R.liste.length ? '<div class="card"><h4>Tes erreurs à retenir</h4><ul class="small">' + R.liste.slice(0, 15).map(function (x) { return '<li><b>' + esc(x[1]) + '</b>' + (x[0] ? ' (tu as écrit « ' + esc(x[0]) + ' »)' : ' (oublié)') + '</li>'; }).join('') + '</ul></div>' : '') +
        '<div class="row"><button class="btn" data-a="dreset">Recommencer cette dictée</button><a class="btn ghost" href="#dictee">Autres dictées</a><a class="btn ghost" href="#francais">Exercices d\'homophones et d\'accords</a></div>';
    } else {
      var actions = dic.etape === 0 ? '<button class="btn big" data-a="dlire">▶ Écouter le texte en entier</button><button class="btn ghost" data-a="detape" data-v="1">Passer à la dictée</button>' :
        dic.etape === 1 ? '<button class="btn big" data-a="dgroupe">' + (dic.g ? '▶ Groupe suivant' : '▶ Premier groupe') + ' (' + Math.min(dic.g + 1, G.length) + ' / ' + G.length + ')</button><button class="btn ghost" data-a="drepeat"' + (dic.g ? '' : ' disabled') + '>Répéter</button>' + (dic.g >= G.length ? '<button class="btn ghost" data-a="detape" data-v="2">Passer à la relecture</button>' : '') :
        '<button class="btn" data-a="dlire" data-v="lent">▶ Relecture complète</button><button class="btn big" data-a="dcorriger">Corriger ma dictée</button>';
      corps = '<div class="card"><div class="row">' + actions + '<button class="btn ghost small" data-a="dstop">■ Arrêter la voix</button></div>' + ctrl + '</div>' +
        '<textarea id="drep" class="big" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Écris la dictée ici…"' + (dic.etape === 0 ? ' disabled' : '') + '>' + esc(dic.rep) + '</textarea>' +
        '<p class="small muted">Le correcteur orthographique du navigateur est désactivé. Pense aux majuscules et à la ponctuation.</p>';
    }
    return '<p class="crumbs"><a href="#dictee">Dictée audio</a> › ' + esc(d.theme) + '</p>' + E.pageHead(d.titre, '<b>Difficultés travaillées :</b> ' + esc(d.difficultes)) + '<p>' + etapes + '</p>' + corps;
  };
  function dicTexte() { return DIC.filter(function (x) { return x.id === dic.id; })[0].texte; }
  ACT.dlire = function (el) { if (!dic) return; dire(aDicter(dicTexte()), el.dataset.v === 'lent'); };
  ACT.detape = function (el) { dic.etape = +el.dataset.v; if (dic.etape === 1) dic.g = 0; E.rerender(); var t = $('#drep'); if (t) t.focus(); };
  ACT.dgroupe = function () { var G = groupes(dicTexte()); if (dic.g >= G.length) { dic.etape = 2; E.rerender(); return; } dire(aDicter(G[dic.g])); dic.g++; E.rerender(); var t = $('#drep'); if (t) { t.focus(); t.selectionStart = t.selectionEnd = t.value.length; } };
  ACT.drepeat = function () { var G = groupes(dicTexte()); if (dic.g) dire(aDicter(G[dic.g - 1])); };
  ACT.dstop = function () { if (window.speechSynthesis) speechSynthesis.cancel(); };
  ACT.dreset = function () { dic = null; E.rerender(); };
  ACT.dcorriger = function () {
    if (!dic.rep.trim()) { E.toast('Écris d\'abord la dictée dans le cadre.'); return; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    var ops = aligner(tokens(dicTexte()), tokens(dic.rep)), mots = 0, ponct = 0, liste = [];
    ops.forEach(function (o) { if (o[0] === 'ok') return; var pt = estPonct(o[1] || o[2]); if (pt) ponct++; else { mots++; if (o[1]) liste.push([o[2], o[1]]); } });
    var note = Math.max(0, Math.round((10 - mots * 0.5 - ponct * 0.25) * 4) / 4);
    dic.res = { ops: ops, mots: mots, ponct: ponct, note: note, liste: liste }; dic.etape = 3;
    var p = P(); if (p.dict[dic.id] == null || note > p.dict[dic.id]) p.dict[dic.id] = note;
    E.dayCount('q'); if (window.PlusJeu) window.PlusJeu.quest('dict'); E.save(); E.rerender();
  };

  /* ───── 3) Exercices de français : conjugaison, homophones, accords du participe passé ───── */
  var PERS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
  var TEMPS = { pres: 'présent', imp: 'imparfait', ps: 'passé simple', fut: 'futur simple', cond: 'conditionnel présent', subj: 'subjonctif présent', pc: 'passé composé' };
  var END = { imp: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], fut: ['ai', 'as', 'a', 'ons', 'ez', 'ont'], cond: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'] };
  function verbes() {
    var L = [];
    Object.keys(window.VERBES_REG || {}).forEach(function (g) { window.VERBES_REG[g].forEach(function (v) { var p = v.split(':'); L.push({ inf: p[0], g: g, aux: p[1] || 'avoir' }); }); });
    Object.keys(window.VERBES_IRR || {}).forEach(function (v) { L.push({ inf: v, g: 'irr', aux: window.VERBES_IRR[v][6] }); });
    return L;
  }
  function conj(V0, t) {
    var inf = V0.inf, r = inf.slice(0, -2), list;
    function doux(rad, e) { if (/^[aâoô]/.test(e)) { if (/ger$/.test(inf)) return rad + 'e'; if (/cer$/.test(inf)) return rad.slice(0, -1) + 'ç'; } return rad; }
    if (V0.g === 'irr') {
      var I = window.VERBES_IRR[inf];
      if (t === 'pres') list = I[0].split(' '); else if (t === 'ps') list = I[2].split(' '); else if (t === 'subj') list = I[4].split(' ');
      else if (t === 'imp') list = END.imp.map(function (e) { return I[1] + e; }); else if (t === 'fut' || t === 'cond') list = END[t].map(function (e) { return I[3] + e; });
    } else if (V0.g === '1') {
      var E1 = { pres: ['e', 'es', 'e', 'ons', 'ez', 'ent'], imp: END.imp, ps: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'], subj: ['e', 'es', 'e', 'ions', 'iez', 'ent'] };
      if (E1[t]) list = E1[t].map(function (e) { return doux(r, e) + e; }); else if (t === 'fut' || t === 'cond') list = END[t].map(function (e) { return inf + e; });
    } else {
      var E2 = { pres: ['is', 'is', 'it', 'issons', 'issez', 'issent'], imp: END.imp.map(function (e) { return 'iss' + e; }), ps: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'], subj: ['isse', 'isses', 'isse', 'issions', 'issiez', 'issent'] };
      if (E2[t]) list = E2[t].map(function (e) { return r + e; }); else if (t === 'fut' || t === 'cond') list = END[t].map(function (e) { return inf + e; });
    }
    if (t === 'pc') {
      var pp = V0.g === 'irr' ? window.VERBES_IRR[inf][5] : V0.g === '1' ? r + 'é' : r + 'i', etre = V0.aux === 'être';
      var aux = etre ? ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'] : ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
      return aux.map(function (a, i) { if (!etre) return [a + ' ' + pp]; var pl = i >= 3; return (pl ? [pp + 's', pp + 'es'] : [pp, pp + 'e']).concat(i === 4 ? [pp, pp + 'e'] : []).map(function (x) { return a + ' ' + x; }); });
    }
    return list.map(function (x) { return [x]; });
  }
  function pron(i, forme, t) { var p = i === 0 && /^[aeiouyéèêâîôûh]/i.test(forme) ? 'j\'' : PERS[i] + ' '; return (t === 'subj' ? (i === 2 || i === 5 ? 'qu\'' : 'que ') : '') + p; }
  function nettoie(s) { return norm(s).replace(/\s+/g, ' ').trim(); }
  function sansPronom(s) { return String(s).toLowerCase().replace(/[’`]/g, '\'').replace(/\s+/g, ' ').trim().replace(/^(que |qu')/, '').replace(/^(je |j'|tu |il |elle |on |nous |vous |ils |elles )/, '').trim(); }
  var frx = null;
  function nouvelleQ(type) {
    if (type === 'conj') {
      var f = V.francais.f, L = verbes().filter(function (v) { return !f.grp || (f.grp === 'irr' ? v.g === 'irr' : v.g !== 'irr'); }), v = pick(L);
      var tps = f.tps ? [f.tps] : Object.keys(TEMPS), t = pick(tps), i = Math.floor(Math.random() * 6);
      return { type: type, v: v, t: t, i: i, ok: conj(v, t)[i], rep: '', fait: false };
    }
    var bank = type === 'homo' ? window.HOMOPHONES : window.ACCORDS_PP, b = pick(bank);
    return { type: type, b: b, opts: shuffle([b[1]].concat(b[2].split('|'))), fait: false, choix: null };
  }
  V.francais = function () {
    var f = V.francais.f = V.francais.f || { type: 'conj', tps: '', grp: '' }, st = P().fr;
    if (!frx || frx.type !== f.type) frx = nouvelleQ(f.type);
    var sc = st[f.type] || { n: 0, ok: 0 };
    var tabs = '<div class="seg">' + [['conj', 'Conjugaison'], ['homo', 'Homophones'], ['pp', 'Accord du participe passé']].map(function (x) { return '<button class="' + (f.type === x[0] ? 'on' : '') + '" data-a="frtype" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    var q = frx, body;
    if (q.type === 'conj') {
      var forme0 = q.ok[0], tableau = '';
      if (q.fait) tableau = '<details class="more"' + (q.juste ? '' : ' open') + '><summary>Voir toute la conjugaison de « ' + esc(q.v.inf) + ' » au ' + TEMPS[q.t] + '</summary><table class="small">' + conj(q.v, q.t).map(function (x, i) { return '<tr><td class="muted">' + esc(pron(i, x[0], q.t)) + '</td><td><b>' + esc(x[0]) + '</b>' + (x.length > 1 ? ' <span class="muted">(ou ' + esc(x.slice(1).join(', ')) + ')</span>' : '') + '</td></tr>'; }).join('') + '</table></details>';
      body = '<div class="filters small"><label>Temps <select id="frtps"><option value="">Tous les temps</option>' + Object.keys(TEMPS).map(function (k) { return '<option value="' + k + '"' + (f.tps === k ? ' selected' : '') + '>' + TEMPS[k] + '</option>'; }).join('') + '</select></label>' +
        '<label>Verbes <select id="frgrp"><option value="">Tous</option><option value="reg"' + (f.grp === 'reg' ? ' selected' : '') + '>1er et 2e groupes</option><option value="irr"' + (f.grp === 'irr' ? ' selected' : '') + '>Irréguliers (être, avoir, faire…)</option></select></label></div>' +
        '<div class="card frq"><p class="eyebrow">' + esc(TEMPS[q.t]) + (q.v.g === 'irr' ? ' · verbe irrégulier' : ' · ' + q.v.g + (q.v.g === '1' ? 'er' : 'e') + ' groupe') + '</p>' +
        '<p class="frbig">Conjugue <b>« ' + esc(q.v.inf) + ' »</b> au <b>' + esc(TEMPS[q.t]) + '</b> avec <b>' + esc(pron(q.i, forme0, q.t).trim()) + '</b></p>' +
        '<div class="row"><span class="frpron">' + esc(pron(q.i, forme0, q.t)) + '</span><input id="frrep" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(q.rep) + '"' + (q.fait ? ' disabled' : '') + ' style="flex:1;min-width:180px" aria-label="Ta réponse"><button class="btn" data-a="frcheck"' + (q.fait ? ' disabled' : '') + '>Vérifier</button></div>' +
        (q.fait ? '<div class="verdict ' + (q.juste ? 'good' : q.presque ? 'mid' : 'bad') + '"><b>' + (q.juste ? 'Juste !' : q.presque ? 'Presque : attention aux accents.' : 'Pas tout à fait.') + '</b> ' + esc(pron(q.i, forme0, q.t)) + '<b>' + esc(forme0) + '</b>' + (q.ok.length > 1 ? ' (ou ' + esc(q.ok.slice(1).join(', ')) + ')' : '') + astuce(q) + '</div>' + tableau : '') + '</div>';
    } else {
      body = '<div class="card frq"><p class="frbig">' + esc(q.b[0]).replace('___', '<span class="frblank">' + (q.fait ? esc(q.b[1]) : '……') + '</span>') + '</p>' +
        '<div class="row">' + q.opts.map(function (o) { var c = q.fait ? (o === q.b[1] ? ' on' : o === q.choix ? ' rec' : '') : ''; return '<button class="btn ghost' + c + '" data-a="frchoix" data-v="' + esc(o) + '"' + (q.fait ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div>' +
        (q.fait ? '<div class="verdict ' + (q.choix === q.b[1] ? 'good' : 'bad') + '"><b>' + (q.choix === q.b[1] ? 'Juste !' : 'Réponse : ' + esc(q.b[1])) + '</b> — ' + esc(q.b[3]) + '</div>' : '') + '</div>';
    }
    return E.pageHead('Exercices de français', 'Conjugaison, homophones et accords du participe passé : les trois sources d\'erreurs les plus fréquentes dans la dictée et la réécriture du brevet. Les exercices sont tirés au hasard, sans fin.') + tabs +
      '<p class="small muted" style="margin-top:.6rem">Score : <b>' + sc.ok + ' / ' + sc.n + '</b>' + (sc.n ? ' (' + Math.round(sc.ok / sc.n * 100) + ' %)' : '') + '</p>' + body +
      '<div class="row"><button class="btn" data-a="frnext"' + (q.fait ? '' : ' data-skip="1"') + '>' + (q.fait ? 'Question suivante →' : 'Passer') + '</button><a class="btn ghost" href="#dictee">Faire une dictée</a></div>';
  };
  function astuce(q) {
    var t = { ps: ' — Passé simple : 1er groupe en -ai, -as, -a, -âmes, -âtes, -èrent ; 2e groupe en -is, -is, -it…', imp: ' — Imparfait : radical du « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient.', fut: ' — Futur : infinitif (ou radical irrégulier) + -ai, -as, -a, -ons, -ez, -ont.', cond: ' — Conditionnel : radical du futur + terminaisons de l\'imparfait (-ais, -ais, -ait…).', subj: ' — Subjonctif : « que » + radical du « ils » au présent + -e, -es, -e, -ions, -iez, -ent (sauf irréguliers).', pc: q.v.aux === 'être' ? ' — Avec l\'auxiliaire être, le participe s\'accorde avec le sujet.' : ' — Avec avoir, le participe ne s\'accorde pas avec le sujet.', pres: '' }[q.t];
    return '<span class="small">' + esc(t || '') + '</span>';
  }
  function frScore(ok) { var st = P().fr, k = frx.type; st[k] = st[k] || { n: 0, ok: 0 }; st[k].n++; if (ok) st[k].ok++; E.dayCount('q'); if (ok && window.PlusJeu) window.PlusJeu.quest('fr'); E.save(); }
  ACT.frtype = function (el) { V.francais.f.type = el.dataset.v; frx = null; E.rerender(); };
  ACT.frnext = function () { frx = nouvelleQ(V.francais.f.type); E.rerender(); var i = $('#frrep'); if (i) i.focus(); };
  ACT.frcheck = function () {
    var q = frx, v = ($('#frrep') || {}).value || ''; if (!v.trim()) { E.toast('Écris ta réponse.'); return; }
    q.rep = v; var r = sansPronom(v), exact = q.ok.some(function (x) { return x.toLowerCase() === r; }), proche = !exact && q.ok.some(function (x) { return nettoie(x) === nettoie(r); });
    q.fait = true; q.juste = exact; q.presque = proche; frScore(exact); E.rerender(); var b = document.querySelector('[data-a="frnext"]'); if (b) b.focus();
  };
  ACT.frchoix = function (el) { var q = frx; if (q.fait) return; q.choix = el.dataset.v; q.fait = true; frScore(q.choix === q.b[1]); E.rerender(); var b = document.querySelector('[data-a="frnext"]'); if (b) b.focus(); };

  /* ───── 4) Frise chronologique et quiz des dates ───── */
  var REP = window.REPERES || [], frz = null;
  V.frise = function () {
    var f = V.frise.f = V.frise.f || { off: false }, best = P().frise;
    var L = REP.filter(function (r) { return !f.off || r[4] === 3; });
    var min = 1914, max = 2022, X = function (y) { return (y - min) / (max - min) * 100; };
    var periodes = L.map(function (r) { return r[3]; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var quiz = '';
    if (frz) {
      if (frz.mode === 'date') {
        var q = frz.items[frz.i];
        quiz = frz.i >= frz.items.length ? fin() : '<div class="card frq"><p class="eyebrow">Question ' + (frz.i + 1) + ' / ' + frz.items.length + ' · score ' + frz.ok + '</p><p class="frbig">' + esc(q.r[2]) + '</p><div class="kopts">' + q.opts.map(function (o, i) {
          var c = frz.rep == null ? '' : o === q.r[1] ? ' good' : i === frz.rep ? ' bad' : ' dim';
          return '<button class="kopt ' + ['kr', 'kb', 'ky', 'kg'][i] + c + '" data-a="fzrep" data-v="' + i + '"' + (frz.rep == null ? '' : ' disabled') + '><span class="ol">' + 'ABCD'[i] + '</span>' + esc(o) + '</button>';
        }).join('') + '</div>' + (frz.rep != null ? '<div class="row"><button class="btn" data-a="fznext">Suivante →</button></div>' : '') + '</div>';
      } else {
        var o = frz.items[frz.i];
        quiz = frz.i >= frz.items.length ? fin() : '<div class="card frq"><p class="eyebrow">Série ' + (frz.i + 1) + ' / ' + frz.items.length + ' · score ' + frz.ok + '</p><p class="frbig">Clique sur les événements du plus ancien au plus récent.</p><div class="fzord">' + o.ev.map(function (r, i) {
          var pos = o.clic.indexOf(i), juste = o.fait && pos === o.sol.indexOf(i);
          return '<button class="btn ghost' + (pos >= 0 ? ' on' : '') + (o.fait ? (juste ? ' good-b' : ' rec') : '') + '" data-a="fzclic" data-v="' + i + '"' + (o.fait || pos >= 0 ? ' disabled' : '') + '>' + (pos >= 0 ? '<b>' + (pos + 1) + '.</b> ' : '') + esc(r[2]) + (o.fait ? ' <span class="tag">' + esc(r[1]) + '</span>' : '') + '</button>';
        }).join('') + '</div>' + (o.fait ? '<div class="verdict ' + (o.juste ? 'good' : 'bad') + '"><b>' + (o.juste ? 'Bon ordre !' : 'Pas le bon ordre.') + '</b> Ordre correct : ' + o.sol.map(function (k) { return esc(o.ev[k][1]); }).join(' → ') + '</div><div class="row"><button class="btn" data-a="fznext">Suivante →</button></div>' : (o.clic.length ? '<div class="row"><button class="btn ghost small" data-a="fzundo">Annuler le dernier clic</button></div>' : '')) + '</div>';
      }
    }
    function fin() { return '<div class="verdict ' + (frz.ok / frz.items.length >= .8 ? 'good' : frz.ok / frz.items.length >= .5 ? 'mid' : 'bad') + '"><b>' + frz.ok + ' / ' + frz.items.length + '</b> — ' + (frz.ok === frz.items.length ? 'Parfait, tes repères sont solides.' : 'Relis la frise ci-dessous puis recommence.') + '</div><div class="row"><button class="btn" data-a="fzstart" data-v="' + frz.mode + '">Rejouer</button><button class="btn ghost" data-a="fzstop">Fermer le quiz</button></div>'; }
    return E.pageHead('Frise chronologique et dates', 'Les repères du programme d\'histoire de 3e à connaître pour le brevet : ils servent dans le développement construit et pour situer un document. Entraîne-toi avec deux quiz.') +
      '<div class="row"><button class="btn" data-a="fzstart" data-v="date">Quiz : quelle date ?</button><button class="btn" data-a="fzstart" data-v="ordre">Quiz : remets dans l\'ordre</button>' +
        (best.date != null || best.ordre != null ? '<span class="small muted">Meilleurs scores : ' + (best.date != null ? 'dates ' + best.date + ' / 10' : '') + (best.date != null && best.ordre != null ? ' · ' : '') + (best.ordre != null ? 'ordre ' + best.ordre + ' / 5' : '') + '</span>' : '') + '</div>' + quiz +
      '<div class="card fzvue" aria-hidden="true"><div class="fzaxe">' + [1914, 1939, 1945, 1958, 1989, 2020].map(function (y) { return '<span class="fzy" style="left:' + X(y) + '%">' + y + '</span>'; }).join('') +
        '<span class="fzband" style="left:' + X(1914) + '%;width:' + (X(1918.86) - X(1914)) + '%"></span><span class="fzband b2" style="left:' + X(1939.67) + '%;width:' + (X(1945.6) - X(1939.67)) + '%"></span><span class="fzband b3" style="left:' + X(1947) + '%;width:' + (X(1991) - X(1947)) + '%"></span>' +
        L.map(function (r) { return '<i class="fzp' + (r[4] === 3 ? ' k' : '') + '" style="left:' + X(r[0]) + '%" data-tip="' + esc(r[1] + ' : ' + r[2]) + '"></i>'; }).join('') + '</div>' +
        '<p class="small muted"><span class="fzleg"></span> 1914-1918 &nbsp; <span class="fzleg b2"></span> 1939-1945 &nbsp; <span class="fzleg b3"></span> guerre froide (1947-1991)</p></div>' +
      '<label class="chk small"><input type="checkbox" id="fzoff"' + (f.off ? ' checked' : '') + '> Seulement les repères indispensables</label>' +
      periodes.map(function (p) { return '<h2>' + esc(p) + '</h2><ol class="fzlist">' + L.filter(function (r) { return r[3] === p; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (r) { return '<li' + (r[4] === 3 ? ' class="k"' : '') + '><b>' + esc(r[1]) + '</b><span>' + esc(r[2]) + '</span></li>'; }).join('') + '</ol>'; }).join('');
  };
  ACT.fzstart = function (el) {
    var mode = el.dataset.v, pool = REP.filter(function (r) { return r[4] === 3; });
    if (mode === 'date') frz = { mode: mode, i: 0, ok: 0, rep: null, items: shuffle(pool).slice(0, 10).map(function (r) {
      var autres = shuffle(REP.filter(function (x) { return x[1] !== r[1] && Math.abs(x[0] - r[0]) < 25; }).map(function (x) { return x[1]; }).filter(function (d, i, a) { return a.indexOf(d) === i; })).slice(0, 3);
      return { r: r, opts: shuffle([r[1]].concat(autres)) };
    }) };
    else frz = { mode: mode, i: 0, ok: 0, items: [0, 1, 2, 3, 4].map(function () {
      var ev = []; shuffle(pool).forEach(function (r) { if (ev.length < 4 && ev.every(function (x) { return Math.abs(x[0] - r[0]) > 0.3; })) ev.push(r); });
      var sol = ev.map(function (r, i) { return i; }).sort(function (a, b) { return ev[a][0] - ev[b][0]; });
      return { ev: ev, sol: sol, clic: [], fait: false };
    }) };
    E.rerender(); var c = document.querySelector('.frq'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  ACT.fzstop = function () { frz = null; E.rerender(); };
  function fzFin() { if (frz.i >= frz.items.length) { var b = P().frise; if (b[frz.mode] == null || frz.ok > b[frz.mode]) b[frz.mode] = frz.ok; if (window.PlusJeu) window.PlusJeu.quest('frise'); E.save(); } }
  ACT.fzrep = function (el) { var q = frz.items[frz.i]; frz.rep = +el.dataset.v; if (q.opts[frz.rep] === q.r[1]) frz.ok++; E.dayCount('q'); E.rerender(); };
  ACT.fznext = function () { frz.i++; frz.rep = null; fzFin(); E.rerender(); };
  ACT.fzclic = function (el) { var o = frz.items[frz.i]; o.clic.push(+el.dataset.v); if (o.clic.length === o.ev.length) { o.fait = true; o.juste = o.clic.every(function (k, i) { return o.sol[i] === k; }); if (o.juste) frz.ok++; E.dayCount('q'); } E.rerender(); };
  ACT.fzundo = function () { frz.items[frz.i].clic.pop(); E.rerender(); };

  /* ───── 5) Simulateur de note du brevet (session 2026 et suivantes) ───── */
  var EPS = Object.keys(E.EPREUVES);
  function calcSimu(s) {
    var cc = num(s.cc), tw = 0, t = 0, manque = [];
    EPS.forEach(function (k) { var v = num(s[k]), w = E.EPREUVES[k][2]; if (v == null) manque.push(k); else { tw += w; t += v * w; } });
    var ep = tw ? t / tw : null;
    return { cc: cc, ep: ep, finale: cc != null && ep != null ? 0.4 * cc + 0.6 * ep : null, manque: manque };
  }
  function num(v) { if (v === '' || v == null) return null; var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? Math.max(0, Math.min(20, x)) : null; }
  function f2(x) { return (Math.round(x * 100) / 100).toString().replace('.', ','); }
  function mention(n) { return n >= 16 ? 'Mention très bien' : n >= 14 ? 'Mention bien' : n >= 12 ? 'Mention assez bien' : n >= 10 ? 'Admis' : 'Non admis'; }
  V.simulateur = function () {
    var s = P().simu, R = calcSimu(s);
    var objectifs = R.cc != null ? [10, 12, 14, 16].map(function (o) { var x = (o - 0.4 * R.cc) / 0.6; return '<tr><td>' + o + ' / 20 · ' + mention(o) + '</td><td class="n"><b>' + (x <= 0 ? 'déjà acquis' : x > 20 ? 'impossible' : f2(x) + ' / 20') + '</b></td></tr>'; }).join('') : '';
    return E.pageHead('Simulateur de note du brevet', 'Depuis la session 2026, la note finale est calculée ainsi : <b>contrôle continu 40 %</b> (moyenne des moyennes de 3e) et <b>épreuves finales 60 %</b>. Le diplôme est obtenu à partir de 10 / 20 ; mentions à 12, 14 et 16.') +
      '<div class="cols"><div class="card"><h4>Mes notes</h4><div class="filters simu">' +
        '<label>Contrôle continu (moyenne générale de 3e, sur 20)<input class="simu-in" data-k="cc" inputmode="decimal" placeholder="ex. 13,5" value="' + esc(s.cc || '') + '"></label>' +
        EPS.map(function (k) { return '<label>' + esc(E.EPREUVES[k][0]) + ' <span class="muted small">(coefficient ' + E.EPREUVES[k][2] + ')</span><input class="simu-in" data-k="' + k + '" inputmode="decimal" placeholder="sur 20" value="' + esc(s[k] || '') + '"></label>'; }).join('') +
      '</div><div class="row"><button class="btn ghost small" data-a="simureset">Effacer</button></div></div>' +
      '<div class="card" id="simures">' + simuRes(R, objectifs) + '</div></div>' +
      '<p class="small muted">Calcul indicatif, d\'après les règles publiées pour la session 2026 (épreuves finales 60 %, contrôle continu 40 %). Les modalités exactes (arrondis, éventuels points de bonus) sont précisées par ton collège et ta convocation.</p>';
  };
  function simuRes(R, objectifs) {
    return (R.finale != null ? '<div class="verdict ' + (R.finale >= 12 ? 'good' : R.finale >= 10 ? 'mid' : 'bad') + '"><b>' + f2(R.finale) + ' / 20 — ' + mention(R.finale) + '</b></div>' +
      '<p class="small">Contrôle continu : ' + f2(R.cc) + ' × 0,4 = ' + f2(R.cc * 0.4) + ' · Épreuves : ' + f2(R.ep) + ' × 0,6 = ' + f2(R.ep * 0.6) + (R.manque.length ? ' <span class="muted">(moyenne calculée sans : ' + R.manque.map(function (k) { return esc(E.EPREUVES[k][0]); }).join(', ') + ')</span>' : '') + '</p>'
      : '<p class="muted">Indique au moins ta moyenne de contrôle continu et une note d\'épreuve.</p>') +
      (objectifs ? '<h4>Moyenne à obtenir aux épreuves finales</h4><table class="small">' + objectifs + '</table>' : '');
  }
  function majSimu() {
    var R = calcSimu(P().simu), box = $('#simures'); if (!box) return;
    var objectifs = R.cc != null ? [10, 12, 14, 16].map(function (o) { var x = (o - 0.4 * R.cc) / 0.6; return '<tr><td>' + o + ' / 20 · ' + mention(o) + '</td><td class="n"><b>' + (x <= 0 ? 'déjà acquis' : x > 20 ? 'impossible' : f2(x) + ' / 20') + '</b></td></tr>'; }).join('') : '';
    box.innerHTML = simuRes(R, objectifs);
  }
  ACT.simureset = function () { P().simu = {}; E.save(); E.rerender(); };

  /* ───── 6) Nouveaux sujets parus (annales, thèmes à réviser) ───── */
  var ACTU = '<div class="card actu"><p class="eyebrow">Nouveaux sujets parus depuis juin 2026</p>' +
    '<h4>Sujets de référence du brevet 2027 (Éduscol, 24 septembre 2026)</h4>' +
    '<p class="small">Sujets annotés publiés par le ministère pour montrer ce que les correcteurs attendent en 2027 (ce ne sont pas les sujets de juin). Français : deux sujets, sur <i>Le Comte de Monte-Cristo</i> (Dumas) et <i>Débarcadères</i> (Supervielle). Mathématiques : deux sujets, avec une partie automatismes de questions courtes puis une partie raisonnement (1 h 40, 14 points), qui portent sur les statistiques, les probabilités, les fonctions, Pythagore, Thalès, la trigonométrie, le calcul littéral et les transformations. Histoire-géographie-EMC : un sujet, avec analyse de documents et un développement construit plus long et plus exigeant. Sciences : des sujets de physique-chimie, de SVT et de technologie.</p>' +
    '<div class="row"><a class="btn small" target="_blank" rel="noopener" href="https://eduscol.education.gouv.fr/5607/les-epreuves-du-dnb">Ouvrir les sujets de référence (Éduscol)</a></div>' +
    '<h4>Session de remplacement de septembre 2026</h4><p class="small">Métropole et Antilles-Guyane (10 et 11 septembre 2026) et Polynésie (7 septembre 2026) : sujets de remplacement, de même format que juin. Les sujets de septembre sont maintenant <b>dans l\'application, avec leurs questions corrigées</b> : mathématiques (Métropole et Polynésie) et sciences (Métropole). Les sujets de maths de juin des Antilles-Guyane et de Polynésie ont aussi été ajoutés.</p>' +
    '<div class="row"><a class="btn small" href="#annales/MATH_2026_Metropole_septembre">Faire le sujet de septembre</a></div>' +
    '<div class="row"><a class="btn ghost small" target="_blank" rel="noopener" href="https://www.apmep.fr/Brevets-2026">Sujets de maths 2026 et corrigés (APMEP)</a><a class="btn ghost small" target="_blank" rel="noopener" href="https://www.education.gouv.fr/le-diplome-national-du-brevet-10613">Page officielle du brevet</a></div>' +
    '<p class="small muted">Calendrier 2027 annoncé par l\'académie de Paris (à vérifier sur ta convocation) : histoire-géographie-EMC le 25 juin 2027, sciences et mathématiques le 28 juin 2027. Le programme d\'EMC change pour la session 2027.</p></div>';
  var annales0 = V.annales;
  function apresTitre(h, add) {   // insère juste après l'en-tête de page (titre + chapeau)
    var d = h.indexOf('<h1'); if (d < 0) return add + h;
    var e = h.indexOf('</header>', d); if (e >= 0) return h.slice(0, e + 9) + add + h.slice(e + 9);
    var t = h.indexOf('</h1>', d) + 5, l = h.slice(t, t + 20).indexOf('<p class="lead"') === 0 ? h.indexOf('</p>', t) + 4 : t;
    return h.slice(0, l) + add + h.slice(l);
  }
  V.annales = function (sid, page) { var h = annales0(sid, page); return sid ? h : apresTitre(h, ACTU); };
  var pronos0 = V.pronos;
  if (pronos0) V.pronos = function (a, b) {
    var h = pronos0(a, b), add = '<div class="card actu"><p class="eyebrow">Ce que montrent les sujets de référence 2027</p><p class="small">En mathématiques, les deux sujets de référence 2027 couvrent les <b>statistiques</b>, les <b>probabilités</b>, les <b>fonctions</b>, <b>Pythagore, Thalès et la trigonométrie</b>, le <b>calcul littéral</b> et les <b>transformations</b>. En histoire-géographie, le <b>développement construit</b> devient plus long : c\'est la compétence à travailler en priorité. Ces sujets montrent le format attendu, pas les exercices qui tomberont en juin.</p><div class="row"><a class="btn small" href="#videos">Revoir ces chapitres en vidéo</a><a class="btn ghost small" href="#annales">Tous les sujets</a></div></div>';
    return apresTitre(h, add);
  };
  var accueil0 = V.accueil;
  V.accueil = function (a, b) {
    var h = accueil0(a, b), add = '<h2>Nouveau dans l\'application</h2><div class="grid">' +
      [['videos', 'Vidéos de cours', 'Cours d\'Yvan Monka intégrés, schémas et « mes passages »'], ['dictee', 'Dictée audio', 'Dictée lue à voix haute et corrigée mot à mot'], ['francais', 'Exercices de français', 'Conjugaison, homophones, accords à l\'infini'], ['frise', 'Frise et dates', 'Repères d\'histoire et deux quiz'], ['simulateur', 'Simulateur de note', 'Contrôle continu 40 % + épreuves 60 %'], ['annales', 'Sujets de référence 2027', 'Parus sur Éduscol en septembre 2026']]
        .map(function (x) { return '<a class="card tile" href="#' + x[0] + '">' + E.ico(x[0]) + '<b>' + x[1] + '</b><span class="small muted">' + x[2] + '</span></a>'; }).join('') + '</div>';
    return h + add;
  };

  /* Miniature indisponible (hors ligne, réseau filtré) : on la retire, le bouton « Lire ici » reste. */
  document.addEventListener('error', function (e) { var t = e.target; if (t && t.tagName === 'IMG' && t.closest && t.closest('.vplay')) t.remove(); }, true);

  /* ───── Champs de saisie ───── */
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'drep' && dic) dic.rep = t.value;
    if (t.classList && t.classList.contains('simu-in')) { var s = P().simu, v = t.value.trim(); if (v) s[t.dataset.k] = v.slice(0, 6); else delete s[t.dataset.k]; clearTimeout(majSimu.t); majSimu.t = setTimeout(E.save, 500); majSimu(); }
    if (t.id === 'frrep' && frx) frx.rep = t.value;
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'dvit' && dic) dic.vitesse = +t.value;
    if (t.id === 'dponct' && dic) dic.ponct = t.checked;
    if (t.id === 'frtps') { V.francais.f.tps = t.value; frx = null; E.rerender(); }
    if (t.id === 'frgrp') { V.francais.f.grp = t.value; frx = null; E.rerender(); }
    if (t.id === 'fzoff') { V.frise.f.off = t.checked; E.rerender(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id === 'frrep' && frx && !frx.fait) { e.preventDefault(); ACT.frcheck(); }
  });
  window.addEventListener('hashchange', function () { if (window.speechSynthesis && !/^#dictee\//.test(location.hash)) speechSynthesis.cancel(); });
  if (window.speechSynthesis) speechSynthesis.getVoices();   // charge la liste des voix (Chrome la remplit en différé)
  window.PlusFR = { conj: conj, verbes: verbes, pron: pron, TEMPS: TEMPS, tokens: tokens, aligner: aligner, opsHtml: opsHtml };
  return { conj: conj, verbes: verbes, tokens: tokens, aligner: aligner, calcSimu: calcSimu };
}
window.PlusTools = { install: install };
})();
