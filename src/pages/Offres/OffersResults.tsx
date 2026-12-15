import { useState } from 'react';
import OfferCard from './OfferCard';
import type { Offer } from './offersData';

const PAGE_SIZE = 15;

type OffersResultsProps = {
  offers: Offer[];
};

export default function OffersResults({ offers }: OffersResultsProps) {
  const [pagination, setPagination] = useState({ offersKey: '', page: 1 });
  const offersKey = offers.map((offer) => offer.id).join('|');
  const totalPages = Math.ceil(offers.length / PAGE_SIZE);
  const currentPage = pagination.offersKey === offersKey ? pagination.page : 1;
  const visibleOffers = offers.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const pageItems: (number | 'ellipsis')[] = totalPages <= 5
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : currentPage <= 3
      ? [1, 2, 3, 4, 'ellipsis', totalPages]
      : currentPage >= totalPages - 2
        ? [1, 'ellipsis', totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
        : [1, 'ellipsis', currentPage - 1, currentPage, currentPage + 1, 'ellipsis', totalPages];

  const changePage = (page: number) => setPagination({ offersKey, page });

  return (
    <section className="py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="offer-results lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}
          {offers.length === 0 && <p className="lg:col-span-3 rounded-md border border-light-outline-variant bg-light-surface-container p-8 text-center font-body text-body-md text-light-on-surface-variant">Aucun bien ne correspond à ces critères.</p>}
        </div>
      </div>
      {offers.length > PAGE_SIZE && <nav aria-label="Pagination" className="pt-12 flex items-center justify-center gap-2">
        <button type="button" disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)} className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md disabled:cursor-not-allowed disabled:opacity-50">Précédent</button>
        {pageItems.map((item, index) => item === 'ellipsis'
          ? <span key={`ellipsis-${index}`} aria-hidden="true" className="px-1 text-light-on-surface-variant">…</span>
          : <button key={item} type="button" aria-current={currentPage === item ? 'page' : undefined} onClick={() => changePage(item)} className={`w-10 h-10 rounded font-label text-label-md tabular-nums ${currentPage === item ? 'bg-light-primary text-light-on-primary' : 'border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-accent'}`}>{item}</button>)}
        <button type="button" disabled={currentPage === totalPages} onClick={() => changePage(currentPage + 1)} className="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-accent font-label text-label-md disabled:cursor-not-allowed disabled:opacity-50">Suivant</button>
      </nav>}
    </section>
  );
}