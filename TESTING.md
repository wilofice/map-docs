# État des vérifications

Les suites existantes se répartissent en trois catégories : tests SQLite sur bases temporaires, tests d'interface Playwright avec API simulée et tests HTTP avec serveur réel sur une base temporaire. Un build réussi vérifie la compilation ; il ne valide pas tous les parcours de l'application.

Pour un essai d'intégration local :

```bash
npm run test:db
npm run test:server
npm run test:browser
npm test
```

`test:browser` compile le frontend puis exerce connexion, workspace, carte, pipeline et diagramme dans Chromium contre le vrai serveur et une base temporaire. `npm test` inclut ce scénario et les tests navigateur à API simulée. Installer Chromium pour Playwright si nécessaire avec `npx playwright install chromium`.

Avant de qualifier une version de « vérifiée fonctionnellement », parcourir aussi l'interface reliée à l'API réelle sur une installation neuve, redémarrer le serveur et contrôler la persistance. Vérifier séparément les médias, les imports/exports, les thèmes, le clavier, MCP et une restauration sur une autre machine. Les résultats détaillés et les lacunes sont tenus dans `docs/FUNCTIONAL_AUDIT.md` du dépôt de l'application.
