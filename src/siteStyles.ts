// Base styles for every page: colours, resets, logo and the contact form.
// Layout lives in home/home.css and site/pages.css.
export const SITE_CSS = `
:root {
  --nx-font: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --nx-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --nx-white: #FFFFFF;
  --nx-bg: #FFFFFF;
  --nx-surface: #F8FAFC;
  --nx-surface-subtle: #F1F5F9;
  --nx-navy: #001F3F;
  --nx-navy-hover: #00152B;
  --nx-navy-light: #022E5C;
  --nx-slate-dark: #0F172A;
  --nx-slate: #334155;
  --nx-slate-light: #64748B;
  --nx-border: #E2E8F0;
  --nx-border-hover: #CBD5E1;
  --nx-blue: #0369A1;
  --nx-blue-hover: #075985;
  --nx-green: #10B981;
  --nx-shadow-sm: 0 1px 2px rgba(0, 31, 63, 0.04);
  --nx-shadow-md: 0 4px 14px rgba(0, 31, 63, 0.05), 0 1px 3px rgba(0, 31, 63, 0.03);
  --nx-shadow-lg: 0 12px 32px -4px rgba(0, 31, 63, 0.08), 0 4px 12px -2px rgba(0, 31, 63, 0.03);
  --nx-ease: cubic-bezier(0.16, 1, 0.3, 1);
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  text-size-adjust: 100%;
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
}

body {
  font-family: var(--nx-font);
  color: var(--nx-slate-dark);
  background-color: var(--nx-bg);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
  letter-spacing: -0.011em;
}

a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s var(--nx-ease);
}

button, input, select, textarea {
  font-family: inherit;
}

:focus-visible {
  outline: 2px solid var(--nx-blue);
  outline-offset: 2px;
}

/* Skip link: hidden until a keyboard user tabs to it */
.nx-skip-link {
  position: absolute;
  left: 12px;
  top: -60px;
  z-index: 1000;
  padding: 10px 16px;
  border-radius: 6px;
  background-color: var(--nx-navy);
  color: #ffffff;
  font-weight: 700;
  text-decoration: none;
}
.nx-skip-link:focus {
  top: 12px;
}
main:focus {
  outline: none;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* One-colour logo lockup, sized by its font-size */
.nx-lockup {
  display: inline-flex;
  align-items: center;
  gap: .5em;
  font-size: 1.32rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0;
  color: inherit;
}

.nx-mark {
  display: block;
  height: 1.24em;
  width: auto;
  flex-shrink: 0;
}

/* High-class buttons */
.nx-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  background-color: var(--nx-navy);
  color: #ffffff;
  padding: 10px 22px;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  border: 1px solid rgba(0, 31, 63, 0.1);
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 31, 63, 0.08), 0 1px 2px rgba(0, 31, 63, 0.04);
  transition: all 0.2s var(--nx-ease);
}

.nx-btn-primary:hover {
  background-color: var(--nx-navy-light);
  transform: translateY(-1.5px);
  box-shadow: 0 6px 16px -2px rgba(0, 31, 63, 0.16);
  color: #ffffff;
}

.nx-btn-primary:active {
  transform: translateY(0);
}

.nx-contact-card p {
  text-wrap: pretty;
}

/* -------------------------------------------------------------------------
   5. WORKING IN-PAGE CONTACT SECTION
   ------------------------------------------------------------------------- */
.nx-contact-card {
  max-width: 540px;
  margin: 0 auto;
  background-color: #ffffff;
  padding: 36px;
  border-radius: 12px;
  border: 1px solid var(--nx-border);
  box-shadow: var(--nx-shadow-md);
}

.nx-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.nx-form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
}

.nx-label {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--nx-navy);
}

.nx-input, .nx-textarea {
  width: 100%;
  padding: 11px 15px;
  border: 1.5px solid var(--nx-border);
  border-radius: 6px;
  font-size: 0.92rem;
  color: var(--nx-navy);
  background-color: #ffffff;
  outline: none;
  font-family: inherit;
  transition: border-color 0.2s var(--nx-ease), box-shadow 0.2s var(--nx-ease);
}

.nx-input:focus, .nx-textarea:focus {
  border-color: var(--nx-navy);
  box-shadow: 0 0 0 3px rgba(0, 31, 63, 0.08);
}

.nx-textarea { resize: vertical; }
.nx-form-submit { width: 100%; padding: 12px; font-size: 0.95rem; }
.nx-form .nx-fine-print { margin: 0; font-size: 0.85rem; line-height: 1.5; color: var(--nx-slate); }
.nx-form-error { padding: 10px 14px; border-radius: 6px; background-color: #FEF2F2; border: 1px solid #FCA5A5; color: #991B1B; font-size: 0.9rem; line-height: 1.5; }
.nx-form-error a { color: inherit; font-weight: 700; text-decoration: underline; }
.nx-text-link { color: var(--nx-blue); font-weight: 600; text-decoration: underline; }

.nx-success-box {
  overflow-wrap: anywhere;
  text-align: center;
  padding: 28px 24px;
  background-color: #ECFDF5;
  border: 1px solid #A7F3D0;
  border-radius: 10px;
  color: #065F46;
}

.nx-success-title {
  font-size: 1.15rem;
  font-weight: 800;
  margin-bottom: 6px;
}

.nx-success-desc {
  font-size: 0.9rem;
  line-height: 1.55;
  margin-bottom: 18px;
}
`;
