import { useState } from 'react';
import SiteFooter from '../../components/SiteFooter';
import SiteHeader from '../../components/SiteHeader';
import OffersResults from './OffersResults';
import OffersSearch from './OffersSearch';
import { offers, readOfferSearch, type FilterKey, type Offer, type OfferSearch, type OfferView } from './offersData';

const initialSearch = readOfferSearch();

export default function OffersPage() {
  const [draft, setDraft] = useState<OfferSearch>(initialSearch);
  const [applied, setApplied] = useState<OfferSearch>(initialSearch);
  const [activeFilters, setActiveFilters] = useState<FilterKey[]>([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [view, setView] = useState<OfferView>('grid');

  const toggleFilter = (filter: FilterKey) => {
    setActiveFilters((current) => current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter]);
  };

  const visibleOffers = offers.filter((offer) => {
    const query = applied.query.trim().toLocaleLowerCase('fr');
    const matchesText = !query || `${offer.title} ${offer.location} ${offer.type}`.toLocaleLowerCase('fr').includes(query);
    return matchesText
      && (!applied.transaction || offer.status === (applied.transaction === 'vente' ? 'À vendre' : 'À louer'))
      && (!applied.type || offer.type === applied.type)
      && (!applied.city || offer.city === applied.city)
      && (!activeFilters.includes('bedrooms') || offer.bedrooms >= 3)
      && (!activeFilters.includes('pool') || offer.pool)
      && (!activeFilters.includes('verified') || offer.verified)
      && (!activeFilters.includes('budget') || offer.numericPrice <= 1_500_000_000);
  });

  const sortedOffers: Offer[] = sortBy === 'ascending'
    ? [...visibleOffers].sort((first, second) => first.numericPrice - second.numericPrice)
    : sortBy === 'descending'
      ? [...visibleOffers].sort((first, second) => second.numericPrice - first.numericPrice)
      : visibleOffers;

  return (
    <div className="min-h-[1024px] flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
      <SiteHeader transparentOnTop={false} activePage="offers" />
      <main className="flex-1 max-w-7xl mx-auto w-full px-5 lg:px-12 py-10">
        <OffersSearch draft={draft} onDraftChange={setDraft} activeFilters={activeFilters} onToggleFilter={toggleFilter} onApply={() => setApplied(draft)} sortBy={sortBy} onSortChange={setSortBy} view={view} onViewChange={setView} resultCount={sortedOffers.length} />
        <OffersResults offers={sortedOffers} view={view} />
      </main>
      <SiteFooter />
    </div>
  );
}