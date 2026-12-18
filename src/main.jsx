import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import 'locomotive-scroll/locomotive-scroll.css';
import App from './App';
import { pageMetadata } from './data/pageMetadata';
import { preparePage } from './routes';
import './styles/index.css';
import './styles/corporate.css';
import './styles/venture-showcase.css';
import './styles/archive.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

async function mount() {
  const { pathname } = window.location;
  await preparePage(pathname);
  const { path, noindex } = pageMetadata(pathname);
  const route = noindex ? '/404' : path;
  if (root.hasChildNodes() && root.dataset.route === route) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}

mount().catch((error) => console.error('Unable to load the requested page.', error));
