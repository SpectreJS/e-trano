export type Agency = {
  id: string;
  name: string;
  city: string;
  cityKey: string;
  region: string;
  count: number;
  partner: boolean;
  image: string;
  imageAlt: string;
  description: string;
  phone: string;
  email: string;
};

export const agencies: Agency[] = [
  {
    id: 'ivandry-immobilier-conseil', name: 'Ivandry Immobilier Conseil', city: 'Antananarivo', cityKey: 'antananarivo', region: 'Ivandry', count: 34, partner: true,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Résidence contemporaine à Ivandry, Antananarivo',
    description: "Spécialiste des villas contemporaines, résidences diplomatiques et terrains titrés dans les quartiers nord d'Antananarivo.",
    phone: '+261 34 11 240 10', email: 'contact@ivandry-conseil.mg',
  },
  {
    id: 'nosy-be-archipel-realty', name: 'Nosy Be Archipel Realty', city: 'Nosy Be', cityKey: 'nosy-be', region: 'Diana', count: 28, partner: true,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Villa au cœur de Nosy Be',
    description: "Accompagnement sur mesure pour l'achat et la location de villas balnéaires, domaines côtiers et projets hôteliers à Nosy Be.",
    phone: '+261 32 45 812 00', email: 'hello@nosybe-archipel.mg',
  },
  {
    id: 'atelier-foncier-hautes-terres', name: 'Atelier Foncier Hautes Terres', city: 'Antananarivo', cityKey: 'antananarivo', region: 'Ankorondrano', count: 46, partner: true,
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Appartement de standing à Ankorondrano',
    description: "Appartements de standing, bureaux et ensembles résidentiels neufs au cœur du pôle économique d'Ankorondrano.",
    phone: '+261 34 08 590 33', email: 'atelier@hautesterres.mg',
  },
  {
    id: 'toamasina-littoral-habitat', name: 'Toamasina Littoral Habitat', city: 'Toamasina', cityKey: 'toamasina', region: 'Atsinanana', count: 19, partner: true,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Maison contemporaine à Toamasina',
    description: 'Gestion locative, propriétés familiales et terrains commerciaux sur la côte est et le boulevard Ratsimilaho.',
    phone: '+261 33 14 702 88', email: 'contact@littoral-habitat.mg',
  },
  {
    id: 'boeny-patrimoine-immobilier', name: 'Boeny Patrimoine Immobilier', city: 'Mahajanga', cityKey: 'mahajanga', region: 'Boeny', count: 14, partner: false,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Propriété résidentielle à Mahajanga',
    description: 'Villas de bord de mer, résidences secondaires et parcelles viabilisées vers Grand Pavois et Amborovy.',
    phone: '+261 34 62 310 45', email: 'info@boeny-patrimoine.mg',
  },
  {
    id: 'vakinankaratra-demeures', name: 'Vakinankaratra Demeures', city: 'Antsirabe', cityKey: 'antsirabe', region: 'Vakinankaratra', count: 9, partner: true,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85', imageAlt: 'Demeure de caractère à Antsirabe',
    description: "Maisons de caractère, domaines agricoles et terrains constructibles dans la ville d'eau et ses environs.",
    phone: '+261 34 29 441 72', email: 'conseil@vakinankaratra-immo.mg',
  },
];