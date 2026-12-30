# API HTTP — parcours principaux

Le serveur Express sert l'interface et les routes `/api/` sur le même hôte. Les routes de données demandent un jeton `Authorization: Bearer <jeton>` obtenu par `POST /api/auth/login`. `GET /api/health` est public. Les réponses sont en JSON, sauf les téléchargements et le flux média.

| Parcours | Routes principales | Résultat attendu |
| --- | --- | --- |
| Session | `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/change-password` | Connexion, profil et changement du mot de passe |
| Utilisateurs | `GET/POST /api/admin/users`, `PATCH/DELETE /api/admin/users/:id` | Gestion réservée au rôle `admin` |
| Accueil | `GET /api/home/summary` | Éléments récents et compteurs |
| Workspaces | `GET/POST /api/workspaces`, `GET/PUT/DELETE /api/workspaces/:id`, `POST /api/workspaces/:id/attach`, `POST /api/workspaces/:id/detach` | Regrouper et dissocier des éléments existants |
| Cartes | `GET/POST /api/db/projects`, `GET/PUT/DELETE /api/db/projects/:id`, `PATCH /api/db/projects/:id/archive` | Créer, relire, modifier, archiver et supprimer une carte |
| Nœuds | `POST /api/db/nodes`, `PUT/DELETE /api/db/nodes/:id`, `GET /api/db/search?q=...` | Éditer et rechercher les nœuds |
| Fichiers audio | `GET/POST /api/db/nodes/:nodeId/audio`, `GET /api/db/audio/:id/stream`, `DELETE /api/db/audio/:id` | Attacher, lire et retirer un fichier audio |
| Pipelines | `/api/pipeline/collections`, `/api/pipeline/tasks`, `/api/pipeline/nodes`, `/api/pipeline/edges` | Collections, tâches, étapes et dépendances |
| Diagrammes | `/api/diagram-collections`, `/api/diagrams` | Collections et code Mermaid |
| Navigator | `GET/POST /api/weekly-reports`, `GET /api/weekly-reports/current`, `GET /api/weekly-reports/stats` | Rapport courant et historique |
| Échanges | `GET /api/db/export/:id?format=json`, `GET /api/db/export/:id?format=xml`, `POST /api/db/import-json` | Exporter ou importer une carte |

`POST /api/workspaces/:id/attach` et `/detach` attendent `{ "type": "project" | "diagram_collection" | "pipeline_collection", "itemId": "..." }`. Un pipeline est un graphe de planification ; l'API n'exécute pas les commandes des étapes.

Les tests d'intégration du dépôt source exercent les parcours principaux avec un serveur et une base temporaires. Cette page n'est pas une spécification exhaustive des 118 routes déclarées dans `server.js` ; les routes de fichiers historiques, le découpage de nœuds et certaines fonctions d'agent demandent encore une vérification dédiée. Voir [État des vérifications](TESTING.md).
