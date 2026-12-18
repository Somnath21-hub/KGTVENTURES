import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import 'locomotive-scroll/locomotive-scroll.css';
import App from './App';
import { pageMetadata } from './data/pageMetadata';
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

const { path, noindex } = pageMetadata(window.location.pathname);
const route = noindex ? '/404' : path;
if (root.hasChildNodes() && root.dataset.route === route) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
