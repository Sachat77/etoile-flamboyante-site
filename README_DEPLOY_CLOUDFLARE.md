# Éditions de l’Étoile Flamboyante — Site V1.1

## Déploiement Cloudflare Pages — Direct Upload

1. Décompresser `etoile_flamboyante_site_v1_1_cloudflare.zip`.
2. Dans Cloudflare Pages, créer un projet par **Direct Upload**.
3. Déposer le contenu du dossier.
4. Aucun build n’est nécessaire pour cette V1.1.
5. Le point d’entrée est `index.html`.

## Ce qui a été intégré

- Hero illustré sur l’accueil
- Logo horizontal V1
- Emblème principal V1
- Planche du kit visuel V1
- Planche des séparateurs ornementaux
- Mise à jour des pages fixes pour refléter la structure du brand

## Structure principale

- `index.html` — accueil
- `catalogue.html` — catalogue V1
- `maison.html` — mission / méthode / kit visuel
- `contact.html` — formulaire visuel V1
- `404.html` — page introuvable
- `assets/brand-*.png` — assets visuels V1
- `assets/site.css` — styles mis à jour
- `assets/app.js` — menu mobile + année
- `assets/etoile-flamboyante-mark.svg` — favicon / petit symbole

## Important

Cette V1.1 utilise le CDN Tailwind pour rester directement uploadable sans étape de build.
Le formulaire de contact est actuellement une interface front-end. Il ne transmet pas encore de message.
