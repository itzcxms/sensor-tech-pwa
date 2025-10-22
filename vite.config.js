import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
      react(),
    VitePWA({
      // met à jour le SW quand il y a un nouveau build
      registerType: "autoUpdate",
      // ne genere pas de manifest, ca utilise celui dans public/
      manifest:false,
      // fichiers statiques
      includeAssets: [
          "icons/icon-192x192.png",
          "icons/icon-512x512.png",
          "offline.html",
      ],
      // config workbox (cache SW)
      workbox: {
        // fichiers a mettre en cache
        globPatterns: ["**/*.{js, css, html, ico, png, svg"],
        runtimeCaching: [
          {
            // documents - on tnete d'abord le réseau puis le cache (offline)
            urlPattern: ({ request }) => request.destination === "document",
            handler:"NetworkFirst",
            options: {
              cacheName: "pages",
              networkTimeoutSeconds: 5, // on attend 5 sec avant de passer au cache
              expiration: {maxEntries: 20}, // max 20 pages en cache
              cacheableResponse: { statuses: [0,200] } // 200=ok
            }
          },
          {
            // styles - on envoie au cache et updates en arriere plan
            urlPattern: ({ request }) =>
                ["script", "style", "worker"].includes(request.destination),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "assets",
              expiration: { maxEntries: 60 }
            }
          },
          {
            // images - cache d'abord pour la performance
            urlPattern: ({ request }) => request.destination === "image",
            handler: "CacheFirst",
            options: {
              cacheName: "images",
              expiration: { maxEntries: 60, maxAgeSeconds: 60*60*24*30 }
            }
          }
          // api a faire ?
        ],

        // si offline renvoie sur la page offline
        navigateFallback: "/offline.html"
      },

      injectRegister: "auto"

    })
  ],
})
