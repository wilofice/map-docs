# Modular Mind Map — documentation

Modular Mind Map sert à organiser des idées et du travail sous plusieurs vues : cartes de nœuds, pipelines visuels, diagrammes Mermaid et workspaces. Les étapes d'un pipeline représentent des dépendances et un état de progression ; elles ne lancent pas automatiquement les commandes inscrites dans les nœuds.

## Lire la documentation

- [Fonctions et parcours](FEATURES.md)
- [Guide utilisateur](USER_GUIDE.md)
- [Installation locale](INSTALL.md)
- [API HTTP](API.md)
- [Connexion MCP](MCP.md)
- [Tests et limites de validation](TESTING.md)
- [Registre de l'audit fonctionnel](AUDIT.md)

La version locale utilise SQLite. Turso est optionnel pour une synchronisation configurée séparément. La documentation décrit le comportement présent dans le code ; le registre d'audit précise ce qui a été réellement exercé par des tests d'intégration.

## Site de documentation local

Le contenu Markdown de ce dépôt est rendu avec VitePress. Pour ouvrir le site sur cette machine :

```bash
npm ci
npm run docs:dev
```

Pour vérifier la version statique avant publication :

```bash
npm run docs:build
npm run docs:preview
```

La configuration utilise `/map-docs/` comme chemin de base pour une future publication sous GitHub Pages. Aucun dépôt distant n'est configuré pour le moment.
