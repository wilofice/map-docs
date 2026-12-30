import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'fr-FR',
  title: 'Modular Mind Map',
  description: 'Documentation de Modular Mind Map',
  base: '/map-docs/',
  srcExclude: ['README.md', 'docs/**'],
  head: [['meta', { name: 'theme-color', content: '#f7f9fc' }]],
  themeConfig: {
    siteTitle: 'Modular Mind Map',
    nav: [
      { text: 'Découvrir', link: '/' },
      { text: 'Installer', link: '/INSTALL' },
      { text: 'Guide', link: '/USER_GUIDE' },
      { text: 'Référence', link: '/API' },
      { text: 'Audit', link: '/AUDIT' }
    ],
    sidebar: [
      {
        text: 'Démarrer',
        items: [
          { text: 'Présentation', link: '/' },
          { text: 'Fonctionnalités', link: '/FEATURES' },
          { text: 'Installation locale', link: '/INSTALL' }
        ]
      },
      {
        text: 'Utiliser',
        items: [{ text: 'Guide utilisateur', link: '/USER_GUIDE' }]
      },
      {
        text: 'Référence',
        items: [
          { text: 'API HTTP', link: '/API' },
          { text: 'Connexion MCP', link: '/MCP' }
        ]
      },
      {
        text: 'Qualité',
        items: [
          { text: 'Tests et limites', link: '/TESTING' },
          { text: 'Audit fonctionnel', link: '/AUDIT' }
        ]
      }
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Rechercher',
                buttonAriaLabel: 'Rechercher dans la documentation'
              },
              modal: {
                displayDetails: 'Afficher les détails',
                resetButtonTitle: 'Effacer la recherche',
                backButtonTitle: 'Fermer la recherche',
                noResultsText: 'Aucun résultat',
                footer: {
                  selectText: 'Sélectionner',
                  selectKeyAriaLabel: 'Entrée',
                  navigateText: 'Naviguer',
                  navigateUpKeyAriaLabel: 'Flèche haut',
                  navigateDownKeyAriaLabel: 'Flèche bas',
                  closeText: 'Fermer',
                  closeKeyAriaLabel: 'Échap'
                }
              }
            }
          }
        }
      }
    },
    outline: { label: 'Sur cette page' },
    docFooter: { prev: 'Précédent', next: 'Suivant' },
    returnToTopLabel: 'Retour en haut',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Apparence'
  }
})
