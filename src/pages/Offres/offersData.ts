export type Offer = {
  id: string;
  title: string;
  location: string;
  city: string;
  price: string;
  numericPrice: number;
  publishedAt: string;
  image: string;
  imageAlt: string;
  status: 'À vendre' | 'À louer';
  type: 'villa' | 'appartement' | 'maison' | 'terrain';
  bedrooms: number;
  bathrooms: number;
  area: string;
  pool: boolean;
  verified: boolean;
};

export type FilterKey = 'bedrooms' | 'pool' | 'verified' | 'budget';
export type OfferSearch = {
  query: string;
  transaction: '' | 'vente' | 'location';
  type: '' | Offer['type'] | 'studio';
  city: '' | 'antananarivo' | 'nosy-be' | 'toamasina' | 'mahajanga' | 'antsirabe' | 'toliara' | 'fianarantsoa';
  min: string;
  max: string;
};

export const offers: Offer[] = [
  {
    id: 'villa-ivandry', title: 'Villa contemporaine', location: 'Ivandry, Antananarivo', city: 'antananarivo',
    price: '850 000 000 Ar', numericPrice: 850_000_000, publishedAt: '2026-12-01',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Villa contemporaine à Ivandry', status: 'À vendre', type: 'villa', bedrooms: 4, bathrooms: 3, area: '280 m²', pool: true, verified: true,
  },
  {
    id: 'appartement-ankorondrano', title: 'Appartement moderne', location: 'Ankorondrano, Antananarivo', city: 'antananarivo',
    price: '2 500 000 Ar / mois', numericPrice: 2_500_000, publishedAt: '2026-12-06',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Appartement moderne à Ankorondrano', status: 'À louer', type: 'appartement', bedrooms: 2, bathrooms: 1, area: '95 m²', pool: false, verified: true,
  },
  {
    id: 'villa-nosy-be', title: 'Villa tropicale', location: 'Nosy Be', city: 'nosy-be',
    price: '1 200 000 000 Ar', numericPrice: 1_200_000_000, publishedAt: '2026-12-10',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Villa tropicale à Nosy Be', status: 'À vendre', type: 'villa', bedrooms: 5, bathrooms: 4, area: '350 m²', pool: true, verified: true,
  },
  {
    id: 'maison-ambohibao', title: 'Maison familiale', location: 'Ambohibao, Antananarivo', city: 'antananarivo',
    price: '1 800 000 Ar / mois', numericPrice: 1_800_000, publishedAt: '2026-11-25',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Maison familiale à Ambohibao', status: 'À louer', type: 'maison', bedrooms: 3, bathrooms: 2, area: '160 m²', pool: false, verified: true,
  },
  {
    id: 'terrain-ambatobe', title: 'Terrain panoramique', location: 'Ambatobe, Antananarivo', city: 'antananarivo',
    price: '420 000 000 Ar', numericPrice: 420_000_000, publishedAt: '2026-12-14',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Terrain panoramique à Ambatobe', status: 'À vendre', type: 'terrain', bedrooms: 0, bathrooms: 0, area: '1 200 m²', pool: false, verified: true,
  },
];

export const filterLabels: Record<FilterKey, string> = {
  bedrooms: '3+ chambres',
  pool: 'Piscine',
  verified: 'Titre foncier vérifié',
  budget: 'Budget max 1,5 Md Ar',
};

export function readOfferSearch(search = window.location.search): OfferSearch {
  const params = new URLSearchParams(search);
  const transaction = params.get('tx');
  const type = params.get('type');
  const city = params.get('ville');

  return {
    query: params.get('q') ?? '',
    transaction: transaction === 'vente' || transaction === 'location' ? transaction : '',
    type: type === 'villa' || type === 'maison' || type === 'appartement' || type === 'terrain' || type === 'studio' ? type : '',
    city: city === 'antananarivo' || city === 'nosy-be' || city === 'toamasina' || city === 'mahajanga' || city === 'antsirabe' || city === 'toliara' || city === 'fianarantsoa' ? city : '',
    min: params.get('min') ?? '',
    max: params.get('max') ?? '',
  };
}

export function parseAriaryBudget(value: string): number | undefined {
  const normalized = value.trim().toLocaleLowerCase('fr').replace(/\s/g, '').replace(',', '.');
  if (!normalized) return undefined;

  const amount = Number.parseFloat(normalized.replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(amount)) return undefined;

  const multiplier = normalized.includes('md') ? 1_000_000_000 : normalized.includes('m') ? 1_000_000 : 1;
  return amount * multiplier;
}