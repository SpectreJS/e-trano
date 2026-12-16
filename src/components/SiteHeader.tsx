import { useEffect, useState } from 'react';
import SmartLink from './SmartLink';

export type SiteHeaderPage = 'home' | 'offers' | 'agencies';

type SiteHeaderProps = {
  transparentOnTop?: boolean;
  activePage?: SiteHeaderPage | null;
};

export default function SiteHeader({ transparentOnTop = true, activePage = 'home' }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const isSolid = !transparentOnTop || isScrolled;

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 40);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  return (
    <header className={`${transparentOnTop ? 'fixed inset-x-0' : 'sticky'} top-0 z-50 transition-colors duration-surface-enter ease-surface-enter ${isSolid ? 'bg-light-surface-container text-light-on-surface border-b border-light-outline-variant' : 'text-pure-white'}`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-12 h-20 flex items-center justify-between gap-6">
        <SmartLink to="/" className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
          <span className="font-display text-headline-md tracking-widest uppercase">e-trano</span>
          <span className="hidden sm:inline-block w-6 h-px bg-accent" aria-hidden="true" />
        </SmartLink>
        <nav aria-label="Navigation principale" className="nav-header hidden lg:flex items-center gap-8">
          <SmartLink to="/" aria-current={activePage === 'home' ? 'page' : undefined} className={`font-label text-label-lg transition-colors duration-state-change ${activePage === 'home' ? 'font-bold border-b-2 border-accent' : 'opacity-90 hover:opacity-100 hover:text-accent'}`}>Accueil</SmartLink>
          <SmartLink to="/offres" aria-current={activePage === 'offers' ? 'page' : undefined} className={`font-label text-label-lg transition-colors duration-state-change ${activePage === 'offers' ? 'font-bold border-b-2 border-accent' : 'opacity-90 hover:opacity-100 hover:text-accent'}`}>Nos offres</SmartLink>
          <SmartLink to="/agences" aria-current={activePage === 'agencies' ? 'page' : undefined} className={`font-label text-label-lg transition-colors duration-state-change ${activePage === 'agencies' ? 'font-bold border-b-2 border-accent' : 'opacity-90 hover:opacity-100 hover:text-accent'}`}>Trouver une agence</SmartLink>
        </nav>
        <div className="flex items-center gap-4">
          <a href="/templates/dashboard.html#favoris" aria-label="Mes favoris" className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isSolid ? 'hover:bg-light-surface-container-low' : 'hover:bg-pure-white/10'}`}><span className="material-symbols-outlined text-[20px]" aria-hidden="true">favorite</span></a>
          <a href="/templates/connexion.html" className="hidden sm:inline-flex font-label text-label-lg opacity-90 hover:opacity-100 hover:text-accent transition-colors duration-state-change px-2 py-1">Connexion</a>
          <a href="/templates/form_annonce.html" className="shrink-0 inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded bg-accent text-on-accent hover:bg-champagne-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white transition-colors duration-state-change">
            <span className="font-label text-label-md">Déposer une annonce</span>
          </a>
        </div>
      </div>
    </header>
  );
}