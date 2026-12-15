import type { Offer } from './offersData';
import SmartLink from '../../components/SmartLink';

export default function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article data-reveal className="group bg-light-surface-container rounded-md overflow-hidden border border-light-outline-variant hover:border-accent transition-colors flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container-low">
        <SmartLink to={`/offres/${offer.id}`} className="block w-full h-full"><img src={offer.image} alt={offer.imageAlt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-media-zoom ease-media-zoom" /></SmartLink>
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full font-label text-label-md ${offer.status === 'À vendre' ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container border border-light-outline text-light-on-surface'}`}>{offer.status}</span>
      </div>
      <SmartLink to={`/offres/${offer.id}`} className="p-6 flex flex-col gap-3 flex-1 justify-between">
        <div className="flex flex-col gap-1"><span className="font-label text-label-md uppercase tracking-wider text-accent-deep">{offer.location}</span><h2 className="font-headline text-headline-md text-light-on-surface">{offer.title}</h2><p className="font-body text-title-md text-light-on-surface tabular-nums">{offer.price}</p></div>
        <div className="pt-3 border-t border-light-outline-variant flex items-center gap-4 text-light-on-surface-variant font-body text-body-md">
          {offer.type === 'terrain' ? <><span>Titré &amp; borné</span><span className="tabular-nums">{offer.area}</span></> : <><span>{offer.bedrooms} ch.</span><span>{offer.bathrooms} sdb.</span><span className="tabular-nums">{offer.area}</span></>}
        </div>
      </SmartLink>
    </article>
  );
}