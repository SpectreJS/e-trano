import { createRoot } from 'react-dom/client';
import SiteFooter from './components/SiteFooter';
import SiteHeader, { type SiteHeaderPage } from './components/SiteHeader';
import { createScrollReveals } from './hooks/useScrollReveal';
import './styles/main.scss';

const pageShell = document.body.firstElementChild;

if (pageShell) {
  const oldHeader = pageShell.querySelector(':scope > header, :scope > main > header');
  const oldFooter = pageShell.querySelector(':scope > footer, :scope > main > footer');
  oldHeader?.remove();
  oldFooter?.remove();

  const revealCards = pageShell.querySelectorAll<HTMLElement>(
    'main article, main .agency-card, main [data-component-type="card"], main a[class*="rounded-md"][class*="border"]',
  );
  revealCards.forEach((card) => {
    if (!card.closest('.hidden')) card.dataset.reveal = '';
  });

  pageShell.querySelectorAll<HTMLElement>('main > section').forEach((section) => {
    if (!section.closest('.hidden') && !section.querySelector('[data-reveal]')) {
      section.dataset.reveal = '';
    }
  });
  pageShell.querySelector<HTMLElement>('main > .max-w-md')?.setAttribute('data-reveal', '');
  createScrollReveals(pageShell);

  const pageName = window.location.pathname.split('/').pop() ?? '';
  const activePage: SiteHeaderPage | null = pageName.includes('offre')
    ? 'offers'
    : pageName.includes('agence')
      ? 'agencies'
      : null;

  const headerMount = document.createElement('div');
  const footerMount = document.createElement('div');
  document.body.insertBefore(headerMount, pageShell);
  document.body.append(footerMount);

  createRoot(headerMount).render(<SiteHeader transparentOnTop={false} activePage={activePage} />);
  createRoot(footerMount).render(<SiteFooter />);
}