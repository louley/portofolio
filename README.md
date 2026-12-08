# Portfolio — Amadou Sekou Halidou

**Site en ligne : https://louley.github.io/portofolio/**

Portfolio personnel bilingue (français / anglais) : présentation, parcours, projets, compétences et contact.

Réalisé avec React, TypeScript, Vite, Tailwind CSS et Motion.

## Lancer le site en local

Prérequis : [Node.js](https://nodejs.org/) 20 ou plus récent.

```bash
npm install
npm run dev
```

Le site est alors disponible sur http://localhost:3000.

## Mise en ligne

La mise en ligne est automatique : à chaque envoi (`git push`) sur la branche `main`,
GitHub Actions compile le site et le publie sur la branche `gh-pages`, servie par GitHub Pages.
Le suivi des déploiements se trouve dans l'onglet **Actions** du dépôt.

Pour compiler manuellement :

```bash
npm run build
```

Le site compilé se trouve dans le dossier `dist/` et fonctionne depuis n'importe quel dossier.

## Modifier le contenu

Tous les textes (en français et en anglais) se trouvent dans `src/App.tsx`, dans l'objet `TRANSLATIONS`.
Les compétences, le parcours et les projets se trouvent dans les tableaux `SKILLS`, `EDUCATION`
et `REPO_PROJECTS` du même fichier.
