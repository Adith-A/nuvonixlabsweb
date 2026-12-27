// Shared start-up code for every page.

// Self-hosted fonts: no request goes to Google Fonts, so visitors' IP
// addresses aren't shared with a third party and the Content Security
// Policy can keep font-src to 'self'.
import '@fontsource/plus-jakarta-sans/300.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/400-italic.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/600-italic.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/newsreader/300.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';

// Clickjacking protection. GitHub Pages can't send a frame-ancestors or
// X-Frame-Options header, and a <meta> CSP can't set frame-ancestors, so
// refuse to render inside another site's frame.
// Browsers often block a framed page from redirecting the top window, so the
// page also hides itself: a framed copy shows nothing that can be clicked.
if (window.self !== window.top) {
  document.documentElement.style.display = 'none';
  try {
    window.top!.location.replace(window.location.href);
  } catch {
    // blocked by the browser; the page stays hidden
  }
}
