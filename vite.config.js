import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { fetchInstagramMedia } from './api/instagram.js';

function instagramDevMiddleware(mode) {
  return {
    name: 'instagram-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/api/instagram', async (req, res, next) => {
        if (req.method !== 'GET') {
          next();
          return;
        }

        const env = loadEnv(mode, process.cwd(), '');
        const token = env.INSTAGRAM_ACCESS_TOKEN;
        const accountId = env.INSTAGRAM_ACCOUNT_ID || '';

        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (!token) {
          res.statusCode = 200;
          res.end(JSON.stringify({ configured: false, items: [] }));
          return;
        }

        try {
          const result = await fetchInstagramMedia(token, {
            accountId,
            limit: 15,
          });
          res.statusCode = 200;
          res.end(JSON.stringify(result));
        } catch {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              configured: true,
              items: [],
              error:
                'Não foi possível carregar as fotos do Instagram no momento.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: '/',
  plugins: [react(), instagramDevMiddleware(mode)],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@components': fileURLToPath(
        new URL('./src/components', import.meta.url)
      ),
      '@icons': fileURLToPath(
        new URL('./src/components/icons', import.meta.url)
      ),
      '@pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
      '@sections': fileURLToPath(new URL('./src/sections', import.meta.url)),
      '@styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
      '@hooks': fileURLToPath(new URL('./src/hooks', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url)),
      '@data': fileURLToPath(new URL('./src/data', import.meta.url)),
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
}));
