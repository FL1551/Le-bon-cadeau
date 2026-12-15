# Procédure de mise à jour – Le Bon Cadeau (leboncadeau.net)

Ce fichier décrit comment ajouter des produits et des pages. Il sert aux mises à jour faites à la main comme aux mises à jour automatiques.

## Règle permanente : toujours une fiche produit précise

Chaque nouvelle idée vendue sur Amazon DOIT avoir un `"asin"` et un `"modele"` : le bouton doit mener directement à la fiche du produit, jamais à une simple recherche. Pour choisir le produit (recherche web limitée au domaine amazon.fr) :

1. **Les mieux notés** : de préférence 4,3/5 ou plus, avec un grand nombre d'évaluations (plusieurs centaines au minimum).
2. **Les plus populaires** : badges « N°1 des ventes » ou « Choix d'Amazon », nombre d'achats récents élevé, marque connue.
3. **Le meilleur rapport qualité-prix** : prix cohérent avec la fourchette de l'idée ; entre deux produits équivalents, prendre le moins cher.
4. Fiche en français, produit neuf et disponible (pas « Actuellement indisponible », pas reconditionné ni d'occasion, pas de version étrangère pour les jeux et livres).

Si aucun produit ne remplit ces critères, ne pas ajouter l'idée (plutôt que de la publier sans fiche précise).

## Où se trouve quoi

| Fichier | Contenu | Qui le modifie |
| --- | --- | --- |
| `data/produits.json` | Toutes les idées cadeaux | Mises à jour courantes |
| `data/pages.json` | Les pages (titre, introduction, filtre) | Ajout de pages |
| `index.html` | Structure, menu, pied de page | Rarement (nouveau lien de menu) |
| `script.js` | Affichage, recherche, icônes, identifiant Amazon | Rarement |
| `_headers` et balise CSP dans `index.html` | Règles de sécurité | Ne pas toucher |
| `outils/verifier.js` | Contrôle avant publication | Ne pas toucher |
| `outils/generer.js` | Génère une page par rubrique, sitemap.xml et robots.txt dans `_site/` | Ne pas toucher |

## Ajouter un produit

Ajouter un objet à la liste de `data/produits.json` :

```json
{
 "nom": "Nom court et descriptif, sans marque",
 "icone": "une icône existante",
 "prix": "≈ 20 à 35 €",
 "recherche": "mots tapés dans la recherche Amazon",
 "pourquoi": "Une ou deux phrases : à qui ça plaît et le conseil pour bien choisir.",
 "tags": ["b30", "b50", "homme", "tech", "noel"]
}
```

- **Icônes disponibles :** casque, son, montre, batt, photo, lampe, jeu, livre, cam, maison, tasse, de, flacon, gourde, plaid, plante, patte, valise, coeur, crayon, velo, haltere, tshirt, brosse, drone.
- **Produit Amazon précis (facultatif) :** `"asin": "B0XXXXXXXX"` (10 caractères, visibles dans l'adresse amazon.fr/dp/B0XXXXXXXX). Le bouton mène alors directement à la fiche produit avec l'identifiant d'affiliation. Sans asin, le bouton mène à une recherche Amazon. Ne jamais inventer un asin : uniquement ceux fournis par l'utilisateur ou trouvés sur une vraie fiche amazon.fr (recherche web limitée au domaine amazon.fr). Ajouter alors `"modele"` : le nom court du produit choisi, affiché « Notre choix : … » (la marque est autorisée dans ce champ).
- **Boutique hors Amazon (facultatif) :** `"lien": "https://…"`, `"boutique": "Fnac Spectacles"`, `"prog": "fnacspectacles"`. Le bouton devient « Voir sur <boutique> ». Si le programme `prog` existe dans `AFF` (script.js) avec `actif: true`, le lien passe par Awin. Utilisé pour la billetterie (rubrique sorties).
- **Badge (facultatif) :** `"badge": "Coup de cœur"`. Les produits avec badge s'affichent en premier. En garder environ 1 sur 6.
- **Tags de budget (au moins un) :** b20, b30, b50, b100, b200. Mettre tous les budgets dont le plafond couvre la fourchette.
- **Tags de page :** homme, femme, ado, enfant, grandsparents, gamer, teletravail, secretsanta, tech, maison, beaute, sport, jeux, gourmand, voyage, nature, animaux, ecolo, perso, original, valentin, noel, derniere, sportmaison, livres, hygiene, mode, sorties.
- **« recherche »** doit donner de bons résultats sur Amazon.fr : 2 à 5 mots, sans marque.

## Ajouter une page

1. Ajouter une entrée dans `data/pages.json`. La clé est l'adresse de la page (minuscules et tirets, par exemple `fete-des-meres`) :
   ```json
   "fete-des-meres": {"titre": "Idées cadeaux pour la fête des mères", "intro": "…", "filtre": "fetemeres", "sousTitre": "Pour la fête des mères", "conseils": ["Conseil 1", "Conseil 2", "Conseil 3"]}
   ```
2. Ajouter 3 conseils courts et concrets dans « conseils » (affichés sous la sélection, utiles pour Google).
3. Donner ce tag à au moins 6 produits (le vérificateur exige au moins 3).
4. Ajouter la page dans le menu latéral et le pied de page de `index.html`, avec l'adresse `/idees-cadeaux/<clé>/` (jamais de lien en `#`). La page, son titre pour Google et le sitemap sont générés automatiquement par `outils/generer.js`.
5. Si la page est saisonnière, ajouter le lien dans le menu de `index.html` 6 à 8 semaines avant la date, et le retirer après.

## Règles à respecter

- Aucun avis, note, témoignage ou chiffre de vente inventé.
- Prix toujours en fourchette indicative avec « ≈ ». Jamais de prix exact ni de promo inventée.
- Pas de produit dangereux, médical, alcool, tabac ou réservé aux adultes.
- Pas de marque déposée dans le champ « nom ».
- Ton simple, chaleureux, « vous ». Phrases courtes.
- Liens Fnac et Darty : passent par Awin (identifiant éditeur 3187555) uniquement quand `actif: true` dans `AFF` (script.js). Ne passer à true qu'après acceptation du programme sur Awin, confirmée par l'utilisateur.
- Ne jamais retirer la mention d'affiliation du pied de page ni l'identifiant Amazon `leboncadeau0e-21`.
- Ne pas supprimer une page existante : la vider ou la masquer du menu, mais garder son adresse.

## Avant de publier

```
node outils/verifier.js && node outils/generer.js
```

Il doit afficher « OK ». Netlify relance le même contrôle à chaque publication (netlify.toml) et annule la mise en ligne s'il trouve une erreur. Chaque publication coûte 15 crédits Netlify : regrouper les modifications en un seul envoi.

## Calendrier des pages saisonnières

| Page | Prête pour | Fête |
| --- | --- | --- |
| saint-valentin | fin décembre | 14 février |
| fete-des-grands-meres | début janvier | début mars |
| fete-des-meres | début avril | fin mai |
| fete-des-peres | début mai | mi-juin |
| rentree | début juillet | septembre |
| black-friday | début octobre | fin novembre |
| noel | septembre (mise à jour) | 25 décembre |

## Guides (articles) : data/guides.json

Chaque guide est publié à l'adresse /guides/<clé>/ et listé sur /guides/ et sur l'accueil. Champs : titre, titreGoogle (60 caractères max), description (155 max), date (AAAA-MM-JJ), maj (facultatif), intro (liste de paragraphes), sections (titre, texte, produits = noms exacts de data/produits.json), conseils (titre, liste), faq (q, r), liens ([texte, clé de rubrique]).

Règle permanente : un guide sert à déclencher des achats. Chaque produit cité DOIT avoir une fiche Amazon précise (« asin ») : il s'affiche avec sa carte, « Notre choix » et le bouton « Voir le produit sur Amazon ». Si une idée n'est pas encore dans data/produits.json, l'y ajouter d'abord (avec asin et modele). Le vérificateur bloque un guide qui cite un produit sans asin.

## Épingles Pinterest automatiques : data/epingles.json

Le site publie un flux RSS par tableau Pinterest : /flux/noel.xml, /flux/saint-valentin.xml, /flux/homme.xml, /flux/femme.xml, /flux/petits-prix.xml. Pinterest (compte pro, site revendiqué) lit ces flux et publie automatiquement chaque nouvelle épingle sur le tableau relié, en moins de 24 à 48 h après la publication du site.

Pour ajouter une épingle : ajouter une entrée dans data/epingles.json (id unique en minuscules avec tirets, date AAAA-MM-JJ, tableau parmi noel / saint-valentin / homme / femme / petits-prix, page = adresse d'une rubrique /idees-cadeaux/<clé>/ ou d'un guide /guides/<clé>/, titre ≤ 100 caractères, description ≤ 500 caractères avec des mots-clés, visuel = theme (noel, valentin, homme, femme, prix, paques, meres, peres), kick (court, en majuscules), titre (2 lignes maximum, séparées par <br>, environ 20 caractères par ligne), sousTitre, 4 items [icône, libellé court], cta), puis lancer `python3 outils/epingles-images.py` qui crée epingles/<id>.jpg. Ne jamais modifier ni supprimer une épingle déjà publiée (Pinterest la republierait). Une nouvelle image et un nouveau titre pour une page déjà épinglée sont bienvenus.

## Accueil et navigation (depuis décembre 2026)

- L'accueil affiche l'outil « Trouver mon cadeau » (filtres Pour qui / Budget / Univers, combinables, dans script.js : listes POUR, BUD, UNIV), puis « Les occasions du moment » et les 3 derniers guides.
- « Les occasions du moment » (index.html, bloc .otiles) : garder 6 tuiles maximum, tournées vers les fêtes des 8 prochaines semaines. Chaque lundi, retirer une fête passée (ex. Noël après le 25 décembre) et ajouter la suivante (page /idees-cadeaux/<clé>/ ou guide /guides/<clé>/).
- Menu latéral : 4 groupes repliables (<details class="dsec">) : Occasions, Par budget, Pour qui ?, Univers. Une nouvelle rubrique va dans le bon groupe ; les guides restent dans le bloc séparé « Nos guides cadeaux ».

## Mesure d'audience (Umami, sans cookie)

index.html charge https://cloud.umami.is/script.js (website-id 3dc29333-e596-4555-b773-b707fd8bf994) et la politique de sécurité (_headers + balise meta) autorise cloud.umami.is, gateway.umami.is et api-gateway.umami.dev. Ne jamais retirer ni modifier ces lignes. Événements envoyés par script.js : clic-amazon et clic-boutique (produit, page), filtre (groupe, valeur, page), recherche (texte, page), voir-plus (page).
