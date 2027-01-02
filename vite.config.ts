import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const pwaRegisterStubPath = decodeURIComponent(
  new URL('./src/test/pwaRegisterStub.ts', import.meta.url).pathname,
).replace(/^\/([A-Za-z]:\/)/, '$1');

export default defineConfig(({ mode }) => {
  const isTest = mode === 'test';
  const basePath = mode === 'production' ? '/chronos/' : '/';

  return {
    base: basePath,
    resolve: isTest
      ? {
          alias: {
            'virtual:pwa-register': pwaRegisterStubPath,
          },
        }
      : undefined,
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor-react',
                test: /[\\/]node_modules[\\/](?:react|react-dom|react-router|scheduler)[\\/]/,
                priority: 30,
              },
              {
                name: 'vendor-motion',
                test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
                priority: 20,
              },
              {
                name: 'vendor-icons',
                test: /[\\/]node_modules[\\/]lucide-react[\\/]/,
                priority: 20,
              },
              {
                name: 'chronos-data-early',
                test: /[\\/]src[\\/]data[\\/]lessons[\\/](?:lascaux|neolith|goebekli|mesopotam|aegypten|athen|alexander|rom|caesar|pompeji|karl|wikinger|hochmittelalter|pest)/,
                priority: 15,
              },
              {
                name: 'chronos-data-modern',
                test: /[\\/]src[\\/]data[\\/]lessons[\\/]/,
                priority: 12,
              },
              {
                name: 'chronos-data-meta',
                test: /[\\/]src[\\/]data[\\/]/,
                priority: 10,
              },
            ],
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      ...(isTest
        ? []
        : [
            VitePWA({
              registerType: 'prompt',
              includeManifestIcons: false,
              manifest: {
                id: basePath,
                start_url: basePath,
                scope: basePath,
                name: 'Chronos – Geschichte lernen',
                short_name: 'Chronos',
                description:
                  'Moderne, offline-fähige Geschichte-Lern-App auf Deutsch.',
                lang: 'de',
                display: 'standalone',
                orientation: 'portrait',
                theme_color: '#0E1525',
                background_color: '#0E1525',
                icons: [
                  {
                    src: 'icons/icon-192.png',
                    sizes: '192x192',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: 'icons/icon-512.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'any',
                  },
                  {
                    src: 'icons/icon-512-maskable.png',
                    sizes: '512x512',
                    type: 'image/png',
                    purpose: 'maskable',
                  },
                ],
              },
              workbox: {
                globPatterns: [
                  '**/*.{js,css,html,ico,png,svg,woff2}',
                  'images/textures/*.webp',
                  'images/scenes/*.webp',
                  'images/chronos-intro-poster.webp',
                  'images/hero-astrolabe-poster.webp',
                ],
                globIgnores: ['icons/chronos-source.png'],
                cleanupOutdatedCaches: true,
                runtimeCaching: [
                  {
                    urlPattern: /\.webp$/i,
                    handler: 'CacheFirst',
                    options: {
                      cacheName: 'chronos-images-webp',
                      cacheableResponse: {
                        statuses: [200],
                      },
                      expiration: {
                        maxEntries: 200,
                        maxAgeSeconds: 60 * 60 * 24 * 90,
                      },
                    },
                  },
                  {
                    urlPattern: /\.mp3$/i,
                    handler: 'CacheFirst',
                    options: {
                      cacheName: 'chronos-audio-mp3',
                      rangeRequests: true,
                      cacheableResponse: {
                        statuses: [200],
                      },
                      expiration: {
                        maxEntries: 150,
                        maxAgeSeconds: 60 * 60 * 24 * 90,
                      },
                    },
                  },
                  {
                    urlPattern: /\.(?:mp4|webm)$/i,
                    handler: 'CacheFirst',
                    options: {
                      cacheName: 'chronos-media-video',
                      rangeRequests: true,
                      cacheableResponse: {
                        statuses: [200],
                      },
                      expiration: {
                        maxEntries: 10,
                        maxAgeSeconds: 60 * 60 * 24 * 90,
                      },
                    },
                  },
                ],
              },
            }),
          ]),
    ],
    test: {
      environment: 'jsdom',
      globals: false,
      setupFiles: './src/test/setup.ts',
    },
  };
});
