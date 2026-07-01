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
