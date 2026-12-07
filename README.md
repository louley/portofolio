# Portfolio — Amadou Sekou Halidou

Portfolio personnel bilingue (français / anglais) : biographie, projets, compétences et contact.

Réalisé avec React, TypeScript, Vite et Tailwind CSS.

## Lancer le site en local

Prérequis : [Node.js](https://nodejs.org/) 20 ou plus récent.

```bash
npm install
npm run dev
```

Le site est alors disponible sur http://localhost:3000.

## Compiler pour la mise en ligne

```bash
npm run build
```

Le site compilé se trouve dans le dossier `dist/`. Il fonctionne depuis n'importe quel dossier :
il suffit de copier le contenu de `dist/` sur l'hébergement (ou de l'ouvrir via Laragon,
par exemple `http://localhost/<nom-du-dossier>/dist/`).

## Modifier le contenu

Tous les textes (en français et en anglais) se trouvent dans `src/App.tsx`, dans l'objet `TRANSLATIONS`.
La liste des compétences se trouve dans le tableau `SKILLS` du même fichier.
