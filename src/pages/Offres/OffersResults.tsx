import OfferCard from './OfferCard';
import type { Offer, OfferView } from './offersData';

type OffersResultsProps = {
  offers: Offer[];
  view: OfferView;
};

export default function OffersResults({ offers, view }: OffersResultsProps) {
  const cardsClass = view === 'grid'
    ? 'lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
    : view === 'list'
      ? 'lg:col-span-12 grid grid-cols-1 gap-6'
      : 'lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6';

  return (
    <section className="py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className={`offer-results ${cardsClass}`}>
          {offers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}
          {offers.length === 0 && <p className="lg:col-span-3 rounded-md border border-light-outline-variant bg-light-surface-container p-8 text-center font-body text-body-md text-light-on-surface-variant">Aucun bien ne correspond à ces critères.</p>}
        </div>
        {view === 'map' && <aside data-reveal className="lg:col-span-5 bg-light-surface-container-low rounded-md border border-light-outline-variant p-6 flex flex-col justify-between min-h-[540px]">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-4"><div><h2 className="font-headline text-headline-md text-light-on-surface">Carte de Madagascar</h2><p className="font-body text-body-md text-light-on-surface-variant">Localisation des {offers.length} propriétés affichées</p></div><span className="px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-md">{offers.length} repère{offers.length === 1 ? '' : 's'}</span></div>
          <div className="relative flex-1 my-4 rounded bg-light-surface-container border border-light-outline-variant p-6 flex flex-col justify-center gap-4">{offers.map((offer) => <div key={offer.id} className="flex items-center justify-between gap-3 p-3 rounded bg-light-surface-container-low border border-light-outline-variant"><span className="font-label text-label-lg text-light-on-surface">{offer.location}</span><span className="font-label text-label-md text-accent-deep tabular-nums whitespace-nowrap">{offer.price}</span></div>)}</div>
        </aside>}
      </div>
      <nav aria-label="Pagination" className="pt-12 flex items-center justify-center gap-2">
        <button type="button" disabled className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md cursor-not-allowed">Précédent</button>
        <button type="button" aria-current="page" className="w-10 h-10 rounded bg-light-primary text-light-on-primary font-label text-label-md tabular-nums">1</button>
        <button type="button" className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-accent font-label text-label-md tabular-nums">2</button>
        <button type="button" className="w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-accent font-label text-label-md tabular-nums">3</button>
        <button type="button" className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-accent font-label text-label-md">Suivant</button>
      </nav>
    </section>
  );
}