import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

// Content Security Policy for the built site. GitHub Pages can't send custom
// headers, so it goes in a <meta> tag. Scripts, fonts and images may only come
// from this site; the contact forms may only talk to Web3Forms. Inline styles
// are allowed because the pages render their CSS in <style> tags.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://api.web3forms.com",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "worker-src 'none'",
  "manifest-src 'self'",
  'upgrade-insecure-requests',
].join('; ');

// Added at build time only, so the dev server's hot reload keeps working.
function cspMetaTag(): Plugin {
  return {
    name: 'csp-meta-tag',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
      );
    },
  };
}

export default defineConfig(() => {
  return {
    // Relative asset paths so the built site works at a domain root
    // (nuvonixlabs.com) AND under a sub-path (username.github.io/nuvonixlabsweb/).
    base: './',
    plugins: [react(), tailwindcss(), cspMetaTag()],
    build: {
      // Keep fonts as separate files (never inlined as data: URLs), so the
      // Content Security Policy can keep font-src to 'self'.
      assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
      // Pages: the home page (AI systems for businesses), the accounting
      // AI-policy page (/services/), the AI-lab evaluation page (/eval/) and
      // the privacy, terms and accessibility pages.
      rollupOptions: {
        input: {
          main: path.resolve(import.meta.dirname, 'index.html'),
          services: path.resolve(import.meta.dirname, 'services/index.html'),
          eval: path.resolve(import.meta.dirname, 'eval/index.html'),
          privacy: path.resolve(import.meta.dirname, 'privacy/index.html'),
          terms: path.resolve(import.meta.dirname, 'terms/index.html'),
          accessibility: path.resolve(import.meta.dirname, 'accessibility/index.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
