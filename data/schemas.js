/* SCHÉMAS DES NOTIONS — dessinés à la main pour l'application (SVG, aucune image extérieure, libres de droits).
   SCHEMAS : id de la notion -> [légende, code SVG]. Les couleurs suivent le thème clair / sombre (classes sv-* de css/style.css).
   Le schéma s'affiche dans « Explication détaillée et schéma » de la bibliothèque et sur la page de la matière. */
(function () {
'use strict';
function svg(w, h, body, label) { return '<svg class="schema" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + body + '</svg>'; }
function t(x, y, s, c, a) { return '<text class="' + (c || 'sv-t') + '" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; }
function tm(x, y, s, c) { return t(x, y, s, c, 'middle'); }
function box(x, y, w, h, c, r) { return '<rect class="sv-box' + (c ? ' ' + c : '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 8 : r) + '"/>'; }
function ln(x1, y1, x2, y2, c) { return '<line class="sv-a' + (c ? ' ' + c : '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>'; }
function poly(pts, c) { return '<polygon class="' + (c || 'sv-box') + '" points="' + pts + '"/>'; }
function pl(pts, c) { return '<polyline class="sv-a' + (c ? ' ' + c : '') + '" points="' + pts + '"/>'; }
function circ(x, y, r, c) { return '<circle class="' + (c || 'sv-box') + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
function arr(x1, y1, x2, y2, c) {   // flèche avec pointe dessinée (pas de marker : plusieurs schémas peuvent être sur la même page)
  var a = Math.atan2(y2 - y1, x2 - x1), L = 9, W = 4.5;
  var bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  var p = [x2, y2, bx + W * Math.sin(a), by - W * Math.cos(a), bx - W * Math.sin(a), by + W * Math.cos(a)].map(function (v) { return Math.round(v * 10) / 10; });
  return ln(x1, y1, bx, by, c) + '<polygon class="sv-ah" points="' + p.join(',') + '"/>';
}
function bx(x, y, w, h, title, sub, c) {   // sub === '' : du texte est ajouté dessous, le titre se place en haut de l'encadré
  var ty = sub ? y + h / 2 - 3 : sub === '' ? y + Math.min(h / 2 + 5, 24) : y + h / 2 + 5;
  return box(x, y, w, h, c) + tm(x + w / 2, ty, title) + (sub ? tm(x + w / 2, y + h / 2 + 14, sub, 'sv-s') : '');
}
function rightAngle(x, y, dx, dy) { return pl((x + dx) + ',' + y + ' ' + (x + dx) + ',' + (y + dy) + ' ' + x + ',' + (y + dy)); }

var S = {};

/* ───── Mathématiques ───── */
S['m-pythagore'] = ['Pythagore : dans un triangle rectangle, le carré de l\'hypoténuse (le plus long côté, en face de l\'angle droit) est égal à la somme des carrés des deux autres côtés.',
  svg(640, 250,
    poly('60,200 260,200 60,60') + rightAngle(60, 200, 16, -16) +
    ln(60, 60, 260, 200, 'sv-thick') +
    t(40, 55, 'A') + t(268, 215, 'C') + t(40, 215, 'B') +
    tm(160, 222, 'BC = 4', 'sv-l') + t(14, 135, 'AB = 3', 'sv-l') + t(172, 122, 'AC = ? (hypoténuse)', 'sv-l') +
    box(320, 40, 300, 170, 'sv-acc') +
    t(340, 72, 'Calculer AC :') + t(340, 98, 'AC² = AB² + BC²', 'sv-t') + t(340, 122, 'AC² = 3² + 4² = 9 + 16 = 25', 'sv-l') + t(340, 146, 'AC = √25 = 5', 'sv-l') +
    t(340, 178, 'Réciproque : si AC² = AB² + BC²,', 'sv-s') + t(340, 194, 'alors le triangle est rectangle en B.', 'sv-s'), 'Triangle rectangle et égalité de Pythagore')];

S['m-thales'] = ['Thalès : si (MN) // (BC), les triangles AMN et ABC ont des côtés proportionnels. On écrit les trois rapports dans le même ordre (petit triangle sur grand triangle).',
  svg(640, 260,
    poly('60,220 300,220 140,40') + ln(92, 148, 236, 148, 'sv-thick') +
    t(132, 34, 'A') + t(46, 236, 'B') + t(304, 236, 'C') + t(72, 152, 'M') + t(242, 152, 'N') +
    t(118, 140, '(MN) // (BC)', 'sv-s') +
    box(340, 40, 285, 180, 'sv-acc') +
    t(360, 74, 'AM / AB = AN / AC = MN / BC') +
    t(360, 104, 'Exemple : AM = 3, AB = 6, BC = 8', 'sv-l') + t(360, 128, '3 / 6 = MN / 8  →  MN = 8 × 3 ÷ 6 = 4', 'sv-l') +
    t(360, 160, 'Configuration « papillon » : même', 'sv-s') + t(360, 176, 'égalité, les droites se croisent en A.', 'sv-s') +
    t(360, 200, 'Réciproque : rapports égaux → parallèles.', 'sv-s'), 'Configuration de Thalès')];

S['m-trigo'] = ['Trigonométrie (triangle rectangle) : SOH CAH TOA. On choisit la formule qui relie l\'angle connu, le côté connu et le côté cherché.',
  svg(640, 250,
    poly('60,200 300,200 300,60') + rightAngle(300, 200, -16, -16) +
    '<path class="sv-a sv-thick" d="M 100 200 A 40 40 0 0 0 96 180"/>' + t(108, 192, 'x', 'sv-l') +
    t(44, 214, 'A') + t(306, 214, 'B') + t(306, 56, 'C') +
    tm(180, 222, 'côté adjacent à x', 'sv-l') + t(310, 135, 'opposé à x', 'sv-l') + t(120, 116, 'hypoténuse', 'sv-l') +
    box(380, 30, 245, 190, 'sv-acc') +
    t(398, 62, 'cos x = adjacent / hypoténuse') + t(398, 92, 'sin x = opposé / hypoténuse') + t(398, 122, 'tan x = opposé / adjacent') +
    t(398, 156, 'Moyen mnémotechnique :', 'sv-s') + t(398, 174, 'SOH – CAH – TOA', 'sv-t') +
    t(398, 202, 'Calculatrice en mode degrés !', 'sv-s'), 'Triangle rectangle et formules de trigonométrie')];

S['m-fonctions'] = ['Lire un graphique : l\'image se lit sur l\'axe vertical (on part de x), l\'antécédent sur l\'axe horizontal (on part de y). Une fonction affine f(x) = ax + b donne une droite ; linéaire si b = 0 (passe par l\'origine).',
  svg(640, 280,
    ln(40, 240, 330, 240) + ln(60, 260, 60, 20) + arr(320, 240, 336, 240) + arr(60, 30, 60, 14) +
    t(338, 256, 'x', 'sv-s') + t(68, 22, 'y', 'sv-s') +
    ln(60, 195, 320, 85, 'sv-thick') + t(80, 60, 'f(x) = 0,6x + 1', 'sv-l') +
    '<line class="sv-a" stroke-dasharray="4 4" x1="190" y1="240" x2="190" y2="140"/><line class="sv-a" stroke-dasharray="4 4" x1="190" y1="140" x2="60" y2="140"/>' +
    circ(190, 140, 4, 'sv-ah') + t(184, 256, '2', 'sv-l') + t(40, 144, '2,2', 'sv-l') +
    box(370, 30, 255, 220, 'sv-acc') +
    t(388, 60, 'f(2) = 2,2') + t(388, 80, '2,2 est l\'image de 2', 'sv-s') + t(388, 96, '2 est un antécédent de 2,2', 'sv-s') +
    t(388, 128, 'f(x) = ax + b') + t(388, 148, 'a = coefficient directeur (pente)', 'sv-s') + t(388, 164, 'b = ordonnée à l\'origine', 'sv-s') +
    t(388, 196, 'Linéaire : f(x) = ax', 'sv-l') + t(388, 214, '→ proportionnalité, droite par (0 ; 0)', 'sv-s') + t(388, 236, 'Constante : f(x) = b → droite horizontale', 'sv-s'), 'Graphique d\'une fonction affine')];

S['m-aires'] = ['Formulaire des aires et volumes du collège. Un volume se calcule avec des longueurs dans la même unité ; V en cm³ si les longueurs sont en cm.',
  svg(680, 300,
    box(20, 20, 150, 120) + rectSolid(55, 50) + tm(95, 112, 'Pavé droit', 'sv-t') + tm(95, 130, 'V = L × l × h', 'sv-s') +
    box(185, 20, 150, 120) + '<ellipse class="sv-box sv-acc" cx="260" cy="48" rx="34" ry="9"/><line class="sv-a" x1="226" y1="48" x2="226" y2="92"/><line class="sv-a" x1="294" y1="48" x2="294" y2="92"/><path class="sv-a" d="M226 92 A34 9 0 0 0 294 92"/>' + tm(260, 112, 'Cylindre', 'sv-t') + tm(260, 130, 'V = π × r² × h', 'sv-s') +
    box(350, 20, 150, 120) + poly('425,38 395,94 455,94', 'sv-box sv-acc') + '<ellipse class="sv-box sv-acc" cx="425" cy="94" rx="30" ry="7"/>' + tm(425, 112, 'Cône', 'sv-t') + tm(425, 130, 'V = π × r² × h ÷ 3', 'sv-s') +
    box(515, 20, 150, 120) + poly('590,36 556,92 606,96 628,84', 'sv-box sv-acc') + ln(590, 36, 606, 96) + tm(590, 112, 'Pyramide', 'sv-t') + tm(590, 130, 'V = aire base × h ÷ 3', 'sv-s') +
    box(20, 155, 150, 125) + circ(95, 200, 30, 'sv-box sv-acc') + '<ellipse class="sv-a" cx="95" cy="200" rx="30" ry="8" fill="none"/>' + tm(95, 250, 'Boule', 'sv-t') + tm(95, 268, 'V = 4/3 × π × r³', 'sv-s') +
    box(185, 155, 480, 125, 'sv-acc') + t(205, 184, 'Aires') +
    t(205, 208, 'Rectangle : L × l ; Triangle : base × hauteur ÷ 2', 'sv-l') +
    t(205, 230, 'Disque : π × r² ; Périmètre du cercle : 2 × π × r', 'sv-l') +
    t(205, 252, 'Sphère : 4 × π × r²', 'sv-l') + t(205, 272, '1 L = 1 dm³ = 1 000 cm³ ; 1 m³ = 1 000 L', 'sv-s'), 'Formules d\'aires et de volumes')];
function rectSolid(x, y) { return poly(x + ',' + (y + 12) + ' ' + (x + 60) + ',' + (y + 12) + ' ' + (x + 60) + ',' + (y + 44) + ' ' + x + ',' + (y + 44), 'sv-box sv-acc') + poly(x + ',' + (y + 12) + ' ' + (x + 16) + ',' + y + ' ' + (x + 76) + ',' + y + ' ' + (x + 60) + ',' + (y + 12), 'sv-box') + poly((x + 60) + ',' + (y + 12) + ' ' + (x + 76) + ',' + y + ' ' + (x + 76) + ',' + (y + 32) + ' ' + (x + 60) + ',' + (y + 44), 'sv-box'); }

S['m-proportion'] = ['Proportionnalité : on passe d\'une ligne à l\'autre en multipliant toujours par le même nombre (le coefficient). Produit en croix pour la 4e proportionnelle. Pourcentage : prendre t % d\'un nombre = le multiplier par t/100.',
  svg(640, 230,
    box(30, 30, 360, 100) + ln(150, 30, 150, 130) + ln(230, 30, 230, 130) + ln(310, 30, 310, 130) + ln(30, 80, 390, 80) +
    t(42, 62, 'Masse (kg)', 'sv-l') + t(42, 112, 'Prix (€)', 'sv-l') +
    tm(190, 62, '2') + tm(270, 62, '5') + tm(350, 62, '7') + tm(190, 112, '6') + tm(270, 112, '15') + tm(350, 112, '?') +
    arr(400, 58, 400, 104) + t(408, 86, '× 3', 'sv-t') +
    box(30, 150, 580, 64, 'sv-acc') +
    t(48, 176, 'Produit en croix : ? = 7 × 6 ÷ 2 = 21 €') +
    t(48, 200, 'Augmenter de 20 % : × 1,20 ; Baisser de 20 % : × 0,80 ; Coefficient multiplicateur = 1 ± t/100', 'sv-s'), 'Tableau de proportionnalité')];

S['m-stats'] = ['Médiane : on range la série dans l\'ordre croissant ; la médiane partage la série en deux groupes de même effectif. Moyenne = somme ÷ effectif ; étendue = max − min.',
  svg(640, 200,
    [3, 5, 7, 8, 11, 12, 14].map(function (v, i) { return box(40 + i * 62, 40, 50, 44, i === 3 ? 'sv-hi' : '') + tm(65 + i * 62, 68, String(v)); }).join('') +
    tm(251, 106, 'médiane = 8 (4e valeur sur 7)', 'sv-l') +
    t(40, 32, 'Série rangée (7 valeurs)', 'sv-s') +
    box(40, 125, 560, 62, 'sv-acc') +
    t(58, 150, 'Moyenne = (3 + 5 + 7 + 8 + 11 + 12 + 14) ÷ 7 = 60 ÷ 7 ≈ 8,6', 'sv-l') +
    t(58, 174, 'Étendue = 14 − 3 = 11 ; Effectif pair : médiane = moyenne des 2 valeurs du milieu', 'sv-s'), 'Médiane d\'une série')];

S['m-proba'] = ['Arbre de probabilités : on multiplie le long d\'une branche, on additionne les issues qui réalisent l\'événement. La somme des probabilités issues d\'un même nœud vaut 1.',
  svg(640, 260,
    circ(50, 130, 6, 'sv-ah') +
    ln(56, 128, 200, 70) + ln(56, 132, 200, 190) + t(110, 88, '1/3', 'sv-l') + t(110, 178, '2/3', 'sv-l') +
    bx(200, 52, 60, 36, 'R') + bx(200, 172, 60, 36, 'V') +
    ln(260, 70, 380, 35) + ln(260, 70, 380, 100) + ln(260, 190, 380, 160) + ln(260, 190, 380, 225) +
    t(305, 42, '1/2', 'sv-l') + t(305, 98, '1/2', 'sv-l') + t(305, 166, '1/4', 'sv-l') + t(305, 222, '3/4', 'sv-l') +
    t(386, 40, 'R : 1/3 × 1/2 = 1/6', 'sv-l') + t(386, 105, 'V : 1/3 × 1/2 = 1/6', 'sv-l') + t(386, 165, 'R : 2/3 × 1/4 = 1/6', 'sv-l') + t(386, 230, 'V : 2/3 × 3/4 = 1/2', 'sv-l') +
    t(386, 136, 'P(R au 2e tirage) = 1/6 + 1/6 = 1/3', 'sv-s'), 'Arbre pondéré de probabilités')];

S['m-transfo'] = ['Les transformations : la symétrie axiale (pliage), la symétrie centrale (demi-tour), la translation (glissement), la rotation (on tourne autour d\'un centre) et l\'homothétie (agrandissement ou réduction de rapport k).',
  svg(700, 200,
    box(10, 10, 130, 180) + ln(75, 25, 75, 150) + poly('35,60 60,60 35,100', 'sv-box sv-acc') + poly('115,60 90,60 115,100', 'sv-box') + tm(75, 172, 'Symétrie axiale', 'sv-s') +
    box(148, 10, 130, 180) + circ(213, 90, 3, 'sv-ah') + poly('170,50 200,50 170,80', 'sv-box sv-acc') + poly('256,130 226,130 256,100', 'sv-box') + tm(213, 172, 'Symétrie centrale', 'sv-s') +
    box(286, 10, 130, 180) + poly('300,110 330,110 300,140', 'sv-box sv-acc') + poly('360,50 390,50 360,80', 'sv-box') + arr(312, 104, 368, 46) + tm(351, 172, 'Translation', 'sv-s') +
    box(424, 10, 130, 180) + circ(489, 120, 3, 'sv-ah') + poly('500,120 540,120 500,90', 'sv-box sv-acc') + poly('489,109 489,69 459,109', 'sv-box') + '<path class="sv-a" d="M 525 108 A 36 36 0 0 0 480 86"/>' + tm(489, 172, 'Rotation (90°)', 'sv-s') +
    box(562, 10, 130, 180) + circ(580, 140, 3, 'sv-ah') + poly('600,130 625,130 600,110', 'sv-box sv-acc') + poly('620,120 670,120 620,80', 'sv-box') + ln(580, 140, 670, 120) + ln(580, 140, 620, 80) + tm(627, 172, 'Homothétie k = 2', 'sv-s'), 'Les cinq transformations')];

S['m-angles'] = ['Angles et parallèles : deux angles alternes-internes ou correspondants sont égaux si et seulement si les droites sont parallèles. Somme des angles d\'un triangle = 180°.',
  svg(620, 220,
    ln(30, 60, 330, 60) + ln(30, 160, 330, 160) + ln(110, 210, 250, 10, 'sv-thick') + t(336, 64, '(d)', 'sv-s') + t(336, 164, '(d\')', 'sv-s') +
    '<path class="sv-a" d="M 215 60 A 20 20 0 0 0 200 74"/>' + '<path class="sv-a" d="M 145 160 A 20 20 0 0 0 160 146"/>' +
    t(218, 82, '1', 'sv-l') + t(130, 150, '2', 'sv-l') +
    box(370, 30, 235, 160, 'sv-acc') + t(388, 60, '1 et 2 : alternes-internes') + t(388, 84, 'Égaux ⇔ (d) // (d\')', 'sv-l') +
    t(388, 120, 'Triangle : a + b + c = 180°') + t(388, 144, 'Équilatéral : 3 angles de 60°', 'sv-s') + t(388, 162, 'Isocèle : 2 angles égaux à la base', 'sv-s'), 'Angles alternes-internes')];

S['m-semblables'] = ['Triangles semblables : mêmes angles, côtés proportionnels. Le rapport k s\'applique aux longueurs ; les aires sont multipliées par k² et les volumes par k³.',
  svg(620, 200,
    poly('30,170 130,170 60,110', 'sv-box sv-acc') + poly('170,170 370,170 230,50', 'sv-box') +
    tm(80, 188, '4 cm', 'sv-l') + tm(270, 188, '8 cm', 'sv-l') + arr(140, 140, 165, 140) + t(140, 132, '× 2', 'sv-t') +
    box(400, 30, 205, 150, 'sv-acc') + t(416, 60, 'Rapport k = 2') + t(416, 88, 'Longueurs × 2', 'sv-l') + t(416, 112, 'Aires × 4 (k²)', 'sv-l') + t(416, 136, 'Volumes × 8 (k³)', 'sv-l') + t(416, 164, 'Angles : inchangés', 'sv-s'), 'Agrandissement de rapport 2')];

S['m-equations'] = ['Une équation est une balance en équilibre : on fait la même opération des deux côtés. Équation produit nul : A × B = 0 ⇔ A = 0 ou B = 0.',
  svg(640, 230,
    ln(60, 90, 360, 90, 'sv-thick') + poly('200,90 220,90 210,140', 'sv-box') + ln(150, 200, 270, 200) + ln(210, 140, 210, 200) +
    box(70, 50, 110, 40, 'sv-acc') + tm(125, 76, '3x + 5') + box(240, 50, 110, 40, 'sv-acc') + tm(295, 76, '20') +
    box(390, 20, 235, 195, 'sv-acc') + t(406, 48, '3x + 5 = 20') + t(406, 72, '3x = 20 − 5 (on enlève 5)', 'sv-l') + t(406, 96, '3x = 15', 'sv-l') + t(406, 120, 'x = 15 ÷ 3 = 5 (on divise par 3)', 'sv-l') +
    t(406, 146, 'Vérifier : 3 × 5 + 5 = 20 ✓', 'sv-s') + t(406, 180, '(x − 2)(x + 7) = 0', 'sv-t') + t(406, 202, 'x = 2 ou x = −7', 'sv-l'), 'Balance d\'une équation')];

S['m-litteral'] = ['Distributivité vue avec des aires : k(a + b) = ka + kb. Double distributivité et identités remarquables pour développer ou factoriser.',
  svg(640, 230,
    box(30, 40, 120, 90, 'sv-acc', 2) + box(150, 40, 80, 90, '', 2) + tm(90, 30, 'a', 'sv-l') + tm(190, 30, 'b', 'sv-l') + t(14, 90, 'k', 'sv-l') +
    tm(90, 90, 'k × a') + tm(190, 90, 'k × b') + tm(130, 160, 'k(a + b) = ka + kb', 'sv-t') +
    box(270, 30, 355, 180, 'sv-acc') +
    t(288, 58, '(a + b)(c + d) = ac + ad + bc + bd') +
    t(288, 92, '(a + b)² = a² + 2ab + b²', 'sv-l') + t(288, 116, '(a − b)² = a² − 2ab + b²', 'sv-l') + t(288, 140, '(a − b)(a + b) = a² − b²', 'sv-l') +
    t(288, 172, 'Développer : on enlève les parenthèses.', 'sv-s') + t(288, 192, 'Factoriser : on trouve le facteur commun.', 'sv-s'), 'Distributivité et aires')];

S['m-fractions'] = ['Fractions : pour additionner, même dénominateur ; pour multiplier, numérateur × numérateur et dénominateur × dénominateur ; diviser, c\'est multiplier par l\'inverse.',
  svg(640, 200,
    [0, 1, 2, 3].map(function (i) { return box(30 + i * 45, 40, 45, 50, i < 3 ? 'sv-hi' : '', 0); }).join('') + tm(120, 112, '3/4', 'sv-t') +
    [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return box(250 + i * 22.5, 40, 22.5, 50, i < 6 ? 'sv-hi' : '', 0); }).join('') + tm(340, 112, '6/8 = 3/4', 'sv-t') +
    box(30, 130, 580, 60, 'sv-acc') + t(46, 154, '1/4 + 2/3 = 3/12 + 8/12 = 11/12 ; 2/3 × 5/7 = 10/21', 'sv-l') + t(46, 178, '3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 ; Simplifier : diviser en haut et en bas par le même nombre', 'sv-s'), 'Fractions égales')];

S['m-vitesse'] = ['Vitesse, distance, durée : v = d ÷ t ; d = v × t ; t = d ÷ v. Attention aux unités : 1 h 30 min = 1,5 h (et pas 1,3 h).',
  svg(620, 200,
    poly('130,30 40,180 220,180', 'sv-box sv-acc') + ln(75, 120, 185, 120) + ln(130, 120, 130, 180) +
    tm(130, 100, 'd') + tm(98, 160, 'v') + tm(162, 160, 't') +
    box(260, 30, 340, 150, 'sv-acc') + t(276, 58, 'On cache la grandeur cherchée :') + t(276, 84, 'v = d ÷ t (km/h si d en km, t en h)', 'sv-l') + t(276, 108, 'd = v × t', 'sv-l') + t(276, 132, 't = d ÷ v', 'sv-l') +
    t(276, 162, '45 min = 0,75 h ; 1 m/s = 3,6 km/h', 'sv-s'), 'Triangle vitesse distance durée')];

S['m-conversions'] = ['Tableau de conversion : pour les longueurs, chaque colonne vaut 10 fois la suivante ; pour les aires 100 fois (2 chiffres par colonne) ; pour les volumes 1 000 fois (3 chiffres).',
  svg(640, 170,
    ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'].map(function (u, i) { return box(30 + i * 82, 30, 82, 44, u === 'm' ? 'sv-hi' : '', 0) + tm(71 + i * 82, 58, u); }).join('') +
    arr(80, 92, 580, 92) + tm(330, 112, '× 10 à chaque colonne vers la droite', 'sv-l') +
    t(30, 140, 'Aires : m² → cm² : × 10 000 (100 × 100) ; Volumes : m³ → dm³ : × 1 000 ; 1 dm³ = 1 L', 'sv-s') + t(30, 160, 'Durées : 1 h = 60 min = 3 600 s (pas de système décimal !)', 'sv-s'), 'Tableau de conversion des longueurs')];

S['m-scratch'] = ['Un programme Scratch se lit de haut en bas. Les blocs « répéter » font une boucle, « si… alors… sinon » une condition, et les variables gardent une valeur.',
  svg(620, 240,
    box(30, 20, 230, 34, 'sv-v2', 14) + t(44, 42, 'quand drapeau cliqué', 'sv-t') +
    box(30, 58, 230, 30, 'sv-acc', 4) + t(44, 78, 'mettre côté à 50', 'sv-l') +
    box(30, 92, 230, 30, 'sv-v2', 4) + t(44, 112, 'répéter 4 fois', 'sv-t') +
    box(50, 126, 210, 30, 'sv-acc', 4) + t(62, 146, 'avancer de côté', 'sv-l') +
    box(50, 160, 210, 30, 'sv-acc', 4) + t(62, 180, 'tourner de 90 degrés', 'sv-l') +
    box(300, 20, 300, 200, 'sv-acc') + t(316, 50, 'Ce programme trace un carré') + t(316, 74, 'de côté 50 pas.', 'sv-l') +
    t(316, 108, 'Triangle équilatéral : répéter 3 fois,', 'sv-s') + t(316, 126, 'tourner de 120° (angle extérieur).', 'sv-s') +
    t(316, 158, 'Polygone à n côtés : tourner de 360 ÷ n.', 'sv-s') + t(316, 190, 'Une variable = une boîte qui garde une valeur.', 'sv-s'), 'Programme Scratch qui trace un carré')];

S['m-puissances'] = ['Puissances de 10 et notation scientifique : a × 10ⁿ avec 1 ≤ a < 10. Un exposant négatif indique un nombre plus petit que 1.',
  svg(620, 170,
    box(30, 30, 560, 54, 'sv-acc') + t(46, 62, '10³ = 1 000 ; 10² = 100 ; 10¹ = 10 ; 10⁰ = 1 ; 10⁻¹ = 0,1 ; 10⁻³ = 0,001') +
    t(30, 116, '45 000 = 4,5 × 10⁴ (la virgule recule de 4 rangs)', 'sv-l') + t(30, 140, '0,0072 = 7,2 × 10⁻³ (la virgule avance de 3 rangs)', 'sv-l') +
    t(30, 162, 'Règles : 10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ ;  10ᵃ ÷ 10ᵇ = 10ᵃ⁻ᵇ ;  (10ᵃ)ᵇ = 10ᵃˣᵇ', 'sv-s'), 'Puissances de 10')];

/* ───── Français ───── */
S['fr-classes'] = ['Classes grammaticales : la nature d\'un mot (ce qu\'il est dans le dictionnaire). Les mots variables changent de forme (genre, nombre, personne) ; les invariables jamais.',
  svg(780, 236,
    bx(320, 14, 140, 38, 'Les mots', '', 'sv-acc') + ln(390, 52, 195, 80) + ln(390, 52, 590, 80) +
    bx(105, 80, 180, 36, 'Variables', '', 'sv-hi') + bx(500, 80, 180, 36, 'Invariables', '', 'sv-hi') +
    ['nom', 'déterminant', 'adjectif', 'pronom', 'verbe'].map(function (m, i) { var x = 10 + i * 76; return ln(195, 116, x + 36, 150) + box(x, 150, 72, 30, 'sv-acc', 6) + tm(x + 36, 170, m, 'sv-s'); }).join('') +
    ['adverbe', 'préposition', 'conj. coord.', 'conj. sub.', 'interjection'].map(function (m, i) { var x = 398 + i * 76; return ln(590, 116, x + 36, 150) + box(x, 150, 72, 30, 'sv-acc', 6) + tm(x + 36, 170, m, 'sv-s'); }).join('') +
    t(10, 210, 'Conjonctions de coordination : mais, ou, et, donc, or, ni, car.', 'sv-s') + t(10, 228, 'Conjonctions de subordination : que, quand, comme, si, lorsque, puisque…', 'sv-s'), 'Les classes grammaticales')];

S['fr-fonctions'] = ['Fonctions : le rôle du mot dans la phrase. On trouve d\'abord le verbe, puis son sujet (« Qui est-ce qui ? »), puis ses compléments.',
  svg(680, 200,
    box(20, 70, 120, 40, 'sv-acc') + tm(80, 95, 'Le jeune soldat') + box(150, 70, 80, 40, 'sv-hi') + tm(190, 95, 'attend') + box(240, 70, 120, 40, 'sv-acc') + tm(300, 95, 'l\'ennemi') + box(370, 70, 160, 40, 'sv-v2') + tm(450, 95, 'dans la tranchée') + box(540, 70, 120, 40, 'sv-v2') + tm(600, 95, 'toute la nuit') +
    tm(80, 56, 'sujet', 'sv-l') + tm(190, 56, 'verbe', 'sv-l') + tm(300, 56, 'COD', 'sv-l') + tm(450, 56, 'CC de lieu', 'sv-l') + tm(600, 56, 'CC de temps', 'sv-l') +
    t(20, 146, 'COD : verbe + « quoi ? / qui ? »  ·  COI : verbe + « à / de quoi ? »  ·  Attribut du sujet : après être, paraître, sembler…', 'sv-s') +
    t(20, 168, 'Les compléments circonstanciels se déplacent et se suppriment ; le COD, non.', 'sv-s') +
    t(20, 190, 'Épithète (collée au nom), apposition (séparée par une virgule), complément du nom (le casque du soldat).', 'sv-s'), 'Fonctions dans une phrase')];

S['fr-temps'] = ['Valeurs des temps dans un récit au passé : le passé simple pour les actions de premier plan (brèves, successives), l\'imparfait pour l\'arrière-plan (description, habitude, durée).',
  svg(680, 200,
    arr(20, 120, 660, 120) + t(620, 140, 'temps', 'sv-s') +
    box(40, 104, 560, 32, 'sv-v2', 6) + t(50, 126, 'imparfait : il pleuvait, la tranchée était boueuse… (arrière-plan, durée)', 'sv-l') +
    circ(170, 70, 7, 'sv-ah') + circ(330, 70, 7, 'sv-ah') + circ(490, 70, 7, 'sv-ah') +
    tm(170, 50, 'il sortit', 'sv-t') + tm(330, 50, 'il rampa', 'sv-t') + tm(490, 50, 'il entendit', 'sv-t') +
    t(40, 172, 'Passé simple = actions ponctuelles de premier plan.  Présent de narration : rend une scène vivante.', 'sv-s') +
    t(40, 192, 'Présent de vérité générale : « La guerre est absurde. »  Plus-que-parfait : action antérieure.', 'sv-s'), 'Frise des temps du récit')];

S['fr-narrateur'] = ['Le point de vue (focalisation) : ce que le narrateur sait et montre. Interne : à travers un personnage. Omniscient : il sait tout. Externe : comme une caméra.',
  svg(680, 190,
    bx(20, 30, 200, 120, 'Interne', '', 'sv-acc') + t(36, 108, 'On voit ce que voit un', 'sv-s') + t(36, 124, 'personnage, ses pensées.', 'sv-s') +
    bx(240, 30, 200, 120, 'Omniscient', '', 'sv-acc') + t(256, 108, 'Le narrateur sait tout :', 'sv-s') + t(256, 124, 'passé, avenir, pensées de tous.', 'sv-s') +
    bx(460, 30, 200, 120, 'Externe', '', 'sv-acc') + t(476, 108, 'Seulement l\'extérieur :', 'sv-s') + t(476, 124, 'gestes, paroles, décor.', 'sv-s') +
    t(20, 178, 'Narrateur interne (« je », personnage) ou externe (« il », hors de l\'histoire).', 'sv-s'), 'Les trois points de vue')];

S['fr-reflexion'] = ['Plan d\'un sujet de réflexion : introduction (amorce, question, annonce du plan), deux ou trois parties avec un argument + un exemple chacune, conclusion (bilan + ouverture).',
  svg(680, 220,
    bx(20, 20, 640, 40, 'Introduction : amorce → reformulation du sujet → annonce du plan', '', 'sv-acc') +
    bx(20, 72, 205, 92, 'Partie 1', 'argument + exemple', '') + bx(237, 72, 205, 92, 'Partie 2', 'argument + exemple', '') + bx(455, 72, 205, 92, 'Partie 3 (facultative)', 'nuance ou synthèse', '') +
    bx(20, 176, 640, 36, 'Conclusion : réponse claire à la question → ouverture', '', 'sv-acc'), 'Plan d\'une argumentation')];

S['fr-imagination'] = ['Le schéma narratif pour construire un récit d\'imagination cohérent, au temps et à la personne imposés par la consigne.',
  svg(700, 150,
    ['Situation initiale', 'Élément perturbateur', 'Péripéties', 'Dénouement', 'Situation finale'].map(function (s, i) { return box(10 + i * 138, 40, 126, 60, i === 2 ? 'sv-hi' : 'sv-acc') + tm(73 + i * 138, 76, s, 'sv-l') + (i < 4 ? arr(136 + i * 138, 70, 148 + i * 138, 70) : ''); }).join('') +
    t(10, 130, 'Vérifier la consigne : qui raconte ? à quel temps ? quelle situation ? Penser aux sentiments et au dialogue.', 'sv-s'), 'Schéma narratif')];

/* ───── Histoire ───── */
S['h-1gm'] = ['La Première Guerre mondiale : une guerre de mouvement (1914), puis de position dans les tranchées (1915-1917), et le retour du mouvement (1918). Une guerre totale.',
  svg(700, 170, frise(1914, 1919, [[1914, 'Début (août)'], [1916, 'Verdun, Somme'], [1917, 'USA ; Russie sort'], [1918.86, '11 nov. armistice']], 'Guerre de position (tranchées)', 1915, 1917.9) +
    t(20, 150, 'Traité de Versailles : 28 juin 1919. Bilan : environ 10 millions de soldats morts. Génocide des Arméniens (1915).', 'sv-s'), 'Frise de la Première Guerre mondiale')];

S['h-2gm'] = ['La Seconde Guerre mondiale : guerre d\'anéantissement, génocide des Juifs et des Tsiganes, plus de 60 millions de morts (plus de civils que de militaires).',
  svg(700, 170, frise(1939, 1946, [[1939.67, '1er sept. Pologne'], [1940.45, 'Défaite France'], [1941.95, 'URSS, USA'], [1943.1, 'Stalingrad'], [1944.43, '6 juin Débarquement'], [1945.35, '8 mai 1945']], 'Génocide (« Solution finale » 1942)', 1941.5, 1945) +
    t(20, 150, 'Japon : Hiroshima et Nagasaki (6 et 9 août 1945), capitulation le 2 septembre 1945.', 'sv-s'), 'Frise de la Seconde Guerre mondiale')];
function frise(a, b, ev, bande, ba, bb, step) {
  var X = function (y) { return 60 + (y - a) / (b - a) * 600; }, h = arr(20, 80, 685, 80);
  for (var y = a; y <= b; y += step || 1) h += ln(X(y), 74, X(y), 86) + tm(X(y), 102, String(y), 'sv-s');
  if (bande) h += box(X(ba), 112, X(bb) - X(ba), 22, 'sv-v2', 4) + tm((X(ba) + X(bb)) / 2, 128, bande, 'sv-s');
  ev.forEach(function (e, i) { var x = X(e[0]); h += circ(x, 80, 5, 'sv-ah') + ln(x, 75, x, i % 2 ? 46 : 30) + tm(x, i % 2 ? 42 : 26, e[1], 'sv-l'); });
  return h;
}

S['h-guerre-froide'] = ['La guerre froide (1947-1991) : deux blocs s\'opposent sans guerre directe, avec des crises (Berlin, Cuba) et des guerres par alliés interposés (Corée, Vietnam).',
  svg(700, 220,
    bx(20, 20, 280, 120, 'Bloc de l\'Ouest — États-Unis', '', 'sv-acc') + t(36, 78, 'Démocratie libérale, capitalisme', 'sv-s') + t(36, 96, 'OTAN (1949), plan Marshall (1947)', 'sv-s') + t(36, 114, 'Doctrine Truman : endiguement', 'sv-s') +
    bx(400, 20, 280, 120, 'Bloc de l\'Est — URSS', '', 'sv-v2') + t(416, 78, 'Démocratie populaire, communisme', 'sv-s') + t(416, 96, 'Pacte de Varsovie (1955)', 'sv-s') + t(416, 114, 'Doctrine Jdanov (1947)', 'sv-s') +
    arr(302, 70, 398, 70) + arr(398, 90, 302, 90) + tm(350, 60, 'tensions', 'sv-s') +
    t(20, 168, 'Crises : blocus de Berlin (1948-1949), mur de Berlin (1961), Cuba (1962).', 'sv-l') + t(20, 190, 'Fin : chute du mur (9 novembre 1989), disparition de l\'URSS (décembre 1991).', 'sv-l'), 'Les deux blocs de la guerre froide')];

S['h-europe'] = ['La construction européenne : de 6 pays fondateurs (1957) à 27 États membres aujourd\'hui.',
  svg(700, 190, frise(1950, 2030, [], '', 0, 0, 10) +
    [[1951, 'CECA (1951)', 30], [1957, 'Traité de Rome (1957)', 124], [1992, 'Maastricht (1992)', 30], [2002, 'Euro (2002)', 124], [2004, 'Élargissement (2004)', 46], [2020, 'Brexit (2020)', 30]].map(function (e) { var x = 60 + (e[0] - 1950) / 80 * 600, bas = e[2] > 80; return circ(x, 80, 5, 'sv-ah') + ln(x, bas ? 85 : 75, x, bas ? e[2] - 12 : e[2] + 4) + tm(x, e[2], e[1], 'sv-l'); }).join('') +
    t(20, 160, 'Six fondateurs : France, RFA, Italie, Belgique, Pays-Bas, Luxembourg. Espace Schengen : libre circulation.', 'sv-s'), 'Frise de la construction européenne')];

S['h-totalitarismes'] = ['Les régimes totalitaires (URSS de Staline, Allemagne nazie) contrôlent tout : un parti unique, un chef adulé, la propagande, la terreur, l\'embrigadement de la jeunesse.',
  svg(680, 214,
    circ(340, 100, 46, 'sv-box sv-hi') + tm(340, 96, 'Régime') + tm(340, 114, 'totalitaire') +
    [['Parti unique', 120, 36], ['Culte du chef', 560, 36], ['Propagande', 110, 164], ['Terreur, police', 570, 164], ['Embrigadement', 340, 186]].map(function (e) { return box(e[1] - 70, e[2] - 18, 140, 32, 'sv-acc') + tm(e[1], e[2] + 3, e[0], 'sv-l') + ln(e[1] + (e[1] < 340 ? 70 : e[1] > 340 ? -70 : 0), e[2] + (e[2] > 100 ? -18 : 14), 340 + (e[1] < 340 ? -40 : e[1] > 340 ? 40 : 0), 100 + (e[2] > 100 ? 30 : -30)); }).join(''), 'Caractéristiques des régimes totalitaires')];

S['h-vichy'] = ['La France dans la guerre : après la défaite de juin 1940, le régime de Vichy (Pétain) collabore avec l\'Allemagne ; la Résistance intérieure et la France libre (de Gaulle) s\'y opposent.',
  svg(680, 200,
    bx(20, 20, 300, 130, 'Régime de Vichy (Pétain)', '', 'sv-v2') + t(36, 76, '10 juillet 1940 : pleins pouvoirs', 'sv-s') + t(36, 94, '« Travail, Famille, Patrie »', 'sv-s') + t(36, 112, 'Collaboration, lois antisémites', 'sv-s') + t(36, 130, 'Rafle du Vél d\'Hiv (juillet 1942)', 'sv-s') +
    bx(360, 20, 300, 130, 'Résistance', '', 'sv-acc') + t(376, 76, 'Appel du 18 juin 1940 (de Gaulle)', 'sv-s') + t(376, 94, 'France libre (Londres) + réseaux', 'sv-s') + t(376, 112, 'CNR unifié par Jean Moulin (1943)', 'sv-s') + t(376, 130, 'Libération : août 1944 (Paris)', 'sv-s') +
    t(20, 182, 'Programme du CNR (1944) : Sécurité sociale, vote des femmes (1944, premier vote en 1945).', 'sv-l'), 'Vichy et la Résistance')];

/* ───── Géographie ───── */
S['g-aires-urbaines'] = ['Une aire d\'attraction d\'une ville (ancienne « aire urbaine ») : le pôle (ville-centre et banlieue) et la couronne périurbaine, dont au moins 15 % des actifs travaillent dans le pôle.',
  svg(680, 244,
    circ(170, 120, 105, 'sv-box') + circ(170, 120, 68, 'sv-box sv-acc') + circ(170, 120, 32, 'sv-box sv-hi') +
    tm(170, 124, 'Centre') + tm(170, 76, 'Banlieue', 'sv-l') + tm(170, 36, 'Couronne périurbaine', 'sv-s') +
    arr(262, 196, 205, 135) + t(178, 236, 'navettes domicile-travail', 'sv-s') +
    box(310, 20, 355, 200, 'sv-acc') + t(326, 48, 'Métropolisation') + t(326, 72, 'Concentration des hommes, des activités', 'sv-s') + t(326, 88, 'et des pouvoirs dans les grandes villes.', 'sv-s') +
    t(326, 118, 'Périurbanisation') + t(326, 142, 'Les villes s\'étalent : maisons individuelles,', 'sv-s') + t(326, 158, 'voiture, zones commerciales en périphérie.', 'sv-s') +
    t(326, 190, 'Environ 93 % des Français vivent dans', 'sv-s') + t(326, 206, 'l\'aire d\'attraction d\'une ville.', 'sv-s'), 'Schéma d\'une aire d\'attraction urbaine')];

S['g-croquis'] = ['Réussir un croquis : un titre, une légende organisée en parties, des figurés adaptés (surfaces, points, lignes et flèches) et une réalisation soignée.',
  svg(680, 170,
    box(20, 20, 200, 130, 'sv-acc') + tm(120, 44, 'Surfaces (zones)', 'sv-l') + box(50, 60, 60, 36, 'sv-hi', 2) + box(120, 60, 60, 36, 'sv-v2', 2) + tm(120, 124, 'ex. : espaces urbains', 'sv-s') +
    box(240, 20, 200, 130, 'sv-acc') + tm(340, 44, 'Points (lieux)', 'sv-l') + circ(300, 82, 10, 'sv-ah') + poly('370,70 382,94 358,94', 'sv-ah') + tm(340, 124, 'ex. : métropoles, ports', 'sv-s') +
    box(460, 20, 200, 130, 'sv-acc') + tm(560, 44, 'Lignes et flèches', 'sv-l') + arr(490, 80, 630, 80, 'sv-thick') + tm(560, 124, 'ex. : flux, axes', 'sv-s'), 'Les figurés d\'un croquis')];

/* ───── EMC ───── */
S['e-institutions'] = ['Les institutions de la Ve République (Constitution de 1958) : séparation des pouvoirs exécutif, législatif et judiciaire ; le peuple souverain élit le président et les députés.',
  svg(700, 250,
    bx(250, 200, 200, 40, 'Les citoyens (électeurs)', '', 'sv-hi') +
    bx(20, 30, 220, 110, 'Pouvoir exécutif', '', 'sv-acc') + t(34, 88, 'Président (élu pour 5 ans)', 'sv-s') + t(34, 106, 'nomme le Premier ministre', 'sv-s') + t(34, 124, 'et le gouvernement', 'sv-s') +
    bx(260, 30, 200, 110, 'Pouvoir législatif', '', 'sv-acc') + t(274, 88, 'Parlement : Assemblée', 'sv-s') + t(274, 106, 'nationale + Sénat', 'sv-s') + t(274, 124, 'vote les lois et contrôle', 'sv-s') +
    bx(480, 30, 200, 110, 'Pouvoir judiciaire', '', 'sv-acc') + t(494, 88, 'Juges indépendants', 'sv-s') + t(494, 106, 'appliquent la loi', 'sv-s') + t(494, 124, 'et jugent', 'sv-s') +
    arr(300, 200, 150, 142) + arr(380, 200, 380, 142) + t(20, 226, 'élisent (suffrage universel direct)', 'sv-s') +
    'Les pouvoirs de la Ve République')];

S['e-valeurs'] = ['Les valeurs et symboles de la République française (article 1er et 2 de la Constitution).',
  svg(680, 170,
    box(20, 20, 640, 40, 'sv-acc') + tm(340, 46, 'Liberté · Égalité · Fraternité — et la laïcité') +
    ['Drapeau tricolore', 'La Marseillaise', 'Marianne', '14 juillet', 'Coq gaulois'].map(function (s, i) { return box(20 + i * 130, 80, 120, 40, '') + tm(80 + i * 130, 105, s, 'sv-l'); }).join('') +
    t(20, 150, '« La France est une République indivisible, laïque, démocratique et sociale. » (art. 1er, Constitution de 1958)', 'sv-s'), 'Valeurs et symboles de la République')];

/* ───── Physique-chimie ───── */
S['p-atome'] = ['L\'atome : un noyau (protons + et neutrons) très petit, entouré d\'électrons (−). Il est électriquement neutre. Un ion a gagné (−) ou perdu (+) des électrons.',
  svg(640, 230,
    '<ellipse class="sv-a" cx="140" cy="115" rx="110" ry="40" fill="none"/>' + '<ellipse class="sv-a" cx="140" cy="115" rx="110" ry="40" fill="none" transform="rotate(60 140 115)"/>' + '<ellipse class="sv-a" cx="140" cy="115" rx="110" ry="40" fill="none" transform="rotate(-60 140 115)"/>' +
    circ(140, 115, 16, 'sv-box sv-hi') + tm(140, 120, '+', 'sv-t') + circ(250, 115, 6, 'sv-ah') + circ(85, 35, 6, 'sv-ah') + circ(85, 195, 6, 'sv-ah') +
    box(290, 20, 335, 190, 'sv-acc') + t(306, 50, 'Noyau : protons (+) et neutrons') + t(306, 74, 'Électrons (−) autour du noyau', 'sv-l') + t(306, 98, 'Nb de protons = nb d\'électrons → neutre', 'sv-s') +
    t(306, 130, 'Ion positif (cation) : a perdu des électrons', 'sv-s') + t(306, 148, 'ex. : Na⁺, Cu²⁺, Fe³⁺', 'sv-s') + t(306, 172, 'Ion négatif (anion) : a gagné des électrons', 'sv-s') + t(306, 190, 'ex. : Cl⁻ ; test : nitrate d\'argent', 'sv-s'), 'Modèle de l\'atome')];

S['p-etats'] = ['Les changements d\'état : solide, liquide, gaz. La masse se conserve, le volume change. Pour l\'eau pure, la température reste constante (0 °C, 100 °C) pendant le changement.',
  svg(640, 240,
    bx(250, 20, 140, 50, 'Gaz', 'particules dispersées', 'sv-acc') + bx(40, 170, 140, 50, 'Solide', 'particules rangées', 'sv-acc') + bx(460, 170, 140, 50, 'Liquide', 'particules en contact', 'sv-acc') +
    arr(180, 186, 456, 186) + tm(318, 178, 'fusion', 'sv-l') + arr(456, 210, 180, 210) + tm(318, 228, 'solidification', 'sv-l') +
    arr(500, 168, 380, 72) + t(456, 118, 'vaporisation', 'sv-l') + arr(352, 72, 470, 168) + t(372, 140, 'liquéfaction', 'sv-s') +
    arr(110, 168, 250, 64) + t(110, 110, 'sublimation', 'sv-s') + arr(262, 72, 132, 168) + t(196, 150, 'condensation', 'sv-s'), 'Les changements d\'état')];

S['p-electricite'] = ['Circuits : en série, l\'intensité est la même partout et les tensions s\'additionnent ; en dérivation, les tensions sont égales et les intensités s\'additionnent. Loi d\'Ohm : U = R × I.',
  svg(680, 230,
    pl('40,60 280,60 280,180 40,180 40,60') + box(30, 100, 20, 40, 'sv-hi', 2) + t(8, 96, '+', 'sv-l') + circ(150, 60, 14, 'sv-box sv-acc') + ln(140, 50, 160, 70) + ln(160, 50, 140, 70) + box(250, 100, 60, 24, 'sv-acc', 2) + tm(280, 118, 'R', 'sv-l') +
    circ(150, 180, 12, 'sv-box') + tm(150, 185, 'A', 'sv-l') + tm(160, 214, 'Série : une seule boucle', 'sv-s') +
    box(340, 20, 325, 190, 'sv-acc') + t(356, 50, 'U = R × I') + t(356, 74, 'U en volts (V), R en ohms (Ω), I en ampères (A)', 'sv-s') +
    t(356, 104, 'Ampèremètre : en série', 'sv-l') + t(356, 126, 'Voltmètre : en dérivation', 'sv-l') + t(356, 156, 'P = U × I (watts)', 'sv-t') + t(356, 180, 'E = P × t (J si t en s ; Wh si t en h)', 'sv-s'), 'Circuit en série et loi d\'Ohm')];

S['p-energie'] = ['Une chaîne énergétique : un convertisseur transforme une forme d\'énergie en une autre. L\'énergie totale se conserve, mais une partie est « perdue » (souvent en chaleur).',
  svg(680, 200,
    bx(20, 60, 150, 50, 'Énergie chimique', 'carburant', 'sv-acc') + arr(172, 85, 238, 85) +
    bx(240, 50, 180, 70, 'Moteur', 'convertisseur', 'sv-v2') + arr(422, 75, 488, 75) + bx(490, 50, 170, 50, 'Énergie cinétique', 'mouvement (utile)', 'sv-acc') +
    arr(330, 122, 330, 160) + tm(330, 180, 'Énergie thermique (pertes)', 'sv-l') +
    t(20, 150, 'Ec = ½ × m × v²', 'sv-t') + t(490, 140, 'Rendement = utile ÷ reçue', 'sv-s'), 'Chaîne énergétique d\'un moteur')];

S['p-vitesse'] = ['Le mouvement : la trajectoire (rectiligne, circulaire, curviligne) et la vitesse (uniforme, accéléré, ralenti) se voient sur une chronophotographie.',
  svg(680, 170,
    [0, 1, 2, 3, 4, 5].map(function (i) { return circ(40 + i * 50, 40, 6, 'sv-ah'); }).join('') + t(360, 44, 'Uniforme : points également espacés', 'sv-l') +
    [0, 1, 3, 6, 10, 15].map(function (d) { return circ(40 + d * 18, 90, 6, 'sv-ah'); }).join('') + t(360, 94, 'Accéléré : l\'écart augmente', 'sv-l') +
    [0, 5, 9, 12, 14, 15].map(function (d) { return circ(40 + d * 18, 140, 6, 'sv-ah'); }).join('') + t(360, 144, 'Ralenti : l\'écart diminue', 'sv-l'), 'Chronophotographies')];

/* ───── SVT ───── */
S['s-genetique'] = ['Du corps à l\'ADN : chaque cellule contient un noyau avec 23 paires de chromosomes (46). Un chromosome est une molécule d\'ADN ; un gène est une portion d\'ADN qui porte une information.',
  svg(700, 200,
    bx(10, 50, 120, 70, 'Organisme', '', 'sv-acc') + arr(132, 85, 158, 85) +
    circ(210, 85, 48, 'sv-box sv-acc') + circ(214, 88, 20, 'sv-box sv-hi') + tm(210, 152, 'Cellule + noyau', 'sv-l') + arr(262, 85, 288, 85) +
    '<path class="sv-a sv-thick" d="M 310 50 L 350 120 M 350 50 L 310 120"/>' + tm(330, 152, 'Chromosome', 'sv-l') + arr(372, 85, 398, 85) +
    '<path class="sv-a sv-thick" d="M 410 60 C 440 40, 460 130, 490 110 S 540 40, 570 60"/><path class="sv-a" d="M 410 110 C 440 130, 460 40, 490 60 S 540 130, 570 110"/>' + tm(490, 152, 'ADN (double hélice)', 'sv-l') +
    box(590, 60, 100, 50, 'sv-v2') + tm(640, 90, 'Gène', 'sv-t') +
    t(10, 186, 'Allèles : versions d\'un même gène. Fécondation : 23 chromosomes du père + 23 de la mère → enfant unique.', 'sv-s'), 'De l\'organisme au gène')];

S['s-immunite'] = ['La défense de l\'organisme : barrières (peau, muqueuses), réaction rapide (phagocytose, inflammation), puis réaction lente et spécifique (lymphocytes, anticorps, mémoire — principe du vaccin).',
  svg(700, 180,
    bx(10, 40, 150, 70, 'Barrières', 'peau, muqueuses', 'sv-acc') + arr(162, 75, 188, 75) +
    bx(190, 40, 160, 70, 'Réaction rapide', 'phagocytes, inflammation', 'sv-acc') + arr(352, 75, 378, 75) +
    bx(380, 40, 160, 70, 'Réaction lente', 'lymphocytes, anticorps', 'sv-v1') + arr(542, 75, 568, 75) +
    bx(570, 40, 120, 70, 'Mémoire', 'vaccin', 'sv-v2') +
    t(10, 150, 'Antibiotiques : efficaces contre les bactéries, pas contre les virus. Hygiène et asepsie limitent la contamination.', 'sv-s'), 'Les étapes de la défense immunitaire')];

S['s-rechauffement'] = ['L\'effet de serre : le Soleil chauffe la Terre, qui renvoie de la chaleur (infrarouges) ; les gaz à effet de serre (CO₂, méthane, vapeur d\'eau) en retiennent une partie. Leur hausse due aux activités humaines réchauffe le climat.',
  svg(680, 240,
    circ(70, 60, 34, 'sv-box sv-v2') + tm(70, 64, 'Soleil', 'sv-l') +
    '<path class="sv-box" d="M 0 230 Q 340 150 680 230 Z"/>' + tm(340, 222, 'Terre', 'sv-t') +
    '<path class="sv-a" stroke-dasharray="6 5" d="M 0 120 Q 340 40 680 120"/>' + t(420, 60, 'atmosphère + GES', 'sv-l') +
    arr(100, 90, 300, 186) + t(40, 160, 'rayonnement solaire', 'sv-s') +
    arr(380, 184, 470, 94) + arr(470, 94, 430, 180) + t(480, 176, 'infrarouges en partie retenus', 'sv-s') +
    arr(645, 186, 668, 52) + t(590, 40, 'vers l\'espace', 'sv-s'), 'Schéma de l\'effet de serre')];

S['s-ecosysteme'] = ['Un réseau trophique : la flèche signifie « est mangé par ». Les végétaux (producteurs) sont à la base ; les décomposeurs recyclent la matière.',
  svg(680, 190,
    bx(20, 70, 120, 44, 'Herbe', 'producteur', 'sv-acc') + arr(142, 92, 198, 92) + bx(200, 70, 120, 44, 'Criquet', 'consommateur 1', '') + arr(322, 92, 378, 92) +
    bx(380, 70, 120, 44, 'Lézard', 'consommateur 2', '') + arr(502, 92, 548, 92) + bx(550, 70, 120, 44, 'Buse', 'consommateur 3', 'sv-hi') +
    t(20, 40, 'Lire la flèche : « est mangé par »', 'sv-l') + bx(180, 140, 330, 40, 'Décomposeurs (champignons, bactéries)', '', 'sv-v2'), 'Chaîne alimentaire')];

S['s-meteo-climat'] = ['Météo ou climat ? La météo, c\'est le temps qu\'il fait à un endroit sur quelques jours ; le climat, ce sont les moyennes sur au moins 30 ans.',
  svg(680, 160,
    bx(20, 30, 300, 100, 'Météorologie', 'temps à court terme (jours)', 'sv-acc') + t(36, 116, 'ex. : orage demain à Lyon', 'sv-s') +
    bx(360, 30, 300, 100, 'Climat', 'moyennes sur 30 ans ou plus', 'sv-v2') + t(376, 116, 'ex. : climat océanique en Bretagne', 'sv-s'), 'Météo et climat')];

/* ───── Technologie ───── */
S['t-chaines'] = ['Chaîne d\'information (acquérir, traiter, communiquer) et chaîne d\'énergie (alimenter, distribuer, convertir, transmettre) d\'un objet technique, par exemple un portail automatique.',
  svg(700, 230,
    t(10, 22, 'Chaîne d\'information', 'sv-t') +
    bx(10, 32, 200, 56, 'Acquérir', 'capteur (télécommande)', 'sv-acc') + arr(212, 60, 238, 60) + bx(240, 32, 200, 56, 'Traiter', 'carte programmable', 'sv-acc') + arr(442, 60, 468, 60) + bx(470, 32, 220, 56, 'Communiquer', 'ordre, voyant', 'sv-acc') +
    arr(580, 90, 580, 130) +
    t(10, 124, 'Chaîne d\'énergie', 'sv-t') +
    bx(10, 136, 160, 56, 'Alimenter', 'batterie, secteur', 'sv-v2') + arr(172, 164, 186, 164) + bx(188, 136, 160, 56, 'Distribuer', 'relais, variateur', 'sv-v2') + arr(350, 164, 364, 164) +
    bx(366, 136, 150, 56, 'Convertir', 'moteur', 'sv-v2') + arr(518, 164, 532, 164) + bx(534, 136, 156, 56, 'Transmettre', 'engrenages', 'sv-v2') +
    t(10, 220, 'Les deux chaînes travaillent ensemble pour réaliser l\'action (ouvrir le portail).', 'sv-s'), 'Chaînes d\'information et d\'énergie')];

/* ───── Oral ───── */
S['o-structure'] = ['L\'exposé de 5 minutes : une introduction (présentation, projet, problématique), un développement en deux ou trois parties, une conclusion (bilan personnel et ouverture), puis 10 minutes d\'entretien.',
  svg(700, 150,
    [['Introduction', '30 s', 'sv-acc'], ['Partie 1', '1 min 30', ''], ['Partie 2', '1 min 30', ''], ['Bilan, ouverture', '1 min', 'sv-acc'], ['Entretien', '10 min', 'sv-hi']].map(function (e, i) { return bx(10 + i * 138, 30, 126, 70, e[0], e[1], e[2]) + (i < 4 ? arr(136 + i * 138, 65, 148 + i * 138, 65) : ''); }).join('') +
    t(10, 134, 'Regarder le jury, ne pas lire ses notes, montrer ce qu\'on a appris et ce qu\'on en retient personnellement.', 'sv-s'), 'Déroulé de l\'oral du brevet')];

window.SCHEMAS = S;
})();
