import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pageMetadata } from './src/data/pageMetadata.js';

const previewRoutes = {
  name: 'prerendered-preview-routes',
  configurePreviewServer(server) {
    const notFoundFile = resolve(server.config.root, server.config.build.outDir, '404.html');

    server.middlewares.use(async (request, response, next) => {
      if (request.method !== 'GET' && request.method !== 'HEAD') return next();

      const pathname = request.url.split('?', 1)[0];
      const { path } = pageMetadata(pathname);
      if (path) {
        request.url = `${path === '/' ? '' : path}/index.html`;
        return next();
      }

      const isPageRequest = request.headers.accept?.includes('text/html');
      if (!isPageRequest || /\.[a-z0-9]+$/iu.test(pathname)) return next();

      try {
        const html = await readFile(notFoundFile);
        response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        response.end(request.method === 'HEAD' ? undefined : html);
      } catch (error) {
        next(error);
      }
    });
  },
};

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), previewRoutes],
  ssr: {
    noExternal: ['react-helmet-async'],
  },
}));
