import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SiteFooter from '../../components/SiteFooter';
import SiteHeader from '../../components/SiteHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import OffersResults from './OffersResults';
import OffersSearch from './OffersSearch';
import { offers, parseAriaryBudget, readOfferSearch, type FilterKey, type Offer, type OfferSearch } from './offersData';

function normalizeSearchText(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr');
}

export default function OffersPage() {
  const location = useLocation();
  const initialSearch = readOfferSearch(location.search);
  const revealRoot = useRef<HTMLDivElement>(null);
  useScrollReveal(revealRoot);

  const [draft, setDraft] = useState<OfferSearch>(initialSearch);
  const [applied, setApplied] = useState<OfferSearch>(initialSearch);
  const [activeFilters, setActiveFilters] = useState<FilterKey[]>([]);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    const search = readOfferSearch(location.search);
    setDraft(search);
    setApplied(search);
  }, [location.search]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'e-trano — Recherche immobilière à Madagascar';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const toggleFilter = (filter: FilterKey) => {
    setActiveFilters((current) => current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter]);
  };

  const visibleOffers = offers.filter((offer) => {
    const query = normalizeSearchText(applied.query.trim());
    const minBudget = parseAriaryBudget(applied.min);
    const maxBudget = parseAriaryBudget(applied.max);
    const searchableText = [
      offer.title,
      offer.location,
      offer.city,
      offer.type,
      offer.status,
      offer.area,
      offer.pool ? 'piscine' : '',
      offer.verified ? 'titre foncier verifie' : '',
      offer.bedrooms > 0 ? `${offer.bedrooms} chambres` : '',
    ].join(' ');
    const matchesText = !query || normalizeSearchText(searchableText).includes(query);
    return matchesText
      && (!applied.transaction || offer.status === (applied.transaction === 'vente' ? 'À vendre' : 'À louer'))
      && (!applied.type || offer.type === applied.type)
      && (!applied.city || offer.city === applied.city)
      && (minBudget === undefined || offer.numericPrice >= minBudget)
      && (maxBudget === undefined || offer.numericPrice <= maxBudget)
      && (!activeFilters.includes('bedrooms') || offer.bedrooms >= 3)
      && (!activeFilters.includes('pool') || offer.pool)
      && (!activeFilters.includes('verified') || offer.verified)
      && (!activeFilters.includes('budget') || offer.numericPrice <= 1_500_000_000);
  });

  const sortedOffers: Offer[] = sortBy === 'ascending'
    ? [...visibleOffers].sort((first, second) => first.numericPrice - second.numericPrice)
    : sortBy === 'descending'
      ? [...visibleOffers].sort((first, second) => second.numericPrice - first.numericPrice)
      : sortBy === 'recent'
        ? [...visibleOffers].sort((first, second) => Date.parse(second.publishedAt) - Date.parse(first.publishedAt))
        : visibleOffers;

  return (
    <div ref={revealRoot} className="min-h-[1024px] flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
      <SiteHeader transparentOnTop={false} activePage="offers" />
      <main className="flex-1 max-w-7xl mx-auto w-full px-5 lg:px-12 py-10">
        <OffersSearch draft={draft} onDraftChange={setDraft} activeFilters={activeFilters} onToggleFilter={toggleFilter} onApply={() => setApplied(draft)} sortBy={sortBy} onSortChange={setSortBy} resultCount={sortedOffers.length} />
        <OffersResults offers={sortedOffers} />
      </main>
      <SiteFooter />
    </div>
  );
}