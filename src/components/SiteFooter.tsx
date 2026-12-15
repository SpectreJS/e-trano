const footerGroups = [
  { title: 'Découvrir', links: [['Acheter', './liste_offres.html?tx=vente'], ['Louer', './liste_offres.html?tx=location'], ['Terrains', './liste_offres.html?type=terrain']] },
  { title: 'Destinations', links: [['Antananarivo', './liste_offres.html?ville=antananarivo'], ['Nosy Be', './liste_offres.html?ville=nosy-be'], ['Toamasina', './liste_offres.html?ville=toamasina']] },
  { title: 'Professionnels', links: [['Agences immobilières', './liste_agence.html'], ['Déposer une annonce', './form_annonce.html']] },
  { title: 'Informations', links: [['À propos', './accueil.html#apropos'], ['Contact', './accueil.html#contact'], ["Conditions d'utilisation", './accueil.html#conditions'], ['Confidentialité', './accueil.html#confidentialite']] },
];

export default function SiteFooter() {
  return (
    <footer className="bg-light-surface-container border-t border-light-outline-variant pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-light-outline-variant">
          <div className="lg:col-span-1 flex flex-col gap-4"><a href="/" className="font-display text-headline-md tracking-widest uppercase text-light-on-surface">TANORA</a><p className="font-body text-body-md text-light-on-surface-variant text-pretty">Plateforme immobilière architecturale dédiée à Madagascar.</p><div className="flex items-center gap-3 pt-1">
            <a href="#instagram" aria-label="Instagram TANORA" className="w-9 h-9 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface hover:border-accent hover:text-accent-deep transition-colors"><span className="font-label text-label-md">IG</span></a><a href="#linkedin" aria-label="LinkedIn TANORA" className="w-9 h-9 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface hover:border-accent hover:text-accent-deep transition-colors"><span className="font-label text-label-md">IN</span></a><a href="#facebook" aria-label="Facebook TANORA" className="w-9 h-9 rounded-full border border-light-outline flex items-center justify-center text-light-on-surface hover:border-accent hover:text-accent-deep transition-colors"><span className="font-label text-label-md">FB</span></a>
          </div></div>
          {footerGroups.map((group) => <div key={group.title} className="flex flex-col gap-3"><h3 className="font-label text-label-md uppercase tracking-widest text-light-on-surface">{group.title}</h3>{group.links.map(([label, href]) => <a key={label} href={href} className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface">{label}</a>)}</div>)}
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-light-on-surface-variant font-body text-body-md"><p>© 2026 TANORA. Tous droits réservés.</p><p>Conçu pour le marché immobilier de Madagascar</p></div>
      </div>
    </footer>
  );
}