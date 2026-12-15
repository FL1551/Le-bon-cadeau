// Génère une vraie page HTML par rubrique dans _site/, lisible par Google :
// titre, description, adresse canonique, idées pré-affichées, conseils, données structurées,
// plus sitemap.xml, robots.txt et 404.html.
// Utilisation : node outils/generer.js   (lancé automatiquement par Netlify)
const fs = require("fs");
const path = require("path");
const R = path.join(__dirname, "..");
const OUT = path.join(R, "_site");
const SITE = "https://leboncadeau.net";
const lire = f => fs.readFileSync(path.join(R, f), "utf8");

const html = lire("index.html");
const script = lire("script.js");
const produits = JSON.parse(lire("data/produits.json"));
const pages = JSON.parse(lire("data/pages.json"));
const guides = fs.existsSync(path.join(R, "data/guides.json")) ? JSON.parse(lire("data/guides.json")) : {};

// Réutilise les icônes, l'identifiant Amazon et les textes légaux du script du site
const bloc = (debut, ouvre, ferme) => {
  const i = script.indexOf(debut); const s = script.indexOf(ouvre, i); let d = 0, j = s;
  for (; j < script.length; j++) { if (script[j] === ouvre) d++; else if (script[j] === ferme && !--d) break; }
  return script.slice(s, j + 1);
};
const I = eval("(" + bloc("const I=", "{", "}") + ")");
const LEGAL = eval("(" + bloc("const LEGAL=", "{", "}") + ")");
const TAG = (script.match(/amazonTag:'([^']*)'/) || [])[1] || "";
const LEGP = { mentions: "/mentions-legales/", transparence: "/transparence/", methode: "/notre-methode/" };
const LEGT = { mentions: ["Mentions légales", "Éditeur, hébergeur, responsabilité et données personnelles du site Le Bon Cadeau."], transparence: ["Transparence et affiliation", "Comment Le Bon Cadeau est financé : liens affiliés, commissions et indépendance des sélections."], methode: ["Notre méthode", "Comment Le Bon Cadeau choisit ses idées cadeaux et met à jour ses sélections."] };
const PATH = k => (k === "accueil" ? "/" : k === "guides" ? "/guides/" : k.startsWith("guide:") ? "/guides/" + k.slice(6) + "/" : LEGP[k] || "/idees-cadeaux/" + k + "/");

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const enc = encodeURIComponent;
const amz = q => "https://www.amazon.fr/s?k=" + enc(q) + (TAG ? "&tag=" + enc(TAG) : "");
const AFF = eval("(" + bloc("const AFF=", "{", "}") + ")");
const awin = (m, u) => (m && m.actif ? "https://www.awin1.com/cread.php?awinmid=" + m.mid + "&awinaffid=" + AFF.awinId + "&ued=" + enc(u) : u);
const lienP = x => (AFF[x.prog] && AFF[x.prog].mid ? awin(AFF[x.prog], x.lien) : x.lien);
const fnac = q => awin(AFF.fnac, "https://www.fnac.com/SearchResult/ResultList.aspx?Search=" + enc(q));
const darty = q => awin(AFF.darty, "https://www.darty.com/nav/recherche?text=" + enc(q));
const L = (u, t, c) => '<a class="btn' + (c ? " " + c : "") + '" href="' + esc(u) + '" target="_blank" rel="sponsored nofollow noopener">' + t + "</a>";
const card = x => '<article class="card"><div class="ic"><svg width="40" height="40" viewBox="0 0 48 48" aria-hidden="true">' + (I[x.icone] || I.maison) + "</svg></div>" + (x.badge ? '<span class="badge">' + esc(x.badge) + "</span>" : "") + "<h3>" + esc(x.nom) + "</h3>" + (x.modele ? '<div class="pick">Notre choix : ' + esc(x.modele) + "</div>" : "") + '<div class="price">' + esc(x.prix) + "</div><p>" + esc(x.pourquoi) + '</p><div class="shops">' + (x.lien ? L(lienP(x), "Voir sur " + esc(x.boutique)) : x.asin ? L("https://www.amazon.fr/dp/" + x.asin + "?tag=" + enc(TAG), "Voir le produit sur Amazon") : L(amz(x.recherche), "Voir les modèles sur Amazon")) + (AFF.fnac.actif ? L(fnac(x.recherche), "Fnac", "o") : "") + (AFF.darty.actif && /(^|,)(tech|maison)(,|$)/.test(x.tags.join(",")) ? L(darty(x.recherche), "Darty", "o") : "") + "</div></article>";
const tri = [...produits].sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));

const remplace = (h, re, val) => { if (!re.test(h)) throw new Error("Motif introuvable dans index.html : " + re); return h.replace(re, val); };

function construire(k) {
  const legal = !!LEGAL[k];
  const p = pages[k];
  const titre = legal ? LEGT[k][0] : p.titre;
  const desc = legal ? LEGT[k][1] : p.intro;
  const url = SITE + PATH(k);
  const titreDoc = k === "accueil" ? "Le Bon Cadeau – Idées cadeaux pour tous les budgets" : titre + " | Le Bon Cadeau";
  let h = html;
  const meta = [
    '<meta name="description" content="' + esc(desc) + '">',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="fr_FR">',
    '<meta property="og:site_name" content="Le Bon Cadeau">',
    '<meta property="og:title" content="' + esc(titreDoc) + '">',
    '<meta property="og:description" content="' + esc(desc) + '">',
    '<meta property="og:url" content="' + url + '">'
  ];
  let liste = [];
  if (!legal) {
    liste = tri.filter(x => p.filtre === "tous" || x.tags.includes(p.filtre));
    const ld = k === "accueil"
      ? { "@context": "https://schema.org", "@type": "WebSite", name: "Le Bon Cadeau", url: SITE + "/", inLanguage: "fr-FR" }
      : { "@context": "https://schema.org", "@type": "ItemList", name: titre, url, numberOfItems: liste.length, itemListElement: liste.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.nom })) };
    meta.push('<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + "</script>");
  }
  h = remplace(h, /<title>[^<]*<\/title>/, "<title>" + esc(titreDoc) + "</title>\n" + meta.join("\n"));
  h = remplace(h, /<div class="glist" id="gtiles"><\/div>/, '<div class="glist" id="gtiles">' + Object.entries(guides).sort((a, b) => (a[1].date < b[1].date ? 1 : a[1].date > b[1].date ? -1 : 0)).slice(0, 3).map(([g, v]) => '<a class="gcard" href="' + PATH("guide:" + g) + '"><strong>' + esc(v.titre) + "</strong><span>" + esc(v.description) + "</span><em>Lire le guide →</em></a>").join("") + "</div>");
  h = remplace(h, /<body>/, '<body data-page="' + k + '"' + (k === "accueil" ? "" : ' class="inner"') + ">");
  h = remplace(h, /<h1 id="ptitle">[^<]*<\/h1>/, '<h1 id="ptitle">' + esc(legal ? titre : p.titre) + "</h1>");
  h = remplace(h, /<p id="pintro">[^<]*<\/p>/, '<p id="pintro">' + esc(legal ? "Qui nous sommes et comment le site fonctionne." : p.intro) + "</p>");
  h = h.replace(/(<nav[^>]*>[\s\S]*?<\/nav>)/g, n => n.split('href="' + PATH(k) + '"').join('href="' + PATH(k) + '" aria-current="page"'));
  if (legal) {
    h = remplace(h, /<div id="home">/, '<div id="home" hidden>');
    h = remplace(h, /<div id="list">/, '<div id="list" hidden>');
    h = remplace(h, /<div id="legal" class="prose"><\/div>/, '<div id="legal" class="prose">' + LEGAL[k] + "</div>");
  } else {
    if (k !== "accueil") h = remplace(h, /<div id="home">/, '<div id="home" hidden>');
    h = remplace(h, /<h2 id="ltitle">[^<]*<\/h2>/, '<h2 id="ltitle">' + esc(p.sousTitre) + "</h2>");
    h = remplace(h, /<p class="count" id="count" aria-live="polite"><\/p>/, '<p class="count" id="count" aria-live="polite">' + liste.length + (liste.length > 1 ? " idées" : " idée") + "</p>");
    h = remplace(h, /<div class="grid" id="grid"><\/div>/, '<div class="grid" id="grid">' + liste.map(card).join("") + "</div>");
    const gl = Object.entries(guides).filter(([, v]) => (v.liens || []).some(([, c]) => c === k)).sort((a, b) => (a[1].date < b[1].date ? 1 : -1));
    if (gl.length && k !== "accueil") h = remplace(h, /<div class="glist" id="gliens" hidden><\/div>/, '<h2 class="gtitre">Nos guides sur ce thème</h2><div class="glist" id="gliens">' + gl.map(([g, v]) => '<a class="gcard" href="' + PATH("guide:" + g) + '"><strong>' + esc(v.titre) + "</strong><span>" + esc(v.description) + "</span><em>Lire le guide →</em></a>").join("") + "</div>");
    if (p.conseils && p.conseils.length)
      h = remplace(h, /<aside class="tips" id="tips" hidden><\/aside>/, '<aside class="tips" id="tips"><h3>Nos conseils pour bien choisir</h3><ul>' + p.conseils.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul></aside>");
  }
  return h;
}

// Guides (articles) : data/guides.json
const parNom = Object.fromEntries(produits.map(x => [x.nom, x]));
const dateFr = d => new Date(d + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
function coquille(k, titreDoc, desc, h1, intro, ld, corps) {
  const url = SITE + PATH(k);
  let h = html;
  const meta = [
    '<meta name="description" content="' + esc(desc) + '">',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:type" content="' + (k.startsWith("guide:") ? "article" : "website") + '">',
    '<meta property="og:locale" content="fr_FR">',
    '<meta property="og:site_name" content="Le Bon Cadeau">',
    '<meta property="og:title" content="' + esc(titreDoc) + '">',
    '<meta property="og:description" content="' + esc(desc) + '">',
    '<meta property="og:url" content="' + url + '">',
    '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, "\\u003c") + "</script>"
  ];
  h = remplace(h, /<title>[^<]*<\/title>/, "<title>" + esc(titreDoc) + "</title>\n" + meta.join("\n"));
  h = remplace(h, /<div class="glist" id="gtiles"><\/div>/, '<div class="glist" id="gtiles"></div>');
  h = remplace(h, /<body>/, '<body data-page="' + (k === "guides" ? "guides" : "guide") + '" class="inner">');
  h = remplace(h, /<h1 id="ptitle">[^<]*<\/h1>/, '<h1 id="ptitle">' + esc(h1) + "</h1>");
  h = remplace(h, /<p id="pintro">[^<]*<\/p>/, '<p id="pintro">' + esc(intro) + "</p>");
  h = h.split('class="guides-btn" href="/guides/"').join('class="guides-btn" href="/guides/" aria-current="page"');
  h = remplace(h, /<div id="home">/, '<div id="home" hidden>');
  h = remplace(h, /<div id="list">/, '<div id="list" hidden>');
  h = remplace(h, /<article id="guide" class="guide" hidden><\/article>/, '<article id="guide" class="guide">' + corps + "</article>");
  return h;
}
function construireGuide(g) {
  const v = guides[g];
  const k = "guide:" + g;
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: v.titre, description: v.description, datePublished: v.date, dateModified: v.maj || v.date, inLanguage: "fr-FR", mainEntityOfPage: SITE + PATH(k), author: { "@type": "Organization", name: "Le Bon Cadeau", url: SITE + "/" }, publisher: { "@type": "Organization", name: "Le Bon Cadeau" } };
  let n = 0;
  const corps =
    '<p class="crumb"><a href="/">Accueil</a> › <a href="/guides/">Guides</a></p>' +
    '<p class="gmeta">Mis à jour le ' + dateFr(v.maj || v.date) + " · Prix indicatifs, à vérifier sur la fiche du produit.</p>" +
    '<div class="gtxt">' + v.intro.map(t => "<p>" + esc(t) + "</p>").join("") + "</div>" +
    '<nav class="gsom" aria-label="Sommaire"><strong>Au sommaire</strong>' + v.sections.map((s, i) => '<a href="#s' + (i + 1) + '">' + esc(s.titre) + "</a>").join("") + (v.conseils ? '<a href="#conseils">' + esc(v.conseils.titre) + "</a>" : "") + "</nav>" +
    v.sections.map((s, i) => '<h2 id="s' + (i + 1) + '">' + esc(s.titre) + "</h2>" + (s.texte ? '<p class="gtxt">' + esc(s.texte) + "</p>" : "") + '<div class="grid">' + s.produits.map(nom => card(parNom[nom]).replace('<article class="card">', '<article class="card"><span class="num">' + ++n + "</span>")).join("") + "</div>").join("") +
    (v.conseils ? '<aside class="tips" id="conseils"><h3>' + esc(v.conseils.titre) + "</h3><ul>" + v.conseils.liste.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul></aside>" : "") +
    (v.faq && v.faq.length ? '<h2>Questions fréquentes</h2><div class="gtxt">' + v.faq.map(f => "<h3>" + esc(f.q) + "</h3><p>" + esc(f.r) + "</p>").join("") + "</div>" : "") +
    (v.liens && v.liens.length ? '<h2>Encore plus d\'idées</h2><div class="tiles">' + v.liens.map(([t, c]) => '<a class="tile" href="' + PATH(c) + '">' + esc(t) + "</a>").join("") + "</div>" : "") +
    '<p class="sample">Certains liens sont affiliés : nous pouvons toucher une commission sur vos achats, sans surcoût pour vous. <a href="/transparence/">En savoir plus</a></p>';
  return coquille(k, (v.titreGoogle || v.titre) + " | Le Bon Cadeau", v.description, v.titre, v.description, ld, corps);
}
function construireGuides() {
  const ld = { "@context": "https://schema.org", "@type": "CollectionPage", name: "Guides cadeaux", url: SITE + "/guides/", inLanguage: "fr-FR" };
  const corps = '<div class="glist">' + Object.entries(guides).map(([g, v]) => '<a class="gcard" href="' + PATH("guide:" + g) + '"><strong>' + esc(v.titre) + "</strong><span>" + esc(v.description) + "</span><em>Lire le guide →</em></a>").join("") + "</div>";
  return coquille("guides", "Guides cadeaux : nos sélections et conseils | Le Bon Cadeau", "Nos guides pour trouver le bon cadeau : sélections par occasion et par budget, avec des produits bien notés et nos conseils d'achat.", "Nos guides cadeaux", "Des sélections prêtes à offrir et nos conseils pour ne pas se tromper.", ld, corps);
}

// Écriture
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const f of ["script.js", "_headers"]) fs.copyFileSync(path.join(R, f), path.join(OUT, f));
for (const d of ["data", "polices", "epingles", "tableau-de-bord"]) if (fs.existsSync(path.join(R, d))) fs.cpSync(path.join(R, d), path.join(OUT, d), { recursive: true });

const urls = [];
for (const k of [...Object.keys(pages), ...Object.keys(LEGAL)]) {
  const dir = path.join(OUT, PATH(k));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), construire(k));
  urls.push({ loc: SITE + PATH(k), prio: k === "accueil" ? "1.0" : LEGAL[k] ? "0.2" : "0.8" });
}

if (Object.keys(guides).length) {
  const pagesG = [["guides", construireGuides()], ...Object.keys(guides).map(g => ["guide:" + g, construireGuide(g)])];
  for (const [k, contenu] of pagesG) {
    const dir = path.join(OUT, PATH(k));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), contenu);
    urls.push({ loc: SITE + PATH(k), prio: k === "guides" ? "0.7" : "0.8" });
  }
}

// Flux RSS pour la publication automatique sur Pinterest : un flux par tableau, /flux/<tableau>.xml
const epingles = fs.existsSync(path.join(R, "data/epingles.json")) ? JSON.parse(lire("data/epingles.json")) : [];
const TABLEAUX = { "noel": "Idées cadeaux Noël", "saint-valentin": "Idées cadeaux Saint-Valentin", "homme": "Cadeaux pour homme", "femme": "Cadeaux pour femme", "petits-prix": "Cadeaux à moins de 30 €" };
const xesc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
fs.mkdirSync(path.join(OUT, "flux"), { recursive: true });
for (const [t, nomT] of Object.entries(TABLEAUX)) {
  const items = epingles.filter(e => e.tableau === t).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 50);
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">\n<channel>\n<title>' + xesc("Le Bon Cadeau – " + nomT) + "</title>\n<link>" + SITE + "/</link>\n<description>" + xesc("Idées cadeaux de Le Bon Cadeau : " + nomT) + "</description>\n<language>fr-fr</language>\n" +
    items.map(e => {
      const img = SITE + "/epingles/" + e.id + ".jpg";
      const taille = fs.statSync(path.join(R, "epingles", e.id + ".jpg")).size;
      return "<item>\n<title>" + xesc(e.titre) + "</title>\n<link>" + SITE + e.page + "?epingle=" + e.id + "</link>\n<description>" + xesc(e.description) + "</description>\n<guid isPermaLink=\"false\">" + e.id + "</guid>\n<pubDate>" + new Date(e.date + "T08:00:00Z").toUTCString() + "</pubDate>\n<enclosure url=\"" + img + "\" length=\"" + taille + "\" type=\"image/jpeg\"/>\n<media:content url=\"" + img + "\" medium=\"image\" type=\"image/jpeg\"/>\n</item>";
    }).join("\n") + "\n</channel>\n</rss>\n";
  fs.writeFileSync(path.join(OUT, "flux", t + ".xml"), xml);
}

// Page 404
let p404 = construire("accueil");
p404 = p404.replace(/<link rel="canonical"[^>]*>\n/, "").replace("<title>", '<meta name="robots" content="noindex">\n<title>');
p404 = p404.replace(/<h1 id="ptitle">[^<]*<\/h1>/, '<h1 id="ptitle">Oups, cette page n\'existe pas</h1>').replace(/<p id="pintro">[^<]*<\/p>/, '<p id="pintro">Pas de panique : voici toutes nos idées cadeaux pour retrouver votre chemin.</p>');
fs.writeFileSync(path.join(OUT, "404.html"), p404);

const jour = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => "  <url><loc>" + u.loc + "</loc><lastmod>" + jour + "</lastmod><priority>" + u.prio + "</priority></url>").join("\n") + "\n</urlset>\n");
fs.writeFileSync(path.join(OUT, "robots.txt"), "User-agent: *\nAllow: /\nDisallow: /tableau-de-bord/\nDisallow: /api/\n\nSitemap: " + SITE + "/sitemap.xml\n");

console.log("Pages générées : " + urls.length + " (+ 404, sitemap.xml, robots.txt) dans _site/");
