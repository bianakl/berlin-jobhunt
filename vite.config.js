import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import berlinMarket from './src/config/markets/berlin.js';
import usMarket from './src/config/markets/us.js';

export default defineConfig(({ mode }) => {
  // loadEnv reads .env / .env.local / .env.[mode] the same way the client's
  // import.meta.env does (process.env still wins, e.g. on Vercel), so the PWA
  // manifest and the app always agree on the market.
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const market = (env.VITE_MARKET || 'berlin').toLowerCase() === 'us' ? usMarket : berlinMarket;

  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: false,
        includeAssets: ['scout-icon.svg', 'apple-touch-icon.png'],
        manifest: {
          name: market.brandName,
          short_name: market.shortName,
          description: market.pwaDescription,
          theme_color: '#0d9488',
          background_color: '#0a1f1e',
          display: 'standalone',
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          icons: [
            { src: '/icons/icon-72x72.png',   sizes: '72x72',   type: 'image/png' },
            { src: '/icons/icon-96x96.png',   sizes: '96x96',   type: 'image/png' },
            { src: '/icons/icon-128x128.png', sizes: '128x128', type: 'image/png' },
            { src: '/icons/icon-144x144.png', sizes: '144x144', type: 'image/png' },
            { src: '/icons/icon-152x152.png', sizes: '152x152', type: 'image/png' },
            { src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
            { src: '/icons/icon-384x384.png', sizes: '384x384', type: 'image/png' },
            { src: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: { cacheName: 'google-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: { cacheName: 'google-fonts-static', expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 } },
            },
          ],
        },
      }),
    ],
  };
});
