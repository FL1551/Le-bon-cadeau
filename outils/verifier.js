// Vérifie le site avant chaque publication : node outils/verifier.js
// S'arrête avec une erreur si quelque chose casserait le site.
const fs = require("fs");
const path = require("path");
const racine = path.join(__dirname, "..");
const lire = f => fs.readFileSync(path.join(racine, f), "utf8");

const erreurs = [];
const avert = [];

let produits, pages;
try { produits = JSON.parse(lire("data/produits.json")); } catch (e) { erreurs.push("data/produits.json n'est pas un JSON valide : " + e.message); }
try { pages = JSON.parse(lire("data/pages.json")); } catch (e) { erreurs.push("data/pages.json n'est pas un JSON valide : " + e.message); }

const script = lire("script.js");
const icones = [...script.matchAll(/^ (\w+):'</gm)].map(m => m[1]);
const BUDGETS = ["b20", "b30", "b50", "b100", "b200"];
const filtres = pages ? Object.values(pages).map(p => p.filtre) : [];
const TAGS_CONNUS = new Set([...BUDGETS, ...filtres, "derniere", "noel"]);

if (script.includes("__EMAIL__")) erreurs.push("L'adresse e-mail de contact n'est pas encore renseignée dans les mentions légales");
if (!/amazonTag:'leboncadeau0e-21'/.test(script)) erreurs.push("L'identifiant Amazon leboncadeau0e-21 a disparu de script.js");

if (Array.isArray(produits)) {
  const noms = new Set();
  produits.forEach((p, i) => {
    const id = `Produit n°${i + 1} (${p.nom || "sans nom"})`;
    for (const champ of ["nom", "icone", "prix", "recherche", "pourquoi"])
      if (typeof p[champ] !== "string" || !p[champ].trim()) erreurs.push(`${id} : champ « ${champ} » manquant ou vide`);
    if (!Array.isArray(p.tags) || !p.tags.length) erreurs.push(`${id} : aucun tag`);
    if (p.icone && !icones.includes(p.icone)) erreurs.push(`${id} : icône « ${p.icone} » inconnue (disponibles : ${icones.join(", ")})`);
    if (Array.isArray(p.tags)) {
      if (!p.tags.some(t => BUDGETS.includes(t))) erreurs.push(`${id} : aucun tag de budget (${BUDGETS.join(", ")})`);
      for (const t of p.tags) if (!TAGS_CONNUS.has(t)) avert.push(`${id} : tag « ${t} » utilisé par aucune page`);
    }
    if (p.asin !== undefined && !/^[A-Z0-9]{10}$/.test(p.asin)) erreurs.push(`${id} : « asin » doit faire 10 caractères (lettres majuscules et chiffres), comme B0ABC12345`);
    if (p.modele !== undefined && (typeof p.modele !== "string" || !p.modele.trim() || !p.asin)) erreurs.push(`${id} : « modele » doit être un texte non vide et aller avec un « asin »`);
    if (p.lien !== undefined && (!/^https:\/\//.test(p.lien) || !p.boutique)) erreurs.push(`${id} : « lien » doit commencer par https:// et aller avec « boutique »`);
    if (!p.asin && !p.lien) avert.push(`${id} : pas de fiche Amazon précise (« asin ») — à compléter`);
    if (noms.has(p.nom)) erreurs.push(`${id} : nom en double`);
    noms.add(p.nom);
    if (/\b\d+([.,]\d+)?\s*(étoiles|\/5)\b|avis client/i.test(p.pourquoi || "")) erreurs.push(`${id} : pas de note ni d'avis inventé dans le texte`);
  });
} else if (produits) erreurs.push("data/produits.json doit être une liste");

if (pages && typeof pages === "object") {
  if (!pages.accueil) erreurs.push("La page « accueil » est obligatoire dans data/pages.json");
  for (const [cle, p] of Object.entries(pages)) {
    if (!/^[a-z0-9-]+$/.test(cle)) erreurs.push(`Page « ${cle} » : l'adresse ne doit contenir que des minuscules, chiffres et tirets`);
    for (const champ of ["titre", "intro", "filtre", "sousTitre"])
      if (typeof p[champ] !== "string" || !p[champ].trim()) erreurs.push(`Page « ${cle} » : champ « ${champ} » manquant`);
    const n = Array.isArray(produits) ? produits.filter(x => (x.tags || []).includes(p.filtre)).length : 0;
    if (n < 3) erreurs.push(`Page « ${cle} » : seulement ${n} produit(s) avec le tag « ${p.filtre} » (minimum 3)`);
  }
}

// Guides (articles)
let guides = {};
try { if (fs.existsSync(path.join(racine, "data/guides.json"))) guides = JSON.parse(lire("data/guides.json")); }
catch (e) { erreurs.push("data/guides.json n'est pas un JSON valide : " + e.message); }
for (const [cle, g] of Object.entries(guides)) {
  const id = `Guide « ${cle} »`;
  if (!/^[a-z0-9-]+$/.test(cle)) erreurs.push(`${id} : l'adresse ne doit contenir que des minuscules, chiffres et tirets`);
  for (const champ of ["titre", "description", "date"]) if (typeof g[champ] !== "string" || !g[champ].trim()) erreurs.push(`${id} : champ « ${champ} » manquant`);
  if (g.date && !/^\d{4}-\d{2}-\d{2}$/.test(g.date)) erreurs.push(`${id} : « date » au format AAAA-MM-JJ`);
  if (!Array.isArray(g.intro) || !g.intro.length) erreurs.push(`${id} : « intro » doit être une liste de paragraphes`);
  if (!Array.isArray(g.sections) || !g.sections.length) erreurs.push(`${id} : au moins une section`);
  let total = 0;
  for (const s of g.sections || []) {
    if (!s.titre) erreurs.push(`${id} : une section n'a pas de titre`);
    for (const nom of s.produits || []) {
      total++;
      const p = Array.isArray(produits) && produits.find(x => x.nom === nom);
      if (!p) erreurs.push(`${id} : produit « ${nom} » introuvable dans data/produits.json (nom exact)`);
      else if (!p.asin) erreurs.push(`${id} : « ${nom} » n'a pas de fiche Amazon précise (asin) : obligatoire dans un guide`);
    }
  }
  if (total < 3) erreurs.push(`${id} : au moins 3 produits avec lien Amazon direct`);
  for (const [t, c] of g.liens || []) if (!pages || !pages[c]) erreurs.push(`${id} : lien vers la rubrique « ${c} » inconnue`);
  if (/\b\d+([.,]\d+)?\s*(étoiles|\/5)\b|avis client/i.test(JSON.stringify(g))) erreurs.push(`${id} : pas de note ni d'avis inventé dans le texte`);
}

const html = lire("index.html");
if (!html.includes('<script src="/script.js"></script>')) erreurs.push("index.html ne charge plus script.js");
if (!/Programme Partenaires d'Amazon/.test(html)) erreurs.push("La mention Partenaires Amazon a disparu du pied de page");

for (const a of avert) console.log("Attention : " + a);
if (erreurs.length) {
  console.error("\n" + erreurs.length + " erreur(s), ne pas publier :\n- " + erreurs.join("\n- "));
  process.exit(1);
}
console.log(`OK : ${produits.length} produits, ${Object.keys(pages).length} pages, ${Object.keys(guides).length} guide(s). Le site peut être publié.`);
