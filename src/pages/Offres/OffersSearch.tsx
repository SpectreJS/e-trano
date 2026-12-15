import type { FormEvent } from 'react';
import { filterLabels, type FilterKey, type OfferSearch, type OfferView } from './offersData';

type OffersSearchProps = {
  draft: OfferSearch;
  onDraftChange: (draft: OfferSearch) => void;
  activeFilters: FilterKey[];
  onToggleFilter: (filter: FilterKey) => void;
  onApply: () => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  view: OfferView;
  onViewChange: (view: OfferView) => void;
  resultCount: number;
};

const viewOptions: { id: OfferView; icon: string; label: string }[] = [
  { id: 'grid', icon: 'grid_view', label: 'Grille' },
  { id: 'list', icon: 'view_list', label: 'Liste' },
  { id: 'map', icon: 'map', label: 'Carte' },
];

export default function OffersSearch({ draft, onDraftChange, activeFilters, onToggleFilter, onApply, sortBy, onSortChange, view, onViewChange, resultCount }: OffersSearchProps) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onApply();
  };

  const update = (field: keyof OfferSearch, value: string) => onDraftChange({ ...draft, [field]: value });

  return (
    <section className="flex flex-col gap-6 pb-8 border-b border-light-outline-variant">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2"><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">Catalogue Madagascar</span><h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">Propriétés disponibles</h1></div>
        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">{resultCount} bien{resultCount === 1 ? '' : 's'} sélectionné{resultCount === 1 ? '' : 's'} à Antananarivo &amp; Nosy Be</p>
      </div>

      <form data-reveal onSubmit={submit} className="bg-light-surface-container rounded-md p-4 border border-light-outline-variant flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <label className="md:col-span-5 relative flex items-center">
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3.5 text-[20px] text-light-on-surface-variant pointer-events-none">search</span>
            <input type="search" value={draft.query} onChange={(event) => update('query', event.target.value)} placeholder="Quartier, ville, mot-clé (ex. Ivandry, piscine)..." className="w-full rounded border border-light-outline bg-light-surface pl-11 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-accent focus:ring-1 focus:ring-accent" />
          </label>
          <select aria-label="Transaction" value={draft.transaction} onChange={(event) => update('transaction', event.target.value)} className="md:col-span-2 rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent">
            <option value="">Acheter &amp; Louer</option><option value="vente">À vendre</option><option value="location">À louer</option>
          </select>
          <select aria-label="Type de bien" value={draft.type} onChange={(event) => update('type', event.target.value)} className="md:col-span-2 rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent">
            <option value="">Tous types</option><option value="villa">Villa</option><option value="maison">Maison</option><option value="appartement">Appartement</option><option value="terrain">Terrain</option>
          </select>
          <select aria-label="Localisation" value={draft.city} onChange={(event) => update('city', event.target.value)} className="md:col-span-2 rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent">
            <option value="">Tout Madagascar</option><option value="antananarivo">Antananarivo</option><option value="nosy-be">Nosy Be</option><option value="toamasina">Toamasina</option><option value="mahajanga">Mahajanga</option><option value="antsirabe">Antsirabe</option>
          </select>
          <button type="submit" className="md:col-span-1 px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-obsidian-ink/90 transition-colors">Filtrer</button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant mr-1">Critères :</span>
            {(Object.keys(filterLabels) as FilterKey[]).map((filter) => {
              const isActive = activeFilters.includes(filter);
              return <button key={filter} type="button" aria-pressed={isActive} onClick={() => onToggleFilter(filter)} className={`px-3 py-1.5 rounded-full border font-label text-label-md transition-colors ${isActive ? 'border-accent bg-accent-tint text-on-accent-tint' : 'border-light-outline bg-light-surface-container text-light-on-surface hover:border-accent'}`}>{filterLabels[filter]}</button>;
            })}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2"><span className="font-label text-label-md text-light-on-surface-variant">Trier par</span><select value={sortBy} onChange={(event) => onSortChange(event.target.value)} className="rounded border border-light-outline bg-light-surface px-3 py-1.5 font-label text-label-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent"><option value="relevance">Pertinence</option><option value="ascending">Prix croissant</option><option value="descending">Prix décroissant</option><option value="recent">Plus récentes</option></select></label>
            <div className="inline-flex rounded border border-light-outline bg-light-surface p-0.5" role="group" aria-label="Mode d'affichage">
              {viewOptions.map((option) => <button key={option.id} type="button" aria-pressed={view === option.id} onClick={() => onViewChange(option.id)} className={`px-3 py-1.5 rounded-sm font-label text-label-md inline-flex items-center gap-1.5 transition-colors ${view === option.id ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:text-light-on-surface'}`}><span className="material-symbols-outlined text-[16px]" aria-hidden="true">{option.icon}</span><span>{option.label}</span></button>)}
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}