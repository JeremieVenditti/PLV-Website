# Partage la Vie

Site statique Astro de l’association Partage la Vie. Le contenu de référence est
[`WEBSITE SKELETON.md`](./WEBSITE%20SKELETON.md).

## Développement

Pré-requis : Node.js 22.12 ou plus récent.

```sh
npm install
npm run dev
```

Validation et production :

```sh
npm run check
npm run build
npm run preview
```

Les photos web optimisées vont dans `public/assets/images/` aux chemins exacts listés
dans [`HANDOFF.md`](./HANDOFF.md). Les sources haute résolution vont dans
`assets/images-source/` et sont ignorées par Git.

## Photos et textes des parents

```sh
npm run parents:page                       # refait « Pour les parents/Photos et textes PLV.html »
npm run parents:ranger -- "chemin/du.zip"  # range les photos reçues au bon endroit
```

La page montre chaque emplacement du site, entouré en orange. Les parents y déposent leurs
photos, répondent aux questions, puis envoient le fichier zip créé. `parents:ranger` convertit
les photos, garde une copie de celles remplacées dans `assets/images-source/` et écrit les
réponses dans `Pour les parents/Reçu <date>/Réponses.md`. Rien n’est publié sans `git push`.

`Pour les parents/` est ignoré par Git, car ce dépôt est public. Les questions et les noms des
emplacements se modifient dans `Pour les parents/contenu.mjs`. À lancer sur un Mac.

`parents:page` prépare aussi la version en ligne dans `public/photos-et-textes-…/`. Elle est
chiffrée, et la clé se trouve seulement dans le lien complet (`Pour les parents/Lien.json`).
