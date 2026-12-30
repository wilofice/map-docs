# Fonctions et parcours

## Commencer

Après connexion, **Workspaces** est le point d'entrée. Un workspace regroupe des cartes et des collections de diagrammes ou de pipelines. Un rattachement organise un élément existant : retirer ce lien ne supprime pas l'élément dans son outil d'origine.

## Cartes

Une carte contient des nœuds hiérarchiques. Un nœud peut porter une description, un statut, une priorité, une commande et des fichiers audio. Les collections aident à ranger les cartes. La vue graphe propose une représentation et une disposition différentes des mêmes nœuds. Les commandes sont du contenu de planification : l'application ne les exécute pas à la création d'un nœud.

## Pipelines visuels

Une tâche pipeline contient des étapes reliées par des dépendances orientées. Chaque étape peut recevoir un statut, une description, une commande et une image. La progression résume l'état des étapes. Ce parcours sert à **visualiser** et à suivre un travail ; ce n'est pas un moteur d'automatisation.

## Diagrammes

Le studio Mermaid propose des modèles, l'édition du code source, un aperçu et les exports SVG et PNG. Les diagrammes peuvent être rangés dans des collections, puis ces collections rattachées à un workspace.

## Autres espaces

L'accueil résume l'activité. Le Navigator hebdomadaire rassemble des indicateurs et rapports de suivi. Un serveur MCP expose des outils de lecture et d'édition aux clients compatibles ; sa configuration est distincte de l'interface web.

## Stockage

La base SQLite conserve les structures et métadonnées. Les fichiers audio et images sont conservés dans `uploads/` et doivent accompagner la base lors d'une sauvegarde ou d'un déplacement. Les comptes ont des rôles `admin` ou `user` ; la création du premier compte est une étape d'installation.
