import { renderToStaticMarkup } from 'react-dom/server';
import EvalPage from './EvalPage';
import HomePage from './HomePage';
import LegalPage from './LegalPage';
import ServicesPage from './ServicesPage';

// Used at build time by scripts/prerender.mjs: each page's HTML, by folder.
export const pages = {
  '': renderToStaticMarkup(<HomePage />),
  eval: renderToStaticMarkup(<EvalPage />),
  services: renderToStaticMarkup(<ServicesPage />),
  privacy: renderToStaticMarkup(<LegalPage kind="privacy" />),
  terms: renderToStaticMarkup(<LegalPage kind="terms" />),
  accessibility: renderToStaticMarkup(<LegalPage kind="accessibility" />),
};
