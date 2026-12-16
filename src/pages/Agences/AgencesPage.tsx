import { useRef, useState, type FormEvent } from 'react';
import SiteFooter from '../../components/SiteFooter';
import SiteHeader from '../../components/SiteHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import AgencyCard from './AgencyCard';
import { agencies } from './agenciesData';

type Availability = 'all' | 'available' | 'partner';

export default function AgencesPage() {
  const revealRoot = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const [availability, setAvailability] = useState<Availability>('all');
  const [joinOpen, setJoinOpen] = useState(false);
  const [joinSent, setJoinSent] = useState(false);

  useScrollReveal(revealRoot);

  const searchTerm = query.trim().toLocaleLowerCase('fr');
  const visibleAgencies = agencies.filter((agency) => {
    const matchesName = !searchTerm || `${agency.name} ${agency.city} ${agency.region}`.toLocaleLowerCase('fr').includes(searchTerm);
    const matchesCity = !city || agency.city === city;
    const matchesAvailability = availability === 'all'
      || (availability === 'available' && agency.count >= 10)
      || (availability === 'partner' && agency.partner);
    return matchesName && matchesCity && matchesAvailability;
  });

  const resetFilters = () => {
    setQuery('');
    setCity('');
    setAvailability('all');
  };

  const submitJoinRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setJoinSent(true);
  };

  return (
    <div ref={revealRoot} className="min-h-[1024px] flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
      <SiteHeader transparentOnTop={false} activePage="agencies" />
      <main className="flex-1">
        <section className="bg-light-surface-container-low border-b border-light-outline-variant py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-12 flex flex-col gap-8">
            <div data-reveal className="max-w-3xl flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">Réseau de professionnels à Madagascar</span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">Trouvez votre agence immobilière</h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">Découvrez les agences immobilières partenaires et trouvez le professionnel qui vous accompagnera dans votre projet immobilier à Madagascar.</p>
            </div>

            <form onSubmit={(event) => event.preventDefault()} className="bg-light-surface-container rounded-md p-4 border border-light-outline-variant">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                <label className="md:col-span-5 relative flex items-center">
                  <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-[20px] text-light-on-surface-variant pointer-events-none">search</span>
                  <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Nom de l'agence (ex. Ivandry, Nosy Be...)" className="w-full rounded border border-light-outline bg-light-surface pl-11 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-accent focus:ring-1 focus:ring-accent" />
                </label>
                <label className="md:col-span-5 relative flex items-center">
                  <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-[20px] text-light-on-surface-variant pointer-events-none">location_on</span>
                  <select value={city} onChange={(event) => setCity(event.target.value)} aria-label="Localisation" className="w-full rounded border border-light-outline bg-light-surface pl-11 pr-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent">
                    <option value="">Toutes les villes &amp; régions</option><option value="Antananarivo">Antananarivo</option><option value="Nosy Be">Nosy Be</option><option value="Toamasina">Toamasina</option><option value="Mahajanga">Mahajanga</option><option value="Antsirabe">Antsirabe</option>
                  </select>
                </label>
                <button type="submit" className="md:col-span-2 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-obsidian-ink/90 transition-colors"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">search</span><span className="font-label text-label-lg">Rechercher</span></button>
              </div>
            </form>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 lg:px-12 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-light-outline-variant">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="agency-availability" className="font-label text-label-md text-light-on-surface-variant">Disponibilité :</label>
              <select id="agency-availability" value={availability} onChange={(event) => setAvailability(event.target.value as Availability)} aria-label="Disponibilité d'annonces" className="rounded border border-light-outline bg-light-surface-container px-3.5 py-2 font-label text-label-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent">
                <option value="all">Toutes les agences</option><option value="available">Avec biens disponibles (10+)</option><option value="partner">Agences partenaires vérifiées</option>
              </select>
              <button type="button" onClick={resetFilters} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md transition-colors"><span className="material-symbols-outlined text-[16px]" aria-hidden="true">restart_alt</span>Réinitialiser les filtres</button>
            </div>
            <p aria-live="polite" className="font-body text-body-md text-light-on-surface-variant tabular-nums">{visibleAgencies.length} {visibleAgencies.length === 1 ? 'agence disponible' : 'agences disponibles'}</p>
          </div>

          {visibleAgencies.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">{visibleAgencies.map((agency) => <AgencyCard key={agency.id} agency={agency} />)}</div> : <div className="py-16 text-center flex flex-col items-center gap-4"><span className="material-symbols-outlined text-[36px] text-light-on-surface-variant" aria-hidden="true">domain_disabled</span><h2 className="font-headline text-headline-md text-light-on-surface">Aucune agence ne correspond à vos critères</h2><p className="font-body text-body-md text-light-on-surface-variant max-w-md">Modifiez la recherche ou réinitialisez les filtres pour afficher toutes les agences.</p><button type="button" onClick={resetFilters} className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg">Réinitialiser les filtres</button></div>}

          <nav aria-label="Pagination" className="pt-12 flex items-center justify-center gap-2">
            <button type="button" disabled className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md cursor-not-allowed">Précédent</button>
            <button type="button" aria-current="page" className="w-10 h-10 rounded bg-light-primary text-light-on-primary font-label text-label-md tabular-nums">1</button>
            <button type="button" disabled className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md cursor-not-allowed">Suivant</button>
          </nav>
        </section>

        <section className="py-24 bg-surface-dark text-on-surface-dark">
          <div className="max-w-5xl mx-auto px-5 lg:px-12 text-center flex flex-col items-center gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-accent-tint">Professionnels de l'immobilier</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance max-w-2xl">Vous êtes une agence immobilière ?</h2>
            <p className="font-body text-body-lg text-on-surface-dark-muted max-w-xl text-pretty">Développez votre visibilité et présentez vos biens immobiliers à des milliers de visiteurs grâce à e-trano.</p>
            <button type="button" onClick={() => { setJoinSent(false); setJoinOpen(true); }} className="mt-2 inline-flex items-center justify-center gap-2 px-8 py-4 rounded bg-accent text-on-accent hover:bg-champagne-gold/90 transition-colors"><span className="font-label text-label-lg">Rejoindre e-trano</span></button>
          </div>
        </section>
      </main>
      <SiteFooter />

      {joinOpen && <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-surface-dark/60 p-4" onClick={(event) => { if (event.target === event.currentTarget) setJoinOpen(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="join-agency-title" className="my-12 w-full max-w-lg rounded-md border border-light-outline-variant bg-light-surface-container p-6 text-light-on-surface shadow-xl">
          <div className="mb-6 flex items-start justify-between gap-4"><div><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">Partenariat professionnel</span><h2 id="join-agency-title" className="mt-2 font-headline text-headline-md">Rejoindre e-trano</h2></div><button type="button" onClick={() => setJoinOpen(false)} aria-label="Fermer" className="material-symbols-outlined rounded p-1 text-light-on-surface-variant hover:bg-light-surface-container-low">close</button></div>
          {joinSent ? <div role="status" className="rounded border border-light-outline-variant bg-light-surface-container-low p-4 font-body text-body-md">Votre demande a bien été enregistrée. Notre équipe vous recontactera.</div> : <form onSubmit={submitJoinRequest} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Nom de l'agence</span><input required className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md" /></label>
            <label className="flex flex-col gap-1.5"><span className="font-label text-label-md">Adresse email professionnelle</span><input type="email" required className="rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md" /></label>
            <button type="submit" className="mt-2 rounded bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary hover:bg-obsidian-ink/90">Envoyer ma demande</button>
          </form>}
        </section>
      </div>}
    </div>
  );
}