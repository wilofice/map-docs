# Connecter un client MCP

Le serveur MCP est un processus local en entrée/sortie standard, lancé par `mcp.mjs`. Il expose des outils pour les cartes, pipelines, diagrammes, workspaces et rapports. Il lit la base choisie par `MAP_DB_PATH`, comme le serveur HTTP ; utiliser le **même chemin absolu** dans les deux processus pour travailler sur les mêmes données.

Exemple générique de configuration pour un client compatible MCP :

```json
{
  "mcpServers": {
    "mindmap": {
      "command": "node",
      "args": ["/chemin/absolu/vers/map/mcp.mjs"],
      "env": {
        "MAP_DB_PATH": "/chemin/absolu/vers/map/data/mind_maps.db",
        "TURSO_DATABASE_URL": "",
        "TURSO_AUTH_TOKEN": ""
      }
    }
  }
}
```

Adapter les chemins au système et au client. Le dossier parent de la base doit exister. Une connexion MCP locale fonctionne sans Turso. Les outils sont découverts par le client via `listTools` ; on peut notamment utiliser `list_projects`, `get_project_context`, `create_project`, `create_node`, `list_pipeline_tasks`, `list_diagrams` et `list_workspaces`.

Le test d'intégration du dépôt source lance un vrai client MCP, découvre les outils, crée une carte puis vérifie qu'elle existe dans la base SQLite configurée. Les 34 outils ne sont pas tous validés individuellement ; voir [État des vérifications](TESTING.md).
