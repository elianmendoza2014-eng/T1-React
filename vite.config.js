import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,jsx,css,html,ico,png,svg,jpg,webp,woff,woff2}']
      },
      includeAssets: ['Logo-Sena-192.png', 'Logo-Sena-512.png'],
      manifest: {
        name: 'Gaming Zone - T1 React Bootstrap',
        short_name: 'GamingZone',
        description: 'Catálogo de equipos gamer desarrollado con React y Bootstrap',
        scope: '/',
        start_url: '/',
        display: 'standalone',
        theme_color: '#212529',
        background_color: '#f8f9fa',
        screenshots: [
          {
            src: 'PWA-img.jpg',
            sizes: '1200x581',
            type: 'image/jpeg',
            form_factor: 'narrow'
          },
          {
            src: 'PWA-img.jpg',
            sizes: '1200x581',
            type: 'image/jpeg',
            form_factor: 'wide'
          }
        ],
        icons: [
          {
            src: 'Logo-Sena-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'Logo-Sena-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
