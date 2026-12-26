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

## L’espace des parents

Une page à une adresse cachée, `/photos-et-textes-…/`, où Papa et Maman changent les textes, laissent des messages et déposent photos et vidéos. Jérémie y voit tout et peut répondre.

```sh
npm run parents:page                      # refait la page après un changement du site (sur un Mac)
npm run parents:recevoir                  # va chercher ce qu’ils ont mis en ligne
npm run parents:recevoir -- "fichier.zip" # ou un zip téléchargé depuis l’espace
```

`parents:recevoir` ne traite que les nouveautés : il place les photos (WebP, anciennes gardées dans `assets/images-source/`) et écrit le reste dans `Pour les parents/Reçu <date>/Réponses.md`. Les textes se changent ensuite à la main. Rien n’est publié sans `git push`.

- Les tâches et les questions se modifient dans `Pour les parents/contenu.mjs`. Ce dossier est ignoré par Git, car le dépôt est public. `Lien.json` y contient les liens complets et la clé : sans elle, ni la page ni les réponses ne sont lisibles.
- Tout est chiffré dans le navigateur avant l’envoi. `api/espace.js` range les fichiers dans un Vercel Blob privé (`plv-espace-parents`, relié au projet par `BLOB_STORE_ID`, sans mot de passe). Sans ce rangement, la page garde tout sur l’appareil et propose le zip.
- Avec `npm run dev`, les essais vont dans `Pour les parents/essai/`.

## Commentaires sur les pages

Avec `npm run dev`, le bouton « Comment » en bas à droite permet de cliquer sur un élément et d’y laisser une note. Les notes vont dans `Pour les parents/Commentaires.json` (hors Git). Rien de cela n’est présent dans le site construit.
