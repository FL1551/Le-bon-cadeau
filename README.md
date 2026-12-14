# Le Bon Cadeau

Site d'idées cadeaux en français, financé par l'affiliation : https://leboncadeau.net

- Hébergement : Netlify (offre Personal), mise en ligne automatique à chaque modification de la branche main (voir netlify.toml). Chaque mise en ligne coûte des crédits : regrouper les changements.
- Produits : `data/produits.json`
- Pages : `data/pages.json`
- Procédure et règles : `MISE-A-JOUR.md`
- Contrôle avant publication : `node outils/verifier.js`
- Génération des pages (une par rubrique, adresses /idees-cadeaux/<clé>/), sitemap et robots : `node outils/generer.js`
