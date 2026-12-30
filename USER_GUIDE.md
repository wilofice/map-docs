# Guide utilisateur

## Se connecter et créer un espace

Ouvrir l'adresse locale donnée par la personne qui a installé l'application. Se connecter avec le compte créé pendant l'installation. La page **Workspaces** sert à regrouper les travaux ; **+ Nouveau workspace** crée un espace nommé. Un workspace peut ensuite contenir des liens vers des cartes, des collections de diagrammes et des collections de pipelines.

Un lien retiré d'un workspace ne supprime pas la carte ou la collection d'origine. Supprimer l'objet dans son outil est une action distincte.

## Créer une carte

Depuis **Cartes** ou un workspace, créer une carte et saisir son nom. La carte commence avec un nœud central. Sélectionner un nœud pour ouvrir son panneau de détail. Une description, un statut, une priorité et une commande peuvent préciser le travail associé. Les nœuds peuvent être organisés en hiérarchie. Une carte se retrouve dans sa collection ; après rechargement du canvas, rouvrir explicitement la collection puis la carte.

Un enregistrement audio peut être attaché à un nœud et relu depuis son panneau. Si l'audio manque après un déplacement de l'installation, vérifier que le dossier `uploads/` a été copié avec la base.

## Planifier avec un pipeline

Ouvrir **Pipelines**, créer une tâche, puis ajouter des étapes avec **+ Step**. Les flèches entre étapes montrent la direction des dépendances. Le panneau d'étape permet de renseigner la description, le statut, une commande et une image. Une commande inscrite ici reste une note de planification : elle n'est pas exécutée automatiquement. Les étapes, leurs états et leurs connexions sont conservés dans la base.

## Éditer un diagramme

Ouvrir **Diagrammes** et choisir un modèle Mermaid, par exemple **Flowchart**. Le panneau **Code** contient le texte du diagramme ; l'aperçu se met à jour après une courte attente. Attendre l'indication **Sauvegardé** avant de quitter ou de recharger la page. Une erreur de syntaxe peut être corrigée dans le même éditeur. Les boutons **SVG** et **PNG** exportent le rendu.

## Thème, compte et données

Le choix clair/sombre est partagé par les outils. Le menu du compte permet de changer le mot de passe ou de se déconnecter. Le compte administrateur peut gérer les autres utilisateurs par l'API d'administration ; les routes actuelles ne présentent pas de page d'administration dédiée.

Pour déplacer une installation locale, arrêter le serveur, copier la base SQLite et le dossier des fichiers téléversés, puis restaurer les deux avant le démarrage suivant. Voir [Installation locale](INSTALL.md).
