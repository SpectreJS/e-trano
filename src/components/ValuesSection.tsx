const benefits = [
  { icon: 'layers', title: 'Annonces centralisées', description: "L'ensemble des biens résidentiels et terrains de qualité réunis sur une seule plateforme." },
  { icon: 'tune', title: 'Recherche simple et rapide', description: 'Filtrez par quartier, budget en Ariary et critères architecturaux en quelques secondes.' },
  { icon: 'verified', title: 'Propriétés vérifiées', description: "Chaque bien labellisé a fait l'objet d'un contrôle documentaire et d'une visite sur place." },
  { icon: 'handshake', title: 'Mise en relation directe', description: 'Échangez sans intermédiaire superflu avec les propriétaires et agences partenaires.' },
];

export default function ValuesSection() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-5 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div data-reveal className="lg:col-span-6"><div className="aspect-[4/3] rounded-md overflow-hidden border border-light-outline-variant"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85" alt="Détail architectural e-trano en pierre naturelle et bois" className="w-full h-full object-cover" /></div></div>
        <div className="lg:col-span-6 flex flex-col gap-8">
          <div className="flex flex-col gap-3"><span className="font-label text-label-md uppercase tracking-widest text-accent-deep">L'exigence e-trano</span><h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">Votre projet immobilier mérite le bon endroit.</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">{benefits.map((benefit) => <div data-reveal key={benefit.title} className="flex flex-col gap-2 pt-4 border-t border-light-outline-variant"><span className="material-symbols-outlined text-[22px] text-accent-deep" aria-hidden="true">{benefit.icon}</span><h3 className="font-body text-title-md text-light-on-surface">{benefit.title}</h3><p className="font-body text-body-md text-light-on-surface-variant text-pretty">{benefit.description}</p></div>)}</div>
        </div>
      </div>
    </section>
  );
}