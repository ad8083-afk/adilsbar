// Erzeugt aus einem Rezept eine Illustration (SVG): Glas, Farbe, Eis und Garnitur
// werden aus glas, zutaten, technik, schritte und garnitur abgeleitet.
// Nutzung:  const { svg } = require("./illustration.js");  svg(rezept) -> String
// Alle Illustrationen neu zeichnen: node werkzeuge/illustration.js
//   (für jedes Rezept ohne Foto bzw. mit bild bilder/<id>.svg; trägt sie in rezepte.js und BILDER in sw.js ein, zählt VERSION hoch)
"use strict";

const W = 800, H = 880, BASIS_Y = 790; // Glasfuß steht auf BASIS_Y

// ---------- Zufall (fest pro Rezept) ----------
function zufall(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}

// ---------- Farben ----------
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const zuHex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mische = (a, b, t) => zuHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
const hell = (c, t) => mische(c, "#ffffff", t);
const dunkel = (c, t) => mische(c, "#000000", t);

// [Suchmuster, Farbe, Deckkraft 0..1] – erste Übereinstimmung zählt
const FARBEN = [
  [/tomate/, "#b8261b", 1, 2], [/blue cura/, "#1597d8", 1, 6], [/grenadine/, "#c4122f", 1, 4], [/sloe gin|schlehe/, "#a8173c", 1, 3],
  [/basilikum/, "#6fa83a", .8, 3], [/minze/, "#8fbf5a", .4, 1], [/gurke/, "#a6cf7a", .5, 1],
  [/menthe.*grün|grüne crème de menthe/, "#1f9e4a", 1, 4], [/grüner chartreuse/, "#7fae2a", .9], [/gelber chartreuse/, "#e2c13a", .8],
  [/campari/, "#d4142a", 1, 3], [/aperol/, "#f2581b", 1, 3], [/violette/, "#8a6bc4", .8, 2],
  [/cassis|brombeer|johannisbeer/, "#5a0f2e", 1, 3], [/melone|midori/, "#7fd13a", 1, 3], [/himbeer|cranberry|erdbeer|hibiskus|früchtetee/, "#c8203d", .9],
  [/rotwein|traubensaft.*rot|roter traubensaft|portwein/, "#6e1426", 1], [/kirschlikör|cherry/, "#7d1022", 1],
  [/kaffee|cacao.*braun|crème de cacao \(braun\)/, "#2b160c", 1, 2], [/cola/, "#3a1a0c", 1, 2],
  [/irish cream/, "#c9a57a", .9], [/sahne|milch|kokoscreme|kokoslikör|ei\b|eigelb|frisches ei|butter/, "#f1e6cf", .95],
  [/eiweiß/, "#f4efe4", .4], [/weiße crème|weißes pfirsich/, "#f3ead8", .3],
  [/orangensaft|orange\b|maracuja|pfirsich|aprikos/, "#f5a019", .9], [/ananas/, "#f2cf4a", .8],
  [/grapefruit/, "#f08a6e", .8], [/apfelsaft|apfel/, "#d8a43a", .8], [/limettensaft|limette/, "#cfe08a", .45, 2], [/zitronensaft|zitrone,/, "#efe39a", .4, 1.5],
  [/bananen|galliano|holunder|mandel|orgeat|honig|kamille|agave|vanille|zucker/, "#e6c472", .35],
  [/wermut.*rot|roter wermut|amer picon|fernet|amaro|bénédictine|drambuie|amaretto/, "#8a2c12", .85],
  [/whisk|bourbon|rye|scotch|cognac|brandy|calvados|gereift|dunkler rum|goldener|spiced|demerara|jamaika-rum$|reposado|tawny|blackstrap/, "#b8661c", .75],
  [/eistee|tee/, "#9a4a14", .8], [/ginger ale|ginger beer/, "#e9c98a", .3],
  [/lillet|weißwein|wermut blanc|trockener wermut|suze|enzian|sherry/, "#efe0a0", .35],
  [/prosecco|sekt|champagner/, "#f3e2a0", .3],
  [/.*/, "#eef3f2", .08], // klar: Gin, Wodka, weißer Rum, Soda, Wasser …
];
function farbeVon(n) { n = n.toLowerCase(); for (const [re, c, a, p] of FARBEN) if (re.test(n)) return { c, a, p: p || 1 }; }
function mlVon(z) { if (z.e === "ml") return z.m; if (/basilikum|minze|gurke/i.test(z.n)) return 15; if (z.ml != null) return z.ml; return 0; }

function getraenkFarbe(r, ohneSahne) {
  let sum = [0, 0, 0], gew = 0, ml = 0, deck = 0;
  for (const z of r.zutaten) {
    const m = mlVon(z); if (!m || /salz|rand|eiswürfel/i.test(z.n) || (ohneSahne && /sahne/i.test(z.n))) continue;
    const f = farbeVon(z.n), w = m * (0.05 + f.a * f.a) * f.p;
    hex(f.c).forEach((v, i) => (sum[i] += v * w)); gew += w; ml += m; deck += m * Math.min(1, f.a * f.p);
  }
  if (!gew) return { c: "#e9d9b8", a: .5 };
  const c = zuHex(sum.map((v) => v / gew)), a = Math.min(1, deck / ml * 1.6);
  return { c, a: Math.max(.22, a) };
}

// ---------- Glasformen ----------
// Jede Form liefert: aussen (Pfad Glas), innen (Pfad Flüssigkeitsraum), rand {cx,y,rx}, fuell (0..1 Höhe), oben/unten (y-Grenzen innen), opak
function glasArt(glas) {
  const g = glas.toLowerCase();
  if (/tiki/.test(g) && !/tumbler oder tiki/.test(g)) return "tiki";
  if (/kupfer/.test(g)) return "kupfer";
  if (/hurricane/.test(g)) return "hurricane";
  if (/flöte/.test(g)) return "floete";
  if (/martini|schmales cocktail/.test(g)) return "martini";
  if (/margarita/.test(g)) return "schale";
  if (/schale|coupette/.test(g)) return "schale";
  if (/irish/.test(g)) return "irish";
  if (/henkel|glühwein|punsch/.test(g)) return "becher";
  if (/wein|ballon/.test(g)) return "wein";
  if (/highball|hohes|collins/.test(g)) return "highball";
  if (/julep/.test(g)) return "tumbler";
  return "tumbler";
}

function form(art) {
  const cx = W / 2, B = BASIS_Y;
  switch (art) {
    case "schale": { // Coupette
      const y0 = B - 400, rx = 190;
      return { art, cx, rand: { y: y0, rx, ry: 26 }, fuell: .78,
        aussen: `M${cx - rx} ${y0} C${cx - rx} ${y0 + 120} ${cx - 70} ${y0 + 175} ${cx - 14} ${y0 + 182} L${cx - 9} ${B - 22} C${cx - 40} ${B - 16} ${cx - 120} ${B - 10} ${cx - 120} ${B} L${cx + 120} ${B} C${cx + 120} ${B - 10} ${cx + 40} ${B - 16} ${cx + 9} ${B - 22} L${cx + 14} ${y0 + 182} C${cx + 70} ${y0 + 175} ${cx + rx} ${y0 + 120} ${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 8} ${y0} C${cx - rx + 8} ${y0 + 112} ${cx - 66} ${y0 + 164} ${cx} ${y0 + 166} C${cx + 66} ${y0 + 164} ${cx + rx - 8} ${y0 + 112} ${cx + rx - 8} ${y0} Z`,
        oben: y0, unten: y0 + 166, stiel: true };
    }
    case "martini": {
      const y0 = B - 430, rx = 200;
      return { art, cx, rand: { y: y0, rx, ry: 22 }, fuell: .8,
        aussen: `M${cx - rx} ${y0} L${cx - 12} ${y0 + 200} L${cx - 9} ${B - 22} C${cx - 40} ${B - 16} ${cx - 120} ${B - 10} ${cx - 120} ${B} L${cx + 120} ${B} C${cx + 120} ${B - 10} ${cx + 40} ${B - 16} ${cx + 9} ${B - 22} L${cx + 12} ${y0 + 200} L${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 12} ${y0} L${cx} ${y0 + 186} L${cx + rx - 12} ${y0} Z`, oben: y0, unten: y0 + 186, stiel: true };
    }
    case "floete": {
      const y0 = B - 560, rx = 62;
      return { art, cx, rand: { y: y0, rx, ry: 12 }, fuell: .86,
        aussen: `M${cx - rx} ${y0} C${cx - rx - 4} ${y0 + 200} ${cx - 54} ${y0 + 300} ${cx - 12} ${y0 + 350} L${cx - 7} ${B - 18} C${cx - 30} ${B - 14} ${cx - 90} ${B - 8} ${cx - 90} ${B} L${cx + 90} ${B} C${cx + 90} ${B - 8} ${cx + 30} ${B - 14} ${cx + 7} ${B - 18} L${cx + 12} ${y0 + 350} C${cx + 54} ${y0 + 300} ${cx + rx + 4} ${y0 + 200} ${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 7} ${y0} C${cx - rx + 3} ${y0 + 196} ${cx - 48} ${y0 + 290} ${cx} ${y0 + 334} C${cx + 48} ${y0 + 290} ${cx + rx - 3} ${y0 + 196} ${cx + rx - 7} ${y0} Z`,
        oben: y0, unten: y0 + 334, stiel: true };
    }
    case "wein": {
      const y0 = B - 520, rx = 118;
      return { art, cx, rand: { y: y0, rx, ry: 18 }, fuell: .55,
        aussen: `M${cx - rx} ${y0} C${cx - rx - 40} ${y0 + 150} ${cx - 150} ${y0 + 300} ${cx - 12} ${y0 + 330} L${cx - 8} ${B - 20} C${cx - 40} ${B - 15} ${cx - 120} ${B - 9} ${cx - 120} ${B} L${cx + 120} ${B} C${cx + 120} ${B - 9} ${cx + 40} ${B - 15} ${cx + 8} ${B - 20} L${cx + 12} ${y0 + 330} C${cx + 150} ${y0 + 300} ${cx + rx + 40} ${y0 + 150} ${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 8} ${y0} C${cx - rx - 30} ${y0 + 150} ${cx - 138} ${y0 + 292} ${cx} ${y0 + 316} C${cx + 138} ${y0 + 292} ${cx + rx + 30} ${y0 + 150} ${cx + rx - 8} ${y0} Z`,
        oben: y0, unten: y0 + 316, stiel: true };
    }
    case "hurricane": {
      const y0 = B - 600, rx = 108;
      return { art, cx, rand: { y: y0, rx, ry: 16 }, fuell: .88,
        aussen: `M${cx - rx} ${y0} C${cx - rx - 30} ${y0 + 130} ${cx - 60} ${y0 + 200} ${cx - 72} ${y0 + 270} C${cx - 140} ${y0 + 370} ${cx - 110} ${y0 + 470} ${cx - 40} ${y0 + 500} L${cx - 18} ${B - 30} C${cx - 60} ${B - 20} ${cx - 110} ${B - 10} ${cx - 110} ${B} L${cx + 110} ${B} C${cx + 110} ${B - 10} ${cx + 60} ${B - 20} ${cx + 18} ${B - 30} L${cx + 40} ${y0 + 500} C${cx + 110} ${y0 + 470} ${cx + 140} ${y0 + 370} ${cx + 72} ${y0 + 270} C${cx + 60} ${y0 + 200} ${cx + rx + 30} ${y0 + 130} ${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 8} ${y0} C${cx - rx - 22} ${y0 + 130} ${cx - 52} ${y0 + 200} ${cx - 64} ${y0 + 270} C${cx - 128} ${y0 + 368} ${cx - 100} ${y0 + 462} ${cx} ${y0 + 482} C${cx + 100} ${y0 + 462} ${cx + 128} ${y0 + 368} ${cx + 64} ${y0 + 270} C${cx + 52} ${y0 + 200} ${cx + rx + 22} ${y0 + 130} ${cx + rx - 8} ${y0} Z`,
        oben: y0, unten: y0 + 482, stiel: true };
    }
    case "highball": {
      const y0 = B - 560, rx = 112;
      return { art, cx, rand: { y: y0, rx, ry: 18 }, fuell: .86,
        aussen: `M${cx - rx} ${y0} L${cx - rx + 8} ${B - 6} Q${cx - rx + 10} ${B} ${cx - rx + 20} ${B} L${cx + rx - 20} ${B} Q${cx + rx - 10} ${B} ${cx + rx - 8} ${B - 6} L${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 9} ${y0} L${cx - rx + 16} ${B - 42} L${cx + rx - 16} ${B - 42} L${cx + rx - 9} ${y0} Z`, oben: y0, unten: B - 42, boden: true };
    }
    case "tumbler": {
      const y0 = B - 330, rx = 160;
      return { art, cx, rand: { y: y0, rx, ry: 24 }, fuell: .74,
        aussen: `M${cx - rx} ${y0} L${cx - rx + 10} ${B - 8} Q${cx - rx + 12} ${B} ${cx - rx + 26} ${B} L${cx + rx - 26} ${B} Q${cx + rx - 12} ${B} ${cx + rx - 10} ${B - 8} L${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 10} ${y0} L${cx - rx + 19} ${B - 52} L${cx + rx - 19} ${B - 52} L${cx + rx - 10} ${y0} Z`, oben: y0, unten: B - 52, boden: true };
    }
    case "irish": {
      const y0 = B - 470, rx = 92;
      return { art, cx, rand: { y: y0, rx, ry: 15 }, fuell: .88, henkel: true,
        aussen: `M${cx - rx} ${y0} C${cx - rx} ${y0 + 160} ${cx - 86} ${y0 + 280} ${cx - 30} ${y0 + 300} L${cx - 12} ${B - 22} C${cx - 50} ${B - 15} ${cx - 100} ${B - 8} ${cx - 100} ${B} L${cx + 100} ${B} C${cx + 100} ${B - 8} ${cx + 50} ${B - 15} ${cx + 12} ${B - 22} L${cx + 30} ${y0 + 300} C${cx + 86} ${y0 + 280} ${cx + rx} ${y0 + 160} ${cx + rx} ${y0} Z`,
        innen: `M${cx - rx + 8} ${y0} C${cx - rx + 8} ${y0 + 156} ${cx - 78} ${y0 + 268} ${cx} ${y0 + 284} C${cx + 78} ${y0 + 268} ${cx + rx - 8} ${y0 + 156} ${cx + rx - 8} ${y0} Z`,
        oben: y0, unten: y0 + 284, stiel: true, henkelY: [y0 + 40, y0 + 210] };
    }
    case "becher": {
      const y0 = B - 380, rx = 130;
      return { art, cx: cx - 20, rand: { y: y0, rx, ry: 20 }, fuell: .84, henkel: true,
        aussen: `M${cx - 20 - rx} ${y0} L${cx - 20 - rx + 6} ${B - 10} Q${cx - 20 - rx + 8} ${B} ${cx - 20 - rx + 24} ${B} L${cx - 20 + rx - 24} ${B} Q${cx - 20 + rx - 8} ${B} ${cx - 20 + rx - 6} ${B - 10} L${cx - 20 + rx} ${y0} Z`,
        innen: `M${cx - 20 - rx + 9} ${y0} L${cx - 20 - rx + 15} ${B - 36} L${cx - 20 + rx - 15} ${B - 36} L${cx - 20 + rx - 9} ${y0} Z`, oben: y0, unten: B - 36, boden: true, henkelY: [y0 + 60, y0 + 280] };
    }
    case "kupfer": {
      const y0 = B - 360, rx = 140;
      return { art, cx: cx - 20, rand: { y: y0, rx, ry: 22 }, fuell: .9, henkel: true, opak: "kupfer",
        aussen: `M${cx - 20 - rx} ${y0} C${cx - 20 - rx - 10} ${y0 + 150} ${cx - 20 - rx + 6} ${B - 30} ${cx - 20 - rx + 30} ${B} L${cx - 20 + rx - 30} ${B} C${cx - 20 + rx - 6} ${B - 30} ${cx - 20 + rx + 10} ${y0 + 150} ${cx - 20 + rx} ${y0} Z`,
        innen: "", oben: y0, unten: B, henkelY: [y0 + 50, y0 + 250] };
    }
    case "tiki": {
      const y0 = B - 470, rx = 120;
      return { art, cx, rand: { y: y0, rx, ry: 20 }, fuell: .9, opak: "tiki",
        aussen: `M${cx - rx} ${y0} C${cx - rx - 20} ${y0 + 120} ${cx - rx + 10} ${y0 + 260} ${cx - rx + 4} ${y0 + 340} C${cx - rx} ${y0 + 420} ${cx - rx + 20} ${B} ${cx - rx + 40} ${B} L${cx + rx - 40} ${B} C${cx + rx - 20} ${B} ${cx + rx} ${y0 + 420} ${cx + rx - 4} ${y0 + 340} C${cx + rx - 10} ${y0 + 260} ${cx + rx + 20} ${y0 + 120} ${cx + rx} ${y0} Z`,
        innen: "", oben: y0, unten: B };
    }
  }
}

// ---------- Rezept lesen ----------
const hat = (r, re) => r.zutaten.some((z) => re.test(z.n.toLowerCase()));
const schrittText = (r) => r.schritte.map((s) => s.t).join(" ").toLowerCase();

function merkmale(r) {
  const st = schrittText(r), ga = (r.garnitur || "").toLowerCase(), gl = r.glas.toLowerCase();
  const heiss = hat(r, /heiß|heißer kaffee|heiße milch|heißes wasser/) || /erhitzen|erwärmen|heiß servieren/.test(st);
  const crushed = /crushed|zerstoßen|gestoßen/.test(st);
  const saetze = r.schritte.map((x) => x.t.toLowerCase());
  const eisImGlas = saetze.some((t) => /eis/.test(t) && !/shaker|rührglas|mixer|mixing|kühl|eiswasser|gefrier/.test(t) && /glas|tumbler|becher|auf (frisches |viel )?(crushed )?eis|über eis|auf eiswürfel/.test(t))
    || saetze.some((t) => /(abseihen|gießen|abgießen).*(auf|über) (frisches |neues )?(crushed )?eis/.test(t));
  const eis = !heiss && (crushed || eisImGlas || (/highball|collins|hohes|kupfer|hurricane|tiki/.test(gl) && !/ohne eis/.test(st)));
  const perlend = hat(r, /soda|tonic|ginger|prosecco|sekt|champagner|cola|limonade/);
  const schaum = hat(r, /eiweiß|aufgeschäumt/) || (r.technik === "Shaken" && hat(r, /ananas|ei\b|eigelb/));
  const sahneHaube = hat(r, /sahne/) && /(obenauf|darauf|haube|vorsichtig.*(sahne|darauf))/.test(st) || /irish coffee/.test(r.name.toLowerCase());
  const grenadineUnten = hat(r, /grenadine|cassis/) && r.technik === "Bauen" && /sinken|langsam|zuletzt|darüber/.test(st);
  return { heiss, crushed, eis, perlend, schaum, sahneHaube, grenadineUnten, ga, rand: /salz.*rand|salzrand/.test(ga + st) ? "salz" : /zucker.*rand|zuckerrand|zimt-zucker/.test(ga + st) ? "zucker" : null };
}

function garnituren(ga) {
  const out = [];
  if (/keine/.test(ga) && ga.length < 8) return out;
  const zitrus = [["grapefruit", "#f2766a", "#ffb7a0"], ["limette", "#5f9e2a", "#d2ec8e"], ["zitrone", "#f2cf1d", "#fff1a1"], ["orange", "#f08a10", "#ffc25a"]];
  for (const [w, schale, fleisch] of zitrus) {
    const re = new RegExp(w);
    if (!re.test(ga)) continue;
    const teil = ga.slice(ga.search(re));
    const art = /^[a-zäöü]*(zeste|spirale|schale)/.test(teil.replace(/^(\w+)(n|en)?[- ]?/, "$1")) || new RegExp(w + "[a-z]*(zeste|spirale|schale)").test(ga) || new RegExp(w + "n?- oder \\w+zeste").test(ga)
      ? "zeste" : new RegExp(w + "[a-z]*(spalte|achtel|viertel)").test(ga) ? "spalte" : "scheibe";
    out.push({ t: "zitrus", art, schale, fleisch });
    break;
  }
  if (/kirsch/.test(ga)) out.push({ t: "kirsche", n: /drei/.test(ga) ? 3 : 1 });
  if (/zwiebel|olive/.test(ga)) out.push({ t: "spiess", c: /olive/.test(ga) ? "#7a8a2a" : "#f4f1e4" });
  if (/minz/.test(ga)) out.push({ t: "kraut", c: "#3f8f3a" });
  if (/basilikum/.test(ga)) out.push({ t: "kraut", c: "#2f7d32", gross: true });
  if (/ananas/.test(ga)) out.push({ t: "ananas" });
  if (/erdbeer/.test(ga)) out.push({ t: "erdbeere" });
  if (/himbeer|brombeer/.test(ga)) out.push({ t: "beeren", c: /brombeer/.test(ga) ? "#2a0f2a" : "#c41e46" });
  if (/gurke/.test(ga) && !out.some((g) => g.t === "zitrus")) out.push({ t: "gurke" });
  if (/zimtstange/.test(ga)) out.push({ t: "zimt" });
  if (/sellerie/.test(ga)) out.push({ t: "sellerie" });
  if (/chili|jalapeño/.test(ga)) out.push({ t: "chili" });
  if (/apfel/.test(ga)) out.push({ t: "apfel" });
  if (/pfirsich/.test(ga)) out.push({ t: "pfirsich" });
  if (/trauben/.test(ga)) out.push({ t: "beeren", c: "#d6e08a" });
  if (/maracuja/.test(ga)) out.push({ t: "maracuja" });
  if (/muskat|schokolade|kakao|angostura auf/.test(ga)) out.push({ t: "staub", c: /angostura/.test(ga) ? "#8a1a10" : /schokolade/.test(ga) ? "#3a1d10" : "#8a5a2c" });
  return out.slice(0, 3);
}

// ---------- Zeichnen ----------
function hintergrund(id, akzent) {
  return `<defs>
<radialGradient id="${id}bg" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="${mische("#3b2a1d", akzent, .12)}"/><stop offset=".55" stop-color="#1c1410"/><stop offset="1" stop-color="#0d0a08"/></radialGradient>
<linearGradient id="${id}theke" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2618"/><stop offset=".12" stop-color="#2a1b12"/><stop offset="1" stop-color="#120c08"/></linearGradient>
<radialGradient id="${id}schatten" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="${id}spot" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".16"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>
<filter id="${id}weich" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="${id}bokeh" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#${id}bg)"/>
<rect width="${W}" height="${H}" fill="url(#${id}spot)"/>`;
}

function bokeh(rnd, akzent) {
  let s = "";
  for (let i = 0; i < 7; i++) {
    const x = rnd() * W, y = 60 + rnd() * 420, r = 18 + rnd() * 40, c = i % 3 === 0 ? akzent : "#ffb04a";
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${c}" opacity="${(.05 + rnd() * .08).toFixed(2)}" filter="url(#ID-bokeh)"/>`;
  }
  return s;
}

function theke(id) {
  return `<rect x="0" y="${BASIS_Y}" width="${W}" height="${H - BASIS_Y}" fill="url(#${id}theke)"/>
<rect x="0" y="${BASIS_Y}" width="${W}" height="2" fill="#6b4a2e" opacity=".55"/>`;
}

function eiswuerfel(f, rnd, fuellY, crushed, id) {
  let s = "";
  const innen = f.rand.rx - 24;
  if (crushed) {
    for (let i = 0; i < 70; i++) {
      const x = f.cx + (rnd() * 2 - 1) * innen * .95, y = fuellY - 10 + rnd() * (f.unten - fuellY);
      const r = 8 + rnd() * 14, rot = rnd() * 90;
      s += `<rect x="${(x - r).toFixed(1)}" y="${(y - r * .8).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${(r * 1.6).toFixed(1)}" rx="${(r * .4).toFixed(1)}" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#ffffff" fill-opacity="${(.08 + rnd() * .12).toFixed(2)}" stroke="#fff" stroke-opacity=".28" stroke-width="1.5"/>`;
    }
    // Haufen über dem Rand
    for (let i = 0; i < 16; i++) {
      const x = f.cx + (rnd() * 2 - 1) * (f.rand.rx - 20), y = f.rand.y - 6 - rnd() * 22, r = 9 + rnd() * 12;
      s += `<rect x="${(x - r).toFixed(1)}" y="${(y - r * .8).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${(r * 1.6).toFixed(1)}" rx="${(r * .45).toFixed(1)}" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#f4fbff" fill-opacity=".55" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>`;
    }
    return s;
  }
  const g = Math.min(108, innen * .9), reihen = Math.max(1, Math.floor((f.unten - fuellY + g * .4) / (g * .85)));
  for (let rr = 0; rr < reihen; rr++) {
    const n = Math.max(1, Math.round((innen * 2) / (g * 1.12)));
    for (let k = 0; k < n; k++) {
      const x = f.cx - innen + g / 2 + k * ((innen * 2 - g) / Math.max(1, n - 1 || 1)) + (rnd() - .5) * 14 + (n === 1 ? innen - g / 2 : 0);
      const y = fuellY + g * .42 + rr * g * .85 + (rnd() - .5) * 12;
      if (y + g * .5 > f.unten + 10) continue;
      const rot = (rnd() - .5) * 36, gg = g * (.86 + rnd() * .2);
      s += `<g transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})">
<rect x="${(x - gg / 2).toFixed(1)}" y="${(y - gg / 2).toFixed(1)}" width="${gg.toFixed(1)}" height="${gg.toFixed(1)}" rx="${(gg * .18).toFixed(1)}" fill="#ffffff" fill-opacity=".13" stroke="#ffffff" stroke-opacity=".38" stroke-width="2"/>
<path d="M${(x - gg / 2 + 8).toFixed(1)} ${(y - gg / 2 + 14).toFixed(1)} q${(gg * .1).toFixed(1)} ${(-gg * .1).toFixed(1)} ${(gg * .45).toFixed(1)} -4" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="${(x - gg / 4).toFixed(1)}" y="${(y - gg / 5).toFixed(1)}" width="${(gg / 2).toFixed(1)}" height="${(gg / 2.4).toFixed(1)}" rx="6" fill="#fff" fill-opacity=".07"/></g>`;
    }
  }
  return s;
}

function blasen(f, rnd, fuellY) {
  let s = "";
  for (let i = 0; i < 34; i++) {
    const x = f.cx + (rnd() * 2 - 1) * (f.rand.rx - 34) * .8, y = fuellY + 14 + rnd() * (f.unten - fuellY - 20), r = 1.5 + rnd() * 3.2;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#fff" stroke-opacity="${(.35 + rnd() * .4).toFixed(2)}" stroke-width="1.2"/>`;
  }
  return s;
}

function zitrusScheibe(x, y, r, g, rot) {
  let seg = "";
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2, b = ((i + 1) / 10) * Math.PI * 2, ri = r * .8;
    seg += `<path d="M${x} ${y} L${(x + Math.cos(a + .05) * ri).toFixed(1)} ${(y + Math.sin(a + .05) * ri).toFixed(1)} A${ri} ${ri} 0 0 1 ${(x + Math.cos(b - .05) * ri).toFixed(1)} ${(y + Math.sin(b - .05) * ri).toFixed(1)} Z" fill="${g.fleisch}" opacity=".92"/>`;
  }
  return `<g transform="rotate(${rot} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${r}" fill="${g.schale}"/><circle cx="${x}" cy="${y}" r="${r * .9}" fill="#fff8e6"/>${seg}<circle cx="${x}" cy="${y}" r="${r * .1}" fill="#fff8e6"/>
<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${dunkel(g.schale, .25)}" stroke-width="2"/><path d="M${x - r * .7} ${y - r * .45} A${r * .85} ${r * .85} 0 0 1 ${x + r * .1} ${y - r * .84}" stroke="#fff" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
}

function garniturSvg(gs, f, m, rnd) {
  let hinten = "", vorn = "";
  const rx = f.rand.rx, ry = f.rand.y, cx = f.cx;
  let slot = 0;
  for (const g of gs) {
    const seite = slot++ % 2 === 0 ? 1 : -1;
    const ex = cx + seite * rx * .82, ey = ry;
    switch (g.t) {
      case "zitrus":
        if (g.art === "scheibe") {
          const r = Math.min(70, Math.max(46, rx * .42));
          // Scheibe auf den Rand gesteckt: halb hinter, halb vor dem Glas
          vorn += `<g>${zitrusScheibe(ex, ey - r * .35, r, g, seite * 12)}<rect x="${ex - 4}" y="${ey - 4}" width="8" height="${r * .7}" fill="${g.schale}" opacity="0"/></g>`;
        } else if (g.art === "spalte") {
          const r = Math.min(64, rx * .5);
          vorn += `<g transform="rotate(${seite * -24} ${ex} ${ey})"><path d="M${ex - r} ${ey - 4} A${r} ${r * .8} 0 0 0 ${ex + r} ${ey - 4} Z" fill="${g.schale}"/><path d="M${ex - r + 7} ${ey - 4} A${r - 7} ${r * .8 - 8} 0 0 0 ${ex + r - 7} ${ey - 4} Z" fill="#fff6dc"/><path d="M${ex - r + 12} ${ey - 4} A${r - 12} ${r * .8 - 13} 0 0 0 ${ex + r - 12} ${ey - 4} Z" fill="${g.fleisch}"/>
${[.25, .5, .75].map((t) => `<line x1="${ex}" y1="${ey - 4}" x2="${(ex - r + 12 + t * (2 * r - 24)).toFixed(1)}" y2="${(ey - 4 + Math.sin(Math.PI * t) * (r * .8 - 13)).toFixed(1)}" stroke="#fff6dc" stroke-width="2"/>`).join("")}</g>`;
        } else {
          // Zeste: geschnittenes Schalenstück, schräg über den Rand gelegt
          const x0 = cx + seite * rx * .55, y0 = ry - 6, L = Math.min(150, rx * 1.1), B2 = 22;
          vorn += `<g transform="translate(${x0} ${y0}) rotate(${seite * -28})">
<path d="M${-L / 2} 0 C${-L / 4} ${-B2} ${L / 4} ${-B2} ${L / 2} 0 C${L / 4} ${B2 * .8} ${-L / 4} ${B2 * .8} ${-L / 2} 0 Z" fill="${dunkel(g.schale, .18)}"/>
<path d="M${-L / 2 + 4} -2 C${-L / 4} ${-B2 + 4} ${L / 4} ${-B2 + 4} ${L / 2 - 4} -2 C${L / 4} ${B2 * .5} ${-L / 4} ${B2 * .5} ${-L / 2 + 4} -2 Z" fill="${g.schale}"/>
<path d="M${-L / 2 + 6} 1 C${-L / 4} ${B2 * .55} ${L / 4} ${B2 * .55} ${L / 2 - 6} 1" stroke="#fff3cf" stroke-width="3" fill="none" opacity=".85"/>
<path d="M${-L / 3} ${-B2 * .45} C${-L / 8} ${-B2 * .7} ${L / 8} ${-B2 * .7} ${L / 3} ${-B2 * .45}" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>
${Array.from({ length: 12 }, (_, k) => `<circle cx="${(-L / 2.6 + k * L / 15).toFixed(1)}" cy="${(-B2 * .15 + Math.sin(k * 1.7) * 4).toFixed(1)}" r="1.4" fill="${dunkel(g.schale, .25)}" opacity=".6"/>`).join("")}</g>`;
        }
        break;
      case "kirsche": {
        for (let i = 0; i < g.n; i++) {
          const x = cx + seite * (rx * .45) + i * 34 * seite, y = ry - 30 - i * 6;
          vorn += `<path d="M${x + 4} ${y - 20} q${seite * 20} -50 ${seite * 50} -78" stroke="#4a2a10" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="${x}" cy="${y}" r="24" fill="#8e0b1c"/><circle cx="${x}" cy="${y}" r="24" fill="url(#ID-kir)"/><ellipse cx="${x - 8}" cy="${y - 9}" rx="7" ry="5" fill="#fff" opacity=".7"/>`;
        }
        if (g.n === 3) vorn = `<line x1="${cx + seite * rx * .3}" y1="${ry - 30}" x2="${cx + seite * (rx * .45 + 120)}" y2="${ry - 50}" stroke="#d9c39a" stroke-width="4"/>` + vorn;
        break;
      }
      case "kraut": {
        const x = cx - seite * rx * .35, y = ry - 4, k = (g.gross ? 1.3 : 1.1) * Math.max(1, Math.min(1.5, rx / 110));
        let b = `<path d="M${x} ${y + 20} q${seite * -6} -60 ${seite * -4} -120" stroke="#2c5a1e" stroke-width="5" fill="none"/>`;
        const blaetter = [[-4, -110, -30, 1], [-4, -110, 30, 1.05], [-3, -80, -60, .95], [-3, -80, 50, .9], [-2, -50, -80, .85], [-2, -50, 75, .8], [0, -125, 0, .8]];
        for (const [dx, dy, a, s] of blaetter) {
          const lx = x + dx * seite, ly = y + dy, L = 46 * s * k, Wb = 22 * s * k;
          b += `<g transform="translate(${lx} ${ly}) rotate(${a - 90})"><path d="M0 0 C${Wb} ${-L * .3} ${Wb * .7} ${-L * .9} 0 ${-L} C${-Wb * .7} ${-L * .9} ${-Wb} ${-L * .3} 0 0 Z" fill="${g.c}"/><path d="M0 0 C${Wb} ${-L * .3} ${Wb * .7} ${-L * .9} 0 ${-L}" fill="${hell(g.c, .15)}"/><path d="M0 -2 L0 ${-L * .9}" stroke="${hell(g.c, .35)}" stroke-width="1.5"/></g>`;
        }
        vorn += b;
        break;
      }
      case "ananas": {
        const x = ex, y = ey - 20;
        vorn += `<g transform="rotate(${seite * 18} ${x} ${y})">
${[-30, -12, 6, 22].map((a, i) => `<path d="M${x + 10} ${y - 40} q${a * .6} -50 ${a * 1.4} -${80 - i * 8}" stroke="#3f8a2e" stroke-width="${10 - i}" fill="none" stroke-linecap="round"/>`).join("")}
<path d="M${x - 50} ${y + 10} L${x + 50} ${y + 10} L${x + 30} ${y - 46} L${x - 10} ${y - 46} Z" fill="#f3c63a"/><path d="M${x - 50} ${y + 10} L${x + 50} ${y + 10} L${x + 46} ${y + 22} L${x - 46} ${y + 22} Z" fill="#b8862a"/>
<path d="M${x - 30} ${y - 6} h60 M${x - 20} ${y - 26} h44" stroke="#e0a62a" stroke-width="3"/></g>`;
        break;
      }
      case "erdbeere": {
        const x = ex, y = ey - 26;
        vorn += `<g transform="rotate(${seite * 20} ${x} ${y})"><path d="M${x - 34} ${y - 18} C${x - 40} ${y + 20} ${x - 10} ${y + 46} ${x} ${y + 52} C${x + 10} ${y + 46} ${x + 40} ${y + 20} ${x + 34} ${y - 18} Z" fill="#d0182e"/>
<path d="M${x} ${y - 18} L${x} ${y + 50}" stroke="#a5101f" stroke-width="3"/><path d="M${x - 34} ${y - 18} Q${x} ${y - 30} ${x + 34} ${y - 18} L${x + 20} ${y - 32} L${x} ${y - 22} L${x - 20} ${y - 32} Z" fill="#3c8a2e"/>
${[[-16, 4], [14, 0], [-6, 22], [10, 26], [-18, 26], [0, 38]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="2" ry="3" fill="#ffe08a"/>`).join("")}</g>`;
        break;
      }
      case "beeren": {
        for (let i = 0; i < 3; i++) {
          const x = cx + seite * (rx * .3 + i * 30), y = ry - 18 - (i % 2) * 22;
          let d = "";
          for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; d += `<circle cx="${(x + Math.cos(a) * 9).toFixed(1)}" cy="${(y + Math.sin(a) * 9).toFixed(1)}" r="8" fill="${g.c}" stroke="${dunkel(g.c, .3)}" stroke-width="1"/>`; }
          vorn += d + `<circle cx="${x}" cy="${y}" r="8" fill="${hell(g.c, .1)}"/><circle cx="${x - 5}" cy="${y - 6}" r="3" fill="#fff" opacity=".5"/>`;
        }
        break;
      }
      case "gurke":
        vorn += `<g transform="rotate(${seite * 10} ${ex} ${ey - 30})"><circle cx="${ex}" cy="${ey - 30}" r="50" fill="#2f6e2a"/><circle cx="${ex}" cy="${ey - 30}" r="44" fill="#cfe8a8"/>${[0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 3; return `<ellipse cx="${(ex + Math.cos(a) * 20).toFixed(1)}" cy="${(ey - 30 + Math.sin(a) * 20).toFixed(1)}" rx="4" ry="7" fill="#eef7d6" transform="rotate(${k * 60} ${(ex + Math.cos(a) * 20).toFixed(1)} ${(ey - 30 + Math.sin(a) * 20).toFixed(1)})"/>`; }).join("")}</g>`;
        break;
      case "zimt": {
        const x = cx + seite * rx * .3;
        hinten += `<g transform="rotate(${seite * 14} ${x} ${ry})"><rect x="${x - 11}" y="${ry - 150}" width="22" height="260" rx="8" fill="#7a3e1a"/><rect x="${x - 11}" y="${ry - 150}" width="8" height="260" rx="4" fill="#9a5a2c"/><ellipse cx="${x}" cy="${ry - 150}" rx="11" ry="5" fill="#5a2a10"/><path d="M${x - 4} ${ry - 150} a6 4 0 1 1 8 0" stroke="#b07040" fill="none" stroke-width="2"/></g>`;
        break;
      }
      case "sellerie": {
        const x = cx + seite * rx * .35;
        hinten += `<g transform="rotate(${seite * 10} ${x} ${ry})"><rect x="${x - 14}" y="${ry - 170}" width="28" height="300" rx="12" fill="#9ccc5a"/><path d="M${x - 6} ${ry - 165} V${ry + 120} M${x + 6} ${ry - 165} V${ry + 120}" stroke="#7aa83e" stroke-width="3"/>
${[[-30, -230], [0, -250], [28, -228]].map(([a, b]) => `<path d="M${x} ${ry - 170} q${a * .5} -30 ${a} ${b + 170}" stroke="#5c9a30" stroke-width="5" fill="none"/><ellipse cx="${x + a}" cy="${ry + b}" rx="18" ry="12" fill="#5c9a30"/>`).join("")}</g>`;
        break;
      }
      case "chili":
        vorn += `<g transform="rotate(${seite * -30} ${ex} ${ey - 20})"><path d="M${ex - 50} ${ey - 30} C${ex - 20} ${ey - 50} ${ex + 30} ${ey - 30} ${ex + 56} ${ey + 10} C${ex + 20} ${ey - 4} ${ex - 20} ${ey - 10} ${ex - 50} ${ey - 16} Z" fill="#c81a12"/><path d="M${ex - 50} ${ey - 30} l-14 -4 l4 16 Z" fill="#3a8a2a"/><path d="M${ex - 30} ${ey - 34} C${ex} ${ey - 42} ${ex + 20} ${ey - 30} ${ex + 34} ${ey - 16}" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"/></g>`;
        break;
      case "apfel":
      case "pfirsich": {
        const c = g.t === "apfel" ? "#b8262a" : "#f19a4a", fl = g.t === "apfel" ? "#fbf2d2" : "#ffd08a";
        vorn += `<g transform="rotate(${seite * 16} ${ex} ${ey - 20})"><path d="M${ex - 56} ${ey} A56 46 0 0 1 ${ex + 56} ${ey} Z" fill="${c}"/><path d="M${ex - 50} ${ey} A50 40 0 0 1 ${ex + 50} ${ey} Z" fill="${fl}"/>${g.t === "apfel" ? `<ellipse cx="${ex - 10}" cy="${ey - 16}" rx="4" ry="7" fill="#4a2a10"/><ellipse cx="${ex + 10}" cy="${ey - 16}" rx="4" ry="7" fill="#4a2a10"/>` : `<ellipse cx="${ex}" cy="${ey - 10}" rx="16" ry="10" fill="#a8582a"/>`}</g>`;
        break;
      }
      case "maracuja":
        vorn += `<g><circle cx="${ex}" cy="${ey - 34}" r="44" fill="#5a2a4a"/><circle cx="${ex}" cy="${ey - 34}" r="37" fill="#f3b21f"/>${Array.from({ length: 14 }, () => `<circle cx="${(ex + (rnd() - .5) * 50).toFixed(1)}" cy="${(ey - 34 + (rnd() - .5) * 50).toFixed(1)}" r="3.5" fill="#2a1a10"/>`).join("")}</g>`;
        break;
      case "spiess": {
        const x1 = cx - rx * .55, y1 = ry - 90, x2 = cx + rx * .15, y2 = ry + 90;
        let d = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d9c39a" stroke-width="5" stroke-linecap="round"/>`;
        for (let i = 0; i < 3; i++) { const t = .45 + i * .16, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; d += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${g.c}" stroke="${dunkel(g.c, .25)}" stroke-width="2"/><ellipse cx="${(x - 5).toFixed(1)}" cy="${(y - 6).toFixed(1)}" rx="5" ry="3.5" fill="#fff" opacity=".7"/>`; }
        vorn += d;
        break;
      }
      case "staub": {
        let d = "";
        for (let i = 0; i < 60; i++) d += `<circle cx="${(cx + (rnd() * 2 - 1) * rx * .6).toFixed(1)}" cy="${(ry + (rnd() * 2 - 1) * f.rand.ry * .5 + (m.fuellY - ry)).toFixed(1)}" r="${(1 + rnd() * 2).toFixed(1)}" fill="${g.c}" opacity=".8"/>`;
        vorn += `<g>${d}</g>`;
        slot--;
        break;
      }
    }
  }
  return { hinten, vorn };
}

function dampf() {
  return [-40, 10, 55].map((dx, i) => `<path d="M${W / 2 + dx} ${300 - i * 10} c-30 -40 30 -70 0 -110 s30 -70 0 -110" stroke="#fff" stroke-opacity=".12" stroke-width="${14 - i * 3}" fill="none" stroke-linecap="round" filter="url(#ID-weich)"/>`).join("");
}

function henkel(f) {
  const x = f.cx + f.rand.rx - 4, [a, b] = f.henkelY;
  const farbe = f.opak === "kupfer" ? "#b8662e" : "#ffffff";
  const op = f.opak ? 1 : .22;
  return `<path d="M${x} ${a} C${x + 90} ${a - 6} ${x + 96} ${b + 6} ${x - 6} ${b}" fill="none" stroke="${farbe}" stroke-opacity="${op}" stroke-width="${f.opak ? 26 : 22}" stroke-linecap="round"/>
<path d="M${x + 4} ${a + 8} C${x + 74} ${a + 6} ${x + 80} ${b - 6} ${x} ${b - 10}" fill="none" stroke="#fff" stroke-opacity="${f.opak ? .25 : .35}" stroke-width="4" stroke-linecap="round"/>`;
}

function svg(r) {
  const rnd = zufall(r.id), id = "i" + r.id.replace(/[^a-z0-9]/g, "").slice(0, 10);
  const f = form(glasArt(r.glas)), m = merkmale(r), fb = getraenkFarbe(r, m.sahneHaube), gs = garnituren(m.ga);
  if (fb.a < .3) { fb.c = hell(fb.c, .25); fb.a = .3; }
  const akzent = fb.c;
  const innenH = f.unten - f.oben, fuellY = f.oben + innenH * (1 - f.fuell);
  m.fuellY = fuellY;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
  s += hintergrund(id, akzent).replace("</defs>", `<radialGradient id="${id}kir" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ff4a5a" stop-opacity=".9"/><stop offset="1" stop-color="#4a0010" stop-opacity=".6"/></radialGradient>
<linearGradient id="${id}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hell(fb.c, .18)}" stop-opacity="${Math.min(1, fb.a + .1).toFixed(2)}"/><stop offset=".6" stop-color="${fb.c}" stop-opacity="${fb.a.toFixed(2)}"/><stop offset="1" stop-color="${dunkel(fb.c, .35)}" stop-opacity="${Math.min(1, fb.a + .15).toFixed(2)}"/></linearGradient>
<linearGradient id="${id}glanz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${id}seite" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".12" stop-color="#fff" stop-opacity=".04"/><stop offset=".85" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient>
<linearGradient id="${id}kupfer" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a2e10"/><stop offset=".25" stop-color="#d88a4a"/><stop offset=".4" stop-color="#f4b27a"/><stop offset=".7" stop-color="#a5521f"/><stop offset="1" stop-color="#5a240c"/></linearGradient>
<linearGradient id="${id}tiki" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a1c0c"/><stop offset=".35" stop-color="#8a4a22"/><stop offset=".5" stop-color="#a05a2c"/><stop offset="1" stop-color="#2a1408"/></linearGradient>
<clipPath id="${id}clip"><path d="${f.innen || f.aussen}"/></clipPath>
</defs>`).replace(/ID-/g, id);
  s += bokeh(rnd, akzent).replace(/ID-/g, id);
  s += theke(id);
  const hoehe = BASIS_Y - f.oben, k = Math.min(1.4, 560 / hoehe, 330 / f.rand.rx);
  s += `<g transform="translate(${W / 2} ${BASIS_Y}) scale(${k.toFixed(3)}) translate(${-W / 2} ${-BASIS_Y})">`;
  // Schatten und Spiegelung auf der Theke
  s += `<ellipse cx="${f.cx}" cy="${BASIS_Y + 6}" rx="${f.rand.rx * 1.15}" ry="22" fill="url(#${id}schatten)"/>`;
  s += `<ellipse cx="${f.cx}" cy="${BASIS_Y + 26}" rx="${f.rand.rx * .7}" ry="12" fill="${fb.c}" opacity="${(.12 * fb.a + .04).toFixed(2)}" filter="url(#${id}weich)"/>`;
  s += `<ellipse cx="${f.cx}" cy="${(f.oben + f.unten) / 2}" rx="${f.rand.rx * .8}" ry="${(f.unten - f.oben) * .5}" fill="${hell(fb.c, .5)}" opacity=".14" filter="url(#${id}bokeh)"/>`;
  if (m.heiss) s += dampf().replace(/ID-/g, id);

  const gz = garniturSvg(gs, f, m, rnd);
  s += gz.hinten.replace(/ID-/g, id);
  if (f.henkel && !f.opak) s += henkel(f);

  if (f.opak) {
    // Becher aus Kupfer oder Keramik: Inhalt nur oben sichtbar
    s += `<path d="${f.aussen}" fill="url(#${id}${f.opak})"/>`;
    if (f.opak === "tiki") {
      for (let i = 0; i < 4; i++) {
        const y = f.oben + 80 + i * 90;
        s += `<path d="M${f.cx - f.rand.rx + 14} ${y} q${f.rand.rx - 14} 26 ${(f.rand.rx - 14) * 2} 0" stroke="#2a1206" stroke-width="5" fill="none" opacity=".55"/><path d="M${f.cx - f.rand.rx + 14} ${y + 6} q${f.rand.rx - 14} 26 ${(f.rand.rx - 14) * 2} 0" stroke="#c07a44" stroke-width="2" fill="none" opacity=".35"/>`;
        for (let k = -2; k <= 2; k++) s += `<path d="M${f.cx + k * 40} ${y + 26} l12 22 l-24 0 Z" fill="#2a1206" opacity=".35"/>`;
      }
    } else {
      s += `<path d="M${f.cx - f.rand.rx + 4} ${f.oben + 70} h${f.rand.rx * 2 - 8}" stroke="#5a240c" stroke-width="3" opacity=".5"/><path d="M${f.cx - f.rand.rx + 10} ${BASIS_Y - 40} h${f.rand.rx * 2 - 20}" stroke="#5a240c" stroke-width="3" opacity=".5"/>`;
    }
    s += `<path d="M${f.cx - f.rand.rx * .55} ${f.oben + 30} q-10 ${(BASIS_Y - f.oben) * .4} 6 ${(BASIS_Y - f.oben) * .8}" stroke="#fff" stroke-opacity=".28" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    s += `<ellipse cx="${f.cx}" cy="${f.oben}" rx="${f.rand.rx}" ry="${f.rand.ry}" fill="${dunkel(f.opak === "kupfer" ? "#b8662e" : "#6a3418", .2)}"/>`;
    s += `<ellipse cx="${f.cx}" cy="${f.oben + 3}" rx="${f.rand.rx - 10}" ry="${f.rand.ry - 5}" fill="${fb.a < .3 ? "#d9cfa8" : fb.c}" opacity=".95"/>`;
    if (m.eis) s += `<g>` + Array.from({ length: m.crushed ? 22 : 6 }, () => { const x = f.cx + (rnd() * 2 - 1) * (f.rand.rx - 30), y = f.oben + (rnd() - .5) * f.rand.ry * .9 - (m.crushed ? 8 : 0), g = m.crushed ? 14 + rnd() * 10 : 40; return `<rect x="${(x - g / 2).toFixed(1)}" y="${(y - g / 3).toFixed(1)}" width="${g.toFixed(1)}" height="${(g * .6).toFixed(1)}" rx="${(g * .2).toFixed(1)}" fill="#f4fbff" fill-opacity=".7" stroke="#fff" stroke-opacity=".8" stroke-width="1.5" transform="rotate(${(rnd() * 40 - 20).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join("") + `</g>`;
    if (f.henkel) s += henkel(f);
  } else {
    // Glaskörper (zart), Flüssigkeit, Eis, Glanz
    s += `<path d="${f.aussen}" fill="#ffffff" fill-opacity=".05" stroke="#ffffff" stroke-opacity=".28" stroke-width="2"/>`;
    s += `<g clip-path="url(#${id}clip)">`;
    s += `<rect x="0" y="${fuellY}" width="${W}" height="${H}" fill="url(#${id}fl)"/>`;
    if (m.grenadineUnten) s += `<rect x="0" y="${f.unten - innenH * .3}" width="${W}" height="${innenH}" fill="#b8102a" opacity=".85" filter="url(#${id}weich)"/>`;
    // Lichtbrechung in der Flüssigkeit
    s += `<ellipse cx="${f.cx + f.rand.rx * .25}" cy="${fuellY + (f.unten - fuellY) * .55}" rx="${f.rand.rx * .35}" ry="${(f.unten - fuellY) * .4}" fill="#fff" opacity=".07" filter="url(#${id}weich)"/>`;
    if (m.perlend && !m.heiss) s += blasen(f, rnd, fuellY);
    if (m.eis) s += eiswuerfel(f, rnd, fuellY, m.crushed, id);
    if (m.schaum || m.sahneHaube) {
      const hgt = m.sahneHaube ? Math.max(30, innenH * .14) : Math.max(16, innenH * .08);
      s += `<rect x="0" y="${fuellY - 2}" width="${W}" height="${hgt}" fill="${m.sahneHaube ? "#f6efe0" : "#fbf6ea"}" opacity="${m.sahneHaube ? .97 : .9}"/><rect x="0" y="${fuellY + hgt - 6}" width="${W}" height="10" fill="${m.sahneHaube ? "#f6efe0" : "#fbf6ea"}" opacity=".5" filter="url(#${id}weich)"/>`;
    }
    s += `</g>`;
    // Oberfläche der Flüssigkeit
    const wHalb = halbeBreite(f, fuellY);
    if (!m.crushed) s += `<ellipse cx="${f.cx}" cy="${fuellY}" rx="${wHalb}" ry="${Math.max(5, f.rand.ry * wHalb / f.rand.rx * .9)}" fill="${m.schaum || m.sahneHaube ? "#fffaf0" : hell(fb.c, .3)}" opacity="${m.schaum || m.sahneHaube ? .98 : Math.min(.9, fb.a + .2).toFixed(2)}" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>`;
    if (m.eis && !m.crushed) s += eisOben(f, rnd, fuellY, wHalb);
    // Glanzlichter
    s += `<path d="${f.aussen}" fill="url(#${id}seite)"/>`;
    const gx = f.cx - f.rand.rx * .62;
    s += `<path d="M${gx} ${f.oben + 22} Q${gx - 8} ${(f.oben + f.unten) / 2} ${gx + (f.stiel ? f.rand.rx * .3 : 4)} ${f.unten - 18}" stroke="url(#${id}glanz)" stroke-width="${Math.max(8, f.rand.rx * .09)}" fill="none" stroke-linecap="round" opacity=".7"/>`;
    s += `<path d="M${f.cx + f.rand.rx * .7} ${f.oben + 30} l${f.stiel ? -6 : 4} ${(f.unten - f.oben) * .25}" stroke="#fff" stroke-opacity=".22" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (f.boden) s += `<path d="M${f.cx - f.rand.rx + 20} ${f.unten + 2} Q${f.cx} ${f.unten + 14} ${f.cx + f.rand.rx - 20} ${f.unten + 2} L${f.cx + f.rand.rx - 14} ${BASIS_Y - 4} L${f.cx - f.rand.rx + 14} ${BASIS_Y - 4} Z" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>`;
    if (f.stiel) s += `<ellipse cx="${f.cx}" cy="${BASIS_Y - 3}" rx="${glasFuss(f)}" ry="8" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
    // Rand
    s += `<ellipse cx="${f.cx}" cy="${f.rand.y}" rx="${f.rand.rx}" ry="${f.rand.ry}" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="2.5"/>`;
    s += `<path d="M${f.cx - f.rand.rx * .7} ${f.rand.y + f.rand.ry * .7} A${f.rand.rx} ${f.rand.ry} 0 0 0 ${f.cx + f.rand.rx * .7} ${f.rand.y + f.rand.ry * .7}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3"/>`;
  }
  if (m.rand) {
    let d = "";
    const c = m.rand === "salz" ? "#ffffff" : /zimt/.test(m.ga) ? "#b07a44" : "#fff4dc";
    for (let i = 0; i < 160; i++) {
      const a = rnd() * Math.PI, x = f.cx + Math.cos(a) * f.rand.rx * (1 + (rnd() - .5) * .02), y = f.rand.y + Math.sin(a) * f.rand.ry + rnd() * 14;
      d += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(2 + rnd() * 3).toFixed(1)}" height="${(2 + rnd() * 3).toFixed(1)}" fill="${c}" opacity="${(.6 + rnd() * .4).toFixed(2)}" transform="rotate(${(rnd() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    s += d;
  }
  s += gz.vorn.replace(/ID-/g, id);
  s += `</g>`;
  // leichte Vignette
  s += `<rect width="${W}" height="${H}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="60" filter="url(#${id}bokeh)"/>`;
  return s + `</svg>`;
}

function glasFuss(f) { return f.art === "floete" ? 88 : f.art === "irish" ? 98 : f.art === "hurricane" ? 108 : 118; }

function halbeBreite(f, y) {
  const t = (y - f.oben) / (f.unten - f.oben), rx = f.rand.rx - 8;
  switch (f.art) {
    case "schale": return rx * Math.sqrt(Math.max(0, 1 - t * t * .95));
    case "martini": return rx * (1 - t);
    case "floete": return rx * (1 - t * t * .9);
    case "wein": return rx * (1 + .25 * Math.sin(Math.PI * t * .9)) * (t > .8 ? (1 - (t - .8) * 3) : 1);
    case "hurricane": return t < .5 ? rx * (1 - t * .8) : rx * (.6 + (t - .5) * .8);
    case "irish": return rx * (1 - t * t * .6);
    default: return rx - t * 8;
  }
}

function eisOben(f, rnd, y, wh) {
  let s = "";
  for (let i = 0; i < 2; i++) {
    const x = f.cx + (i ? 1 : -1) * wh * .35 + (rnd() - .5) * 20, g = Math.min(70, wh * .5);
    s += `<path d="M${(x - g / 2).toFixed(1)} ${(y + 4).toFixed(1)} l${(g * .15).toFixed(1)} ${(-g * .45).toFixed(1)} l${(g * .75).toFixed(1)} ${(-g * .08).toFixed(1)} l${(g * .1).toFixed(1)} ${(g * .5).toFixed(1)} Z" fill="#f4fbff" fill-opacity=".35" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-linejoin="round"/>`;
  }
  return s;
}

module.exports = { svg, glasArt, getraenkFarbe, merkmale, garnituren };

if (require.main === module) {
  const fs = require("fs"), path = require("path");
  const datei = (p) => path.join(__dirname, "..", p);
  global.window = {};
  require(datei("daten/rezepte.js"));
  const { REZEPTE, KATEGORIEN } = window;
  let sw = fs.readFileSync(datei("sw.js"), "utf8"), n = 0;
  for (const r of REZEPTE) {
    if (r.bild && !r.bild.endsWith(".svg")) continue;
    r.bild = `bilder/${r.id}.svg`; r.credit = null;
    fs.writeFileSync(datei(r.bild), svg(r)); n++;
    if (!sw.includes(`'./${r.bild}'`)) sw = sw.replace("const BILDER = [", `const BILDER = [   './${r.bild}',`);
  }
  const kopf = fs.readFileSync(datei("daten/rezepte.js"), "utf8").split("\n")[0];
  fs.writeFileSync(datei("daten/rezepte.js"), `${kopf}\nwindow.KATEGORIEN = ${JSON.stringify(KATEGORIEN, null, 1)};\nwindow.REZEPTE = ${JSON.stringify(REZEPTE, null, 1)};\n`);
  sw = sw.replace(/const VERSION = "adilsbar-(\d+)";/, (_, v) => `const VERSION = "adilsbar-${+v + 1}";`);
  fs.writeFileSync(datei("sw.js"), sw);
  console.log(`${n} Illustrationen gezeichnet. ${sw.match(/const VERSION = "[^"]+"/)[0]}`);
}
