import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { pageMetadata, publicPaths, siteOrigin } from './data/pageMetadata';
import { preparePage } from './routes';

export { publicPaths, siteOrigin };

export async function renderRoute(path) {
  const moduleId = await preparePage(path);
  const context = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </HelmetProvider>
  );
  const { helmet } = context;
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map((tag) => tag.toString()).join('\n');
  return { html, head, route: pageMetadata(path).path || '/404', moduleId };
}
