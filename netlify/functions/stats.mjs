// Tableau de bord Le Bon Cadeau : interroge l'API Umami côté serveur.
// Variables d'environnement à définir dans Netlify :
//   UMAMI_API_KEY       clé API Umami Cloud (Settings > API keys)
//   DASHBOARD_PASSWORD  mot de passe du tableau de bord
//   UMAMI_WEBSITE_ID    (facultatif) identifiant du site Umami
const API = "https://api.umami.is/v1";
const SITE = process.env.UMAMI_WEBSITE_ID || "3dc29333-e596-4555-b773-b707fd8bf994";
const json = (code, body) => new Response(JSON.stringify(body), { status: code, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export default async (req) => {
  const mdp = process.env.DASHBOARD_PASSWORD, cle = process.env.UMAMI_API_KEY;
  if (!mdp || !cle) return json(503, { erreur: "configuration", message: "UMAMI_API_KEY ou DASHBOARD_PASSWORD manquant dans Netlify." });
  if ((req.headers.get("x-mot-de-passe") || "") !== mdp) { await new Promise(r => setTimeout(r, 600)); return json(401, { erreur: "mot-de-passe" }); }

  const u = new URL(req.url);
  const jours = Math.min(Math.max(parseInt(u.searchParams.get("jours") || "7", 10) || 7, 1), 90);
  const fin = Date.now();
  const now = new Date(), paris = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Paris" }));
  const minuitParis = new Date(paris); minuitParis.setHours(0, 0, 0, 0);
  const debut = jours === 1 ? minuitParis.getTime() - (paris - now) : fin - jours * 864e5;
  const per = `startAt=${Math.round(debut)}&endAt=${fin}`;
  const erreurs = [];
  const get = async (chemin, nom) => {
    try {
      const r = await fetch(`${API}/websites/${SITE}${chemin}`, { headers: { "x-umami-api-key": cle, accept: "application/json" } });
      if (!r.ok) { erreurs.push(`${nom} : ${r.status}`); return null; }
      return await r.json();
    } catch (e) { erreurs.push(`${nom} : ${e.message}`); return null; }
  };
  const liste = async (type, nom) => {
    let d = await get(`/metrics?${per}&type=${type}&limit=10`, nom);
    if ((!d || !d.length) && type === "path") d = await get(`/metrics?${per}&type=url&limit=10`, nom);
    return Array.isArray(d) ? d.map(x => ({ nom: x.x ?? x.name ?? "(direct)", n: x.y ?? x.value ?? 0 })) : [];
  };
  const valeurs = async (evenement, prop) => {
    const d = await get(`/event-data/values?${per}&event=${evenement}&eventName=${evenement}&propertyName=${prop}`, `${evenement}.${prop}`);
    return Array.isArray(d) ? d.map(x => ({ nom: x.value ?? x.x ?? "", n: x.total ?? x.y ?? 0 })).sort((a, b) => b.n - a.n).slice(0, 10) : [];
  };
  const v = x => (x && typeof x === "object" ? x.value ?? 0 : x ?? 0);

  const [actifs, stats, courbe, pages, sources, appareils, pays, evenements, produits, filtres, recherches] = await Promise.all([
    get(`/active`, "actifs"),
    get(`/stats?${per}`, "stats"),
    get(`/pageviews?${per}&unit=${jours === 1 ? "hour" : "day"}&timezone=Europe/Paris`, "courbe"),
    liste("path", "pages"), liste("referrer", "sources"), liste("device", "appareils"), liste("country", "pays"), liste("event", "evenements"),
    valeurs("clic-amazon", "produit"), valeurs("filtre", "valeur"), valeurs("recherche", "texte"),
  ]);
  const ev = Object.fromEntries(evenements.map(e => [e.nom, e.n]));
  return json(200, {
    jours, maj: new Date().toISOString(),
    enLigne: actifs ? (actifs.visitors ?? actifs.x ?? 0) : null,
    visiteurs: v(stats?.visitors), visites: v(stats?.visits), pagesVues: v(stats?.pageviews),
    rebonds: v(stats?.bounces), dureeTotale: v(stats?.totaltime),
    clicsAmazon: ev["clic-amazon"] || 0, clicsBoutiques: ev["clic-boutique"] || 0, voirPlus: ev["voir-plus"] || 0,
    courbe: (courbe?.sessions || courbe?.pageviews || []).map(p => ({ t: p.x ?? p.t, n: p.y ?? 0 })),
    courbeVues: (courbe?.pageviews || []).map(p => ({ t: p.x ?? p.t, n: p.y ?? 0 })),
    pages, sources, appareils, pays, produits, filtres, recherches, erreurs,
  });
};

export const config = { path: "/api/stats" };
