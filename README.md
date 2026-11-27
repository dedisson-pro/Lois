# LOÏS · site de Kouakou Adeba Loïs

Site bilingue (français / anglais) de **Kouakou Adeba Loïs**, basée à Abidjan : voix-off, création de contenu, traduction, formation en anglais et art oratoire, maîtresse de cérémonie.

Le site reprend à l'identique la maquette v4 validée (palette brun, sable, corail et or, mur du studio en fond, les deux points du « Ï » qui s'échangent).

## Pages

| Page | Français | English |
| --- | --- | --- |
| Accueil | `/` | `/en/` |
| Voix-off | `/voix-off/` | `/en/voice-over/` |
| Création de contenu | `/creation-de-contenu/` | `/en/content-creation/` |
| Traduction | `/traduction/` | `/en/translation/` |
| Anglais & art oratoire | `/anglais-et-art-oratoire/` | `/en/english-and-public-speaking/` |
| Maîtresse de cérémonie | `/maitresse-de-ceremonie/` | `/en/master-of-ceremonies/` |

Le bouton FR / EN ouvre la même page dans l'autre langue, au même endroit.

## Modifier le contenu

Tous les textes sont rangés par langue, côte à côte (`fr` / `en`) :

- `src/data/home.ts` : page d'accueil (rôles qui défilent, réalisations, à propos, chiffres, citation, formulaire).
- `src/data/services.ts` : les cinq pages de service (titres, exemples, prestations, déroulé).
- `src/data/site.ts` : email, réseaux sociaux, adresses des pages, menu.
- Photos : `src/assets/img/` (converties automatiquement en WebP de plusieurs tailles).
- Vidéos et démos audio : `public/media/`, affiches des vidéos : `public/img/`.
- CV téléchargeable : `public/cv-kouakou-adeba-lois.pdf` (les numéros de téléphone ont été retirés de cette version publique).
- Styles : `src/styles/global.css`. Comportements (rideau, lecteurs, formulaire…) : `src/scripts/site.ts`.

## Formulaire de contact

Le formulaire prépare un email complet (service choisi, date, nom, message) et ouvre la messagerie du visiteur vers `Loisgracekouakou@gmail.com`. Il n'y a pas de serveur à gérer. Depuis une page de service, le bouton de réservation ouvre le formulaire avec ce service déjà coché.

## Travailler en local

Il faut Node.js 22.23.4 ou plus récent.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # génère le site dans dist/
npm run preview  # sert dist/ en local
```

## Mise en ligne

Le dépôt est relié à Vercel : chaque `push` sur `main` met le site à jour automatiquement. L'adresse du site (balises canoniques, plan du site, image de partage) suit le domaine de production Vercel, y compris un futur nom de domaine personnalisé.

## En attente

- Chiffres réels, logos des partenaires et vrais témoignages (le bloc témoignage n'affiche que la citation pour l'instant).
- La vidéo MP4 du reel Facebook, pour la lire directement sur le site.
