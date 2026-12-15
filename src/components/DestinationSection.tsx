type Destination = { name: string; region: string; count: number; image: string };
import SmartLink from './SmartLink';

const destinations: Destination[] = [
  { name: 'Antananarivo', region: 'Hautes Terres', count: 148, image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=85' },
  { name: 'Nosy Be', region: 'Nord-Ouest', count: 64, image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Toamasina', region: 'Côte Est', count: 42, image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Mahajanga', region: 'Boeny', count: 31, image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Antsirabe', region: 'Vakinankaratra', count: 24, image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Toliara', region: 'Grand Sud', count: 19, image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=85' },
  { name: 'Fianarantsoa', region: 'Haute Matsiatra', count: 15, image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85' },
];

function DestinationCard({ destination, featured = false }: { destination: Destination; featured?: boolean }) {
  const city = destination.name.toLowerCase().replaceAll(' ', '-');
  return (
    <SmartLink data-reveal to={`/offres?ville=${city}`} className={`group relative aspect-[3/4] rounded-md overflow-hidden ${featured ? 'lg:col-span-2 lg:aspect-auto lg:min-h-[420px]' : ''}`}>
      <img src={destination.image} alt={destination.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-media-zoom ease-media-zoom" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/35 to-transparent" aria-hidden="true" />
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-pure-white"><div><span className="font-label text-label-md uppercase tracking-widest text-accent-tint">{destination.region}</span><h3 className={`font-headline ${featured ? 'text-headline-lg' : 'text-headline-md'} text-pure-white`}>{destination.name}</h3></div><span className="font-label text-label-md text-pure-white/90 tabular-nums">{destination.count} biens</span></div>
    </SmartLink>
  );
}

export default function DestinationSection() {
  return (
    <section className="py-24 bg-light-surface-container-low border-y border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        <div className="flex flex-col gap-3 max-w-2xl mb-14"><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">Destinations immobilières</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">Un pays, mille possibilités.</h2></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{destinations.map((destination, index) => <DestinationCard key={destination.name} destination={destination} featured={index === 0} />)}</div>
      </div>
    </section>
  );
}