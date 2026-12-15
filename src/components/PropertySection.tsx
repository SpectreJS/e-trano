import { useState } from 'react';
import SmartLink from './SmartLink';

type Property = {
  id: string; name: string; location: string; price: string; image: string; imageAlt: string;
  status: 'À vendre' | 'À louer'; bedrooms: string; bathrooms: string; area: string;
};

const properties: Property[] = [
  { id: 'villa-ivandry', name: 'Villa contemporaine', location: 'Ivandry, Antananarivo', price: '850 000 000 Ar', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Villa contemporaine à Ivandry, Antananarivo', status: 'À vendre', bedrooms: '4 chambres', bathrooms: '3 salles de bain', area: '280 m²' },
  { id: 'appartement-ankorondrano', name: 'Appartement moderne', location: 'Ankorondrano, Antananarivo', price: '2 500 000 Ar / mois', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Appartement moderne à Ankorondrano, Antananarivo', status: 'À louer', bedrooms: '2 chambres', bathrooms: '1 salle de bain', area: '95 m²' },
  { id: 'villa-nosy-be', name: 'Villa tropicale', location: 'Nosy Be', price: '1 200 000 000 Ar', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Villa tropicale à Nosy Be', status: 'À vendre', bedrooms: '5 chambres', bathrooms: '4 salles de bain', area: '350 m²' },
  { id: 'maison-ambohibao', name: 'Maison familiale', location: 'Ambohibao, Antananarivo', price: '1 800 000 Ar / mois', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Maison familiale à Ambohibao, Antananarivo', status: 'À louer', bedrooms: '3 chambres', bathrooms: '2 salles de bain', area: '160 m²' },
];

function PropertyCard({ property }: { property: Property }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article data-reveal className="group bg-light-surface-container rounded-md overflow-hidden border border-light-outline-variant hover:border-accent transition-colors duration-state-change flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container-low">
        <SmartLink to={`/offres/${property.id}`} className="block w-full h-full"><img src={property.image} alt={property.imageAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-media-zoom ease-media-zoom" /></SmartLink>
        <span className={`absolute top-4 left-4 px-3.5 py-1 rounded-full font-label text-label-md ${property.status === 'À vendre' ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container text-light-on-surface border border-light-outline'}`}>{property.status}</span>
        <button type="button" onClick={() => setIsFavorite((favorite) => !favorite)} aria-label={`${isFavorite ? 'Retirer' : 'Ajouter'} ${property.name} ${isFavorite ? 'des' : 'aux'} favoris`} aria-pressed={isFavorite} className={`fav-btn absolute top-4 right-4 w-10 h-10 rounded-full bg-light-surface-container/95 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isFavorite ? 'text-accent-deep' : 'text-light-on-surface hover:text-accent-deep'}`}>
          <span className={`material-symbols-outlined text-[20px] ${isFavorite ? 'favorite-icon--filled' : ''}`} aria-hidden="true">favorite</span>
        </button>
      </div>
      <SmartLink to={`/offres/${property.id}`} className="p-7 flex flex-col gap-4 flex-1 justify-between">
        <div className="flex flex-col gap-1.5"><span className="font-label text-label-md uppercase tracking-wider text-accent-deep">{property.location}</span><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-headline text-headline-md text-light-on-surface">{property.name}</h3><p className="font-body text-headline-sm text-light-on-surface tabular-nums">{property.price}</p></div></div>
        <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center gap-6 text-light-on-surface-variant font-body text-body-md">
          <span className="inline-flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">bed</span>{property.bedrooms}</span>
          <span className="inline-flex items-center gap-1.5"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">bathtub</span>{property.bathrooms}</span>
          <span className="inline-flex items-center gap-1.5 tabular-nums"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">square_foot</span>{property.area}</span>
        </div>
      </SmartLink>
    </article>
  );
}

export default function PropertySection() {
  return (
    <section id="biens" className="py-24 max-w-7xl mx-auto px-5 lg:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="flex flex-col gap-3 max-w-2xl"><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">Sélection éditoriale</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">Des lieux qui vous ressemblent.</h2></div>
        <SmartLink to="/offres" className="inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface border-b border-light-primary pb-1 hover:text-accent-deep hover:border-accent-deep transition-colors self-start md:self-auto"><span>Voir tout le catalogue</span><span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span></SmartLink>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {properties.map((property, index) => <div key={property.name} className={index % 2 === 1 ? 'md:mt-10' : ''}><PropertyCard property={property} /></div>)}
      </div>
    </section>
  );
}