import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import SiteFooter from '../../components/SiteFooter';
import SiteHeader from '../../components/SiteHeader';
import SmartLink from '../../components/SmartLink';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import OfferCard from '../Offres/OfferCard';
import { offers, type Offer } from '../Offres/offersData';

type OfferDetails = {
  reference: string;
  landArea: string;
  description: [string, string];
  features: string[];
  districtNote: string;
  districtLabel: string;
  gallery: [string, string];
};

const detailsById: Record<string, OfferDetails> = {
  'villa-ivandry': {
    reference: 'TAN-2026-041',
    landArea: '750 m²',
    description: [
      "Située au cœur d'une impasse résidentielle calme et sécurisée à Ivandry, cette villa d'architecte allie lignes contemporaines, matériaux nobles locaux et luminosité naturelle tout au long de la journée.",
      "Le rez-de-chaussée s'articule autour d'un vaste séjour cathédrale ouvert par de larges baies vitrées sur une terrasse en bois précieux et une piscine chauffée. À l'étage, la suite parentale dispose d'un dressing sur mesure et d'une vue dégagée sur le jardin arboré.",
    ],
    features: [
      'Piscine à débordement et pool house',
      'Installation solaire & groupe électrogène',
      "Réserve d'eau 5 000 L avec surpresseur",
      'Portail motorisé & loge gardien',
      'Stationnement couvert pour 3 véhicules',
      'Titre foncier individuel et plan conforme',
    ],
    districtNote: 'À 4 min des écoles internationales, ambassades et commerces de proximité.',
    districtLabel: 'Secteur diplomatique',
    gallery: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  'appartement-ankorondrano': {
    reference: 'TAN-2026-052',
    landArea: '—',
    description: [
      'Cet appartement lumineux offre un espace de vie contemporain au cœur d’Ankorondrano, à proximité des commerces et des principaux services du quartier.',
      'La pièce de vie ouverte et les finitions soignées en font un lieu confortable, pratique au quotidien et prêt à accueillir ses prochains locataires.',
    ],
    features: ['Séjour lumineux', 'Cuisine aménagée', 'Résidence sécurisée', 'Accès aux commerces de proximité', 'Place de stationnement', 'Dossier locatif disponible'],
    districtNote: 'À proximité des commerces, restaurants et services d’Ankorondrano.',
    districtLabel: 'Quartier central',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  'villa-nosy-be': {
    reference: 'TAN-2026-063',
    landArea: '1 200 m²',
    description: [
      'Cette villa tropicale à Nosy Be s’ouvre sur un jardin généreux et une végétation luxuriante, dans un environnement paisible à quelques minutes du littoral.',
      'Ses volumes spacieux et ses espaces extérieurs en font une propriété idéale pour profiter du cadre insulaire tout au long de l’année.',
    ],
    features: ['Piscine et terrasse extérieure', 'Jardin tropical arboré', 'Séjour ouvert sur l’extérieur', 'Stationnement privé', 'Accès sécurisé', 'Titre foncier disponible'],
    districtNote: 'À quelques minutes des plages et des commerces de Nosy Be.',
    districtLabel: 'Côte Ouest',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  'maison-ambohibao': {
    reference: 'TAN-2026-074',
    landArea: '450 m²',
    description: [
      'Installée dans un quartier résidentiel d’Ambohibao, cette maison familiale propose des espaces fonctionnels et un cadre de vie calme.',
      'La distribution des pièces convient à une vie de famille, avec un extérieur agréable et un accès rapide aux commodités du secteur.',
    ],
    features: ['Jardin privatif', 'Cuisine équipée', 'Pièces de vie séparées', 'Stationnement sur la propriété', 'Quartier résidentiel calme', 'Dossier de location disponible'],
    districtNote: 'À proximité des écoles et commerces d’Ambohibao.',
    districtLabel: 'Quartier résidentiel',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  'terrain-ambatobe': {
    reference: 'TAN-2026-085',
    landArea: '1 200 m²',
    description: [
      'Ce terrain panoramique situé à Ambatobe offre une belle opportunité de construction dans un secteur recherché d’Antananarivo.',
      'La parcelle est titrée et bornée. Sa situation en hauteur permet de profiter d’un dégagement appréciable sur les environs.',
    ],
    features: ['Titre foncier vérifié', 'Terrain borné', 'Vue dégagée', 'Accès routier', 'Réseaux à proximité', 'Dossier cadastral disponible'],
    districtNote: 'À proximité des commerces et des axes principaux d’Ambatobe.',
    districtLabel: 'Hauteurs d’Antananarivo',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85',
    ],
  },
};

function PropertyDetails({ offer }: { offer: Offer }) {
  const revealRoot = useRef<HTMLDivElement>(null);
  const [messageSent, setMessageSent] = useState(false);
  const details = detailsById[offer.id];
  const city = offer.location.split(', ').at(-1) ?? offer.location;
  const metrics = offer.type === 'terrain'
    ? [
        { label: 'Surface du terrain', value: offer.area },
        { label: 'Titre foncier', value: 'Vérifié' },
        { label: 'Bornage', value: 'Conforme' },
        { label: 'Localisation', value: city },
      ]
    : [
        { label: 'Chambres', value: String(offer.bedrooms) },
        { label: 'Salles de bain', value: String(offer.bathrooms) },
        { label: 'Surface habitable', value: offer.area },
        { label: 'Terrain', value: details.landArea },
      ];

  useScrollReveal(revealRoot);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `e-trano — ${offer.title} à ${offer.location}`;
    return () => {
      document.title = previousTitle;
    };
  }, [offer]);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessageSent(true);
  };

  return (
    <div ref={revealRoot} className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
      <SiteHeader transparentOnTop={false} activePage="offers" />
      <main className="flex-1 max-w-7xl mx-auto w-full px-5 lg:px-12 py-10">
        <nav aria-label="Fil d’Ariane" className="flex items-center gap-2 text-light-on-surface-variant font-label text-label-md mb-6">
          <SmartLink to="/offres" className="inline-flex items-center gap-1 hover:text-light-on-surface"><span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span><span>Retour aux résultats</span></SmartLink>
          <span aria-hidden="true">/</span><span>{city}</span><span aria-hidden="true">/</span><span className="text-light-on-surface">{offer.location.split(',')[0]}</span>
        </nav>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-12" aria-label="Galerie photos">
          <div data-reveal className="lg:col-span-8 aspect-[16/10] rounded-md overflow-hidden bg-light-surface-container-low">
            <img src={offer.image} alt={offer.imageAlt} className="w-full h-full object-cover" />
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            {details.gallery.map((image, index) => <div data-reveal key={image} className="relative aspect-[16/10] lg:aspect-auto lg:h-full rounded-md overflow-hidden bg-light-surface-container-low"><img src={image} alt={`${offer.title}, vue ${index + 2}`} className="w-full h-full object-cover" />{index === 1 && <span className="absolute bottom-4 right-4 px-3 py-1.5 rounded bg-surface-dark/85 text-pure-white font-label text-label-md">12 photos</span>}</div>)}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col gap-10">
            <header className="flex flex-col gap-4 pb-8 border-b border-light-outline-variant">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3.5 py-1 rounded-full font-label text-label-md ${offer.status === 'À vendre' ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-high text-light-on-surface'}`}>{offer.status}</span>
                <span className="px-3.5 py-1 rounded-full bg-accent-tint text-on-accent-tint font-label text-label-md inline-flex items-center gap-1.5"><span className="material-symbols-outlined text-[15px]" aria-hidden="true">verified</span>Propriété vérifiée</span>
                <span className="font-label text-label-md text-light-on-surface-variant">Réf. {details.reference}</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <div><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">{offer.location}</span><h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface mt-1">{offer.title}</h1></div>
                <p className="font-display text-headline-lg text-light-on-surface tabular-nums">{offer.price}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {metrics.map((metric) => <div key={metric.label} className="p-4 rounded bg-light-surface-container border border-light-outline-variant"><span className="font-label text-label-md text-light-on-surface-variant block">{metric.label}</span><span className="font-headline text-headline-md text-light-on-surface tabular-nums">{metric.value}</span></div>)}
              </div>
            </header>

            <section data-reveal className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-light-on-surface">À propos de cette propriété</h2>
              <div className="flex flex-col gap-4 font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">{details.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>

            <section data-reveal className="flex flex-col gap-5 pt-8 border-t border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">Caractéristiques du logement</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {details.features.map((feature, index) => <div key={feature} className="flex items-center gap-3 p-3.5 rounded bg-light-surface-container border border-light-outline-variant"><span className="material-symbols-outlined text-accent-deep" aria-hidden="true">{['pool', 'solar_power', 'water_drop', 'security', 'garage', 'description'][index]}</span><span className="font-body text-body-md">{feature}</span></div>)}
              </div>
            </section>

            <section data-reveal className="flex flex-col gap-4 pt-8 border-t border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">Localisation — {offer.location}</h2>
              <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3"><span className="material-symbols-outlined text-accent-deep mt-0.5" aria-hidden="true">location_on</span><div><p className="font-body text-title-md text-light-on-surface">{offer.location}</p><p className="font-body text-body-md text-light-on-surface-variant">{details.districtNote}</p></div></div>
                <span className="px-3.5 py-1.5 rounded bg-light-surface-container border border-light-outline font-label text-label-md">{details.districtLabel}</span>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div data-reveal className="lg:sticky lg:top-28 bg-light-surface-container rounded-md border border-light-outline-variant p-6 flex flex-col gap-6">
              <div className="flex items-center gap-4 pb-5 border-b border-light-outline-variant">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85" alt="Miora Rasoanaivo, conseillère e-trano" className="w-14 h-14 rounded-full object-cover border border-light-outline-variant" />
                <div><span className="font-label text-label-md uppercase tracking-wider text-accent-deep">Agence partenaire</span><h2 className="font-headline text-headline-md text-light-on-surface">Miora Rasoanaivo</h2><p className="font-body text-body-md text-light-on-surface-variant">Ivandry Immobilier Conseil</p></div>
              </div>
              <a href="https://wa.me/261340000000" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-success text-on-success hover:opacity-95 font-label text-label-lg transition-opacity"><span className="material-symbols-outlined text-[20px]" aria-hidden="true">chat</span><span>Contacter sur WhatsApp</span></a>
              <form onSubmit={submitContact} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5"><span className="font-label text-label-md text-light-on-surface">Votre nom</span><input type="text" required placeholder="Ex. Hery Andriamanana" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md focus:border-accent focus:ring-1 focus:ring-accent" /></label>
                <label className="flex flex-col gap-1.5"><span className="font-label text-label-md text-light-on-surface">Email ou téléphone</span><input type="text" required placeholder="+261 34 00 000 00" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md focus:border-accent focus:ring-1 focus:ring-accent" /></label>
                <label className="flex flex-col gap-1.5"><span className="font-label text-label-md text-light-on-surface">Message</span><textarea rows={3} defaultValue={`Bonjour, je souhaite organiser une visite de ${offer.title} à ${offer.location}.`} className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md focus:border-accent focus:ring-1 focus:ring-accent" /></label>
                {messageSent && <p role="status" className="font-body text-body-md text-success">Votre demande a bien été enregistrée.</p>}
                <button type="submit" className="w-full px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-obsidian-ink/90 font-label text-label-lg transition-colors">Demander une visite</button>
              </form>
            </div>
          </aside>
        </div>

        <section className="mt-20 pt-14 border-t border-light-outline-variant">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface mb-8">Biens similaires</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">{offers.filter((candidate) => candidate.id !== offer.id).slice(0, 3).map((candidate) => <OfferCard key={candidate.id} offer={candidate} />)}</div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function DetailsOffresPage() {
  const { id } = useParams();
  const offer = offers.find((candidate) => candidate.id === id);

  if (!offer) return <Navigate to="/offres" replace />;

  return <PropertyDetails key={offer.id} offer={offer} />;
}