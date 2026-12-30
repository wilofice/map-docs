# Site de documentation — conception validée

## But

Transformer les huit pages Markdown existantes en un site de documentation en français, lisible sur ordinateur et mobile, sans modifier le contenu fonctionnel de l'application.

## Structure

- VitePress génère un site statique à partir des fichiers Markdown de ce dépôt.
- Une page d'accueil `index.md` explique le produit et oriente vers l'installation, le guide utilisateur et l'audit.
- Une barre supérieure et un menu latéral regroupent démarrage, utilisation et référence.
- La recherche locale, les thèmes clair/sombre et la navigation clavier reposent sur les fonctions natives de VitePress.
- Une feuille CSS courte donne une identité sobre et cohérente. Le texte et les liens gardent des contrastes lisibles dans les deux thèmes.

## Publication et stockage

Le dépôt Git reste local pour le moment. La configuration utilise le chemin `/map-docs/` afin de préparer une future publication sous GitHub Pages. Google Drive conserve une copie consultable du contenu, sans servir le site web.

## Vérification

Construire le site localement. Vérifier les liens et la présence des pages principales dans la sortie générée. Examiner la page d'accueil et une page interne en thèmes clair et sombre sur une largeur de bureau et une largeur mobile. Ne publier aucun secret ni chemin personnel.
