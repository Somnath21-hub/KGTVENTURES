import { lazy } from 'react';
import { matchRoutes } from 'react-router';

const pageImports = import.meta.glob('./pages/*.jsx');

function pageRoute(path, page, caseSensitive = false) {
  const modulePath = `./pages/${page}.jsx`;
  const load = pageImports[modulePath];
  const LazyPage = lazy(load);
  let preparedPage;

  return {
    path,
    caseSensitive,
    moduleId: `src/pages/${page}.jsx`,
    get Component() { return preparedPage ?? LazyPage; },
    async prepare() {
      preparedPage = (await load()).default;
    },
  };
}

export const pageRoutes = [
  pageRoute('/', 'Home'),
  pageRoute('/brands', 'Brands'),
  pageRoute('/brands/kavvi-sarees', 'KavviBrandPage', true),
  pageRoute('/brands/nivala-food', 'NivalaBrandPage', true),
  pageRoute('/brands/:brandId', 'BrandPage'),
  pageRoute('/about', 'About'),
  pageRoute('/founder', 'Founder'),
  pageRoute('/contact', 'Contact'),
  pageRoute('*', 'NotFound'),
];

// Prepare only the initial page before rendering or hydrating its static HTML.
// Subsequent navigation uses stable lazy components, keeping other page chunks off the initial request.
export async function preparePage(pathname) {
  const [{ route }] = matchRoutes(pageRoutes, pathname);
  await route.prepare();
  return route.moduleId;
}
