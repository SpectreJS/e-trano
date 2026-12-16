import { useEffect, useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import SiteFooter from '../../components/SiteFooter';
import SiteHeader from '../../components/SiteHeader';
import SmartLink from '../../components/SmartLink';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { offers } from '../Offres/offersData';
import OfferCard from '../Offres/OfferCard';
import { agencies } from './agenciesData';

export default function AgencyDetailsPage() {
  const { id } = useParams();
  const agency = agencies.find((candidate) => candidate.id === id);
  const revealRoot = useRef<HTMLDivElement>(null);

  useScrollReveal(revealRoot);

  useEffect(() => {
    if (!agency) return;
    const previousTitle = document.title;
    document.title = `e-trano — ${agency.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [agency]);

  if (!agency) return <Navigate to="/agences" replace />;

  const matchingOffers = offers.filter((offer) => offer.city === agency.cityKey).slice(0, 3);

  return (
    <div ref={revealRoot} className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
      <SiteHeader transparentOnTop={false} activePage="agencies" />
      <main className="flex-1">
        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-10 lg:py-14">
          <div className="max-w-7xl mx-auto px-5 lg:px-12 flex flex-col gap-6">
            <nav aria-label="Fil d’Ariane" className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant"><SmartLink to="/agences" className="inline-flex items-center gap-1.5 hover:text-light-on-surface"><span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span>Toutes les agences</SmartLink><span aria-hidden="true">/</span><span className="text-light-on-surface">{agency.name}</span></nav>
            <div data-reveal className="bg-light-surface-container rounded-md border border-light-outline-variant p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-center gap-5"><img src={agency.image} alt={agency.imageAlt} className="w-20 h-20 rounded-md object-cover border border-light-outline-variant" /><div><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">{agency.region}, {agency.city}</span><h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">{agency.name}</h1>{agency.partner && <span className="inline-flex items-center gap-1 font-label text-label-md text-accent-deep"><span className="material-symbols-outlined text-[16px]" aria-hidden="true">verified</span>Agence partenaire vérifiée</span>}</div></div>
              <div className="flex items-center gap-6"><div><span className="font-label text-label-md text-light-on-surface-variant block">Biens disponibles</span><span className="font-headline text-headline-md tabular-nums">{agency.count}</span></div><SmartLink to={`/offres?ville=${agency.cityKey}`} className="inline-flex items-center justify-center rounded bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary hover:bg-obsidian-ink/90">Voir les biens</SmartLink></div>
            </div>
          </div>
        </section>
        <section className="max-w-7xl mx-auto w-full px-5 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 flex flex-col gap-8">
              <div data-reveal className="aspect-[16/9] overflow-hidden rounded-md border border-light-outline-variant"><img src={agency.image} alt={agency.imageAlt} className="h-full w-full object-cover" /></div>
              <section data-reveal className="flex flex-col gap-4"><h2 className="font-headline text-headline-md">À propos de l’agence</h2><p className="max-w-prose font-body text-body-lg text-light-on-surface-variant text-pretty">{agency.description}</p></section>
            </div>
            <aside className="lg:col-span-4">
              <div data-reveal className="flex flex-col gap-5 rounded-md border border-light-outline-variant bg-light-surface-container p-6 lg:sticky lg:top-28">
                <div><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">Nous contacter</span><h2 className="mt-2 font-headline text-headline-md">{agency.name}</h2></div>
                <a href={`tel:${agency.phone.replaceAll(' ', '')}`} className="inline-flex items-center gap-2 font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-accent-deep" aria-hidden="true">call</span>{agency.phone}</a>
                <a href={`mailto:${agency.email}`} className="inline-flex items-center gap-2 font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-accent-deep" aria-hidden="true">mail</span>{agency.email}</a>
                <a href={`https://wa.me/${agency.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded bg-success px-5 py-3 font-label text-label-lg text-on-success"><span className="material-symbols-outlined" aria-hidden="true">chat</span>WhatsApp</a>
              </div>
            </aside>
          </div>
          <section className="mt-16 border-t border-light-outline-variant pt-12"><h2 className="mb-8 font-display text-display-lg-mobile md:text-display-lg">Biens de {agency.name}</h2>{matchingOffers.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{matchingOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}</div> : <p className="font-body text-body-md text-light-on-surface-variant">Aucun bien n’est actuellement affiché pour cette ville.</p>}</section>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}