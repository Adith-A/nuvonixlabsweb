import './boot';
import { createRoot } from 'react-dom/client';
import LegalPage, { type LegalKind } from './LegalPage.tsx';
import './index.css';

const rootEl = document.getElementById('root');
const kind = (rootEl?.dataset.page || 'privacy') as LegalKind;
if (rootEl) {
  createRoot(rootEl).render(<LegalPage kind={kind} />);
}
