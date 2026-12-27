import { mount } from './mount';
import LegalPage, { type LegalKind } from './LegalPage';

const kind = document.getElementById('root')?.dataset.page as LegalKind | undefined;
mount(<LegalPage kind={kind ?? 'privacy'} />);
