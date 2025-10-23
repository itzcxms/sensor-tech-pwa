# SensorTech PWA

Cette application est une **Progressive Web App (PWA)** conçue avec React et Vite. Son objectif est de surveiller et d'afficher l'état de capteurs IoT, spécifiquement des "sondes" et des "toilettes" connectées, en interrogeant une API distante.

L'application est conçue pour être performante, installable et fonctionner hors-ligne grâce à un Service Worker.

## Technologies Principales

* **Framework :** React 19.1.1
* **Build Tool :** Vite 7.1.7
* **Routing :** `react-router-dom` 7.9.4 (pour la navigation entre les pages)
* **Requêtes HTTP :** `axios` 1.12.2 (configuré dans `src/api/sensors.js`)
* **PWA :** `vite-plugin-pwa` 1.1.0

## Fonctionnalités

* **Tableau de bord :** La page d'accueil affiche deux listes distinctes pour les "Sondes" et les "Toilettes", avec un résumé de leur état (hauteur, état d'occupation, niveau de batterie).
* **Vue Détaillée :** Chaque appareil est cliquable et mène à une page de détails affichant toutes les informations remontées par l'API pour cet appareil.
* **Responsive Design :** L'interface utilise CSS Grid Layout pour s'adapter à différentes tailles d'écran.
* **Thème Sombre/Clair :** L'application respecte les préférences système de l'utilisateur (`prefers-color-scheme`) pour le thème d'affichage.

## Fonctionnalités PWA (Progressive Web App)

Le projet est configuré comme une PWA via `vite-plugin-pwa`.

* **Installable :** L'application inclut un `manifest.json` permettant de l'ajouter à l'écran d'accueil sur mobile et bureau.
* **Support Hors-ligne :** Un Service Worker est généré par Workbox pour mettre en cache les ressources de l'application.
* **Stratégies de Cache :**
    * **Pages (Documents) :** `NetworkFirst`. Tente de récupérer la version réseau en premier, et utilise le cache si hors-ligne.
    * **Assets (JS, CSS) :** `StaleWhileRevalidate`. Sert les assets depuis le cache pour un chargement instantané, tout en les mettant à jour en arrière-plan.
    * **Images :** `CacheFirst`. Les images sont servies depuis le cache.
* **Fallback Hors-ligne :** Si l'utilisateur est hors-ligne et tente d'accéder à une page non cachée, il est redirigé vers `offline.html`.
* **Mise à jour automatique :** Le Service Worker est configuré pour se mettre à jour automatiquement dès qu'une nouvelle version est détectée (`registerType: "autoUpdate"`).

## Installation et Démarrage

1.  **Clonez le dépôt :**

    ```bash
    git clone [URL_DU_DEPOT]
    cd sensor-tech-pwa
    ```

2.  **Installez les dépendances :**

    ```bash
    npm install
    ```

3.  **Configurez l'API :**
    Créez un fichier `.env.local` à la racine du projet en copiant le modèle `.env.example`.

    ```.env
    VITE_API_URL=https://iot.olasserre.dev-campus.fr
    ```

    *Note : L'URL de l'API est configurée dans `src/api/sensors.js`.*

4.  **Lancez le serveur de développement :**

    ```bash
    npm run dev
    ```

## Scripts Disponibles

* `npm run dev` : Lance le serveur de développement Vite.
* `npm run build` : Construit l'application pour la production (génère le dossier `dist` et le Service Worker).
* `npm run lint` : Lance ESLint pour vérifier la qualité du code.
* `npm run preview` : Lance un serveur local pour prévisualiser le build de production.