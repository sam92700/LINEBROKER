# LINEBROKER — Web + PWA

## Déploiement Cloudflare Pages
1. Importer le contenu de ce dossier dans un dépôt GitHub (le dossier `www` et le dossier `functions` doivent rester à la racine du dépôt).
2. Dans Cloudflare > Workers & Pages, créer un projet Pages et le relier au dépôt GitHub.
3. Paramètres de build : branche `main`, commande `exit 0`, dossier de sortie `www`.
4. Créer une base D1 nommée `linebroker-scores`, puis exécuter `schema.sql` dans sa console.
5. Dans le projet Pages, ajouter une liaison D1 nommée `DB` vers `linebroker-scores`, en production et en prévisualisation si nécessaire.
6. Relancer le déploiement.

## Installation sur téléphone
- iPhone/iPad : ouvrir l'adresse HTTPS du site dans Safari > bouton Partager > Sur l'écran d'accueil > Ajouter.
- Android : ouvrir l'adresse dans Chrome > menu ⋮ > Installer l'application (ou Ajouter à l'écran d'accueil).

Le manifeste et le service worker permettent l'installation PWA et mettent en cache les fichiers du jeu. L'API `/api/scores` reste en ligne : le classement nécessite une connexion Internet.

## Capacitor (application native ultérieure)
Le projet contient aussi une configuration Capacitor, mais la compilation iOS/Android native reste à effectuer séparément.

## Limites à traiter avant ouverture publique
Les scores envoyés par le navigateur ne sont pas protégés contre la triche. Les pseudos sont publics. Aucun système de publicité ni d'achat n'est intégré.
