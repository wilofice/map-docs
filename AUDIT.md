# Audit fonctionnel — registre de preuves

État initial au 30 décembre 2026, branche `product/ui-foundation`. L'inventaire provient des 12 routes de `frontend/src/App.tsx`, des 118 déclarations `app.get/post/put/patch/delete` de `server.js`, des routes de `backend/auth-routes.js` et des 34 outils de `mcp.mjs`. Ces comptes décrivent la surface du code, **pas** le nombre de fonctions validées.

## Comment lire le registre

- **Code** : fonction présente dans les sources, sans preuve d'exécution.
- **UI simulée** : test Playwright qui intercepte `/api/**` ; il vérifie l'interface mais pas la liaison au serveur.
- **SQLite** : test de persistance sur base temporaire, sans HTTP.
- **HTTP réel** : requête vers `server.js` et SQLite temporaires, Turso désactivé.
- **Navigateur réel** : interface compilée, serveur réel et base temporaire, sans interception de l'API.

« À valider » signifie qu'une partie du parcours n'a pas encore de preuve intégrée. « Validé » doit nommer précisément le scénario vérifié ; ce mot ne s'étend jamais automatiquement aux fonctions voisines.

| Domaine / capacité observée | Preuve au départ | État et contrôle manquant |
| --- | --- | --- |
| Installation locale, base SQLite choisie, premier compte | HTTP réel `backend/tests/local-server.test.cjs` ; navigateur réel `browser-integration.test.cjs` ; installation depuis archive propre | Connexion et parcours initial sur application compilée vérifiés ; autres écrans et macOS à valider |
| Connexion, déconnexion, restauration de session, changement de mot de passe | HTTP réel `functional-api.test.cjs` ; navigateur réel `browser-integration.test.cjs` | Connexion, changement de mot de passe et ancien profil restauré validés ; déconnexion et révocation de l'ancien jeton après changement à valider |
| Administration multi-utilisateur et rôles | HTTP réel `functional-api.test.cjs` : création, accès refusé au compte standard, renommage et suppression | API validée pour ce parcours ; aucune page d'administration dédiée dans les routes React |
| Accueil et statistiques | HTTP réel `functional-api.test.cjs` : compteurs après créations ; navigateur réel `browser-integration.test.cjs` : accueil chargé | Compteurs après archivage à valider |
| Workspaces, rattachement et retrait | UI simulée `workspace-navigation.spec.ts`, SQLite `workspace-links.test.cjs`, HTTP réel `local-server.test.cjs` et `functional-api.test.cjs`, navigateur réel `browser-integration.test.cjs` | Création et rechargement du workspace vérifiés en navigateur ; rattachements HTTP vérifiés ; navigation des liens à valider |
| Cartes, collections et nœud central | UI simulée `first-journeys.spec.ts`, SQLite `project-persistence.test.cjs`, HTTP réel `functional-api.test.cjs`, navigateur réel `browser-integration.test.cjs` | Création et réouverture d'une carte vérifiées en navigateur ; affectation à une collection vérifiée en HTTP ; fonctions avancées à valider |
| Nœuds enrichis : description, statut, priorité, commande, édition et reprise après erreur | UI simulée `node-editing.spec.ts`, SQLite `project-persistence.test.cjs`, HTTP réel `functional-api.test.cjs` | Modification et persistance HTTP validées ; reprise après erreur sur serveur réel à valider |
| Organisation de carte : déplacement, ordre, focus, disposition, verrouillage, scission | Code `MindMapFlow`, `App`, routes `/api/db/nodes` | À valider dans l'interface ; pas de preuve complète |
| Recherche, activité, archivage et export de carte | HTTP réel `functional-api.test.cjs` : recherche, activité, archivage, exports JSON et XML | Interface et contenu complet des exports à valider |
| Import XML/JSON, fichiers et répertoire de travail | HTTP réel `functional-api.test.cjs` : import JSON avec un nœud ; code routes `/api/files`, `/load`, `/save`, `/convert` | Import JSON simple validé ; variantes, XML et fichiers de travail à valider avec fichiers confinés |
| Audio des nœuds : envoi, liste, lecture, suppression | UI simulée `node-audio.spec.ts`, SQLite `audio-persistence.test.cjs`, HTTP réel `functional-api.test.cjs` | Octets réels envoyés, relus après redémarrage puis supprimés dans un dossier temporaire ; microphone navigateur à valider |
| Vue graphe : disposition et positions | HTTP réel `functional-api.test.cjs` : disposition enregistrée et relue, positions envoyées ; navigateur réel `browser-integration.test.cjs` : écran chargé | Relecture des positions et manipulation du graphe à valider |
| Pipelines visuels : collections, tâches, étapes, dépendances, progression | UI simulée `pipeline-journey.spec.ts`, SQLite `pipeline-persistence.test.cjs`, HTTP réel `functional-api.test.cjs`, navigateur réel `browser-integration.test.cjs` | Tâche, deux étapes et dépendance vérifiées en navigateur après rechargement ; autres types et états à valider |
| Images d'étapes pipeline | HTTP réel `functional-api.test.cjs` | Envoi, URL et relecture des octets après redémarrage validés. `image_url` n'était pas enregistré : écart reproduit puis corrigé. Aperçu navigateur à valider |
| Diagrammes Mermaid : modèles, code, erreur, export SVG/PNG | UI simulée `diagram-journey.spec.ts`, `diagram-templates.spec.ts`, SQLite `diagram-persistence.test.cjs`, HTTP réel `local-server.test.cjs` et `functional-api.test.cjs`, navigateur réel `browser-integration.test.cjs` | Modèle, aperçu, sauvegarde automatique et réouverture vérifiés en navigateur ; erreur et export réels à valider |
| Archives de pipelines et diagrammes | HTTP réel `functional-api.test.cjs` | Disparition de la liste active et restauration validées ; interface à valider |
| Navigator hebdomadaire : génération, saisie, historique | HTTP réel `functional-api.test.cjs` : rapport créé, liste et relecture après redémarrage ; navigateur réel `browser-integration.test.cjs` : écran vide chargé | Calculs et saisie par l'interface à valider |
| MCP : lecture et écriture des 34 outils | Code `mcp.mjs`, tests `mcp-db-path.test.cjs` et `mcp-protocol.test.cjs` | Vrai client stdio : découverte, `list_projects`, `create_project` et lecture SQLite commune validés ; autres outils à valider |
| Thèmes clair/sombre et navigation clavier | UI simulée `theme-consistency.spec.ts`, `theme-visual.spec.ts` et autres ; navigateur réel `browser-integration.test.cjs` | Bascule du pipeline conservée sur Workspaces en navigateur réel ; revue de chaque écran et navigation clavier à poursuivre |
| Sauvegarde/restauration vers une autre machine | Guide `LOCAL_INSTALL.md` | À valider en copiant base et `uploads/`, puis en rouvrant sur une installation distincte |

## Risques fonctionnels relevés par lecture du code

1. **Écart MCP/API corrigé** : `mcp.mjs` utilisait `./mind_maps.db` même lorsque `MAP_DB_PATH` était défini. Un test en répertoire temporaire a reproduit la divergence, puis vérifié le chemin commun après correction. Le test de protocole exerce trois outils avec un vrai client ; les autres restent à couvrir.
2. **Les fichiers audio et images ne suivent pas la base SQLite.** Le dossier historique est `uploads/` dans la racine du dépôt ; `MAP_UPLOADS_PATH` permet maintenant d'en choisir un autre pour les tests ou une installation distincte. Un déplacement qui ne transporte que SQLite laisse les métadonnées sans fichier.
3. **La couverture navigateur existante simule l'API.** Les 29 tests indiquent des comportements d'interface, pas une preuve de bout en bout avec le serveur.
4. **La documentation MCP actuelle contient des chemins et adresses propres à une machine.** Les pages destinées à un dépôt public doivent utiliser des variables et exemples neutres.
5. **Supprimer l'image d'une étape efface son URL en base mais laisse le fichier téléversé sur disque.** Le test HTTP vérifie l'URL retirée ; le nettoyage des fichiers orphelins reste à concevoir et à valider.
6. **Nom du compte après connexion corrigé** : l'API renvoyait `displayName` et l'interface lisait `display_name`. Un test navigateur réel a reproduit le nom absent ; la réponse fournit désormais les deux champs et le stockage local migre les sessions antérieures. Le test vérifie les deux chemins.

## Protocole d'essai manuel à conserver

Sur une installation neuve et isolée : créer un compte, parcourir chaque route de l'interface, créer/modifier/supprimer un élément de chaque famille, provoquer une erreur récupérable, redémarrer puis relire les éléments. Vérifier les thèmes, une fenêtre étroite et le clavier. Pour tout résultat, inscrire la date, le système, la version du commit, le scénario, le résultat et les étapes de reproduction. Répéter les parcours essentiels sur macOS ; le présent registre ne prétend pas que cet essai a déjà été fait.

## Vérification de cette tranche

Sur Windows et Node.js 24, `npm test` a terminé avec 13 tests SQLite/MCP, 10 tests HTTP, 1 parcours Chromium relié à l'API réelle et 29 tests navigateur à API simulée ; le build frontend a réussi. Le lint ciblé `frontend/src/store/authStore.ts` passe. Le lint global `npm run lint --workspace frontend` échoue encore avec 8 erreurs dans des composants existants ; ce résultat est distinct des parcours fonctionnels validés. Aucun essai macOS ni restauration sur une autre machine n'a été exécuté dans cette tranche.
