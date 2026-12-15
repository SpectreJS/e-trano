export default function PublishSection() {
  return (
    <section className="py-24 bg-surface-dark text-on-surface-dark">
      <div data-reveal className="max-w-5xl mx-auto px-5 lg:px-12 text-center flex flex-col items-center gap-6">
        <span className="font-label text-label-md uppercase tracking-widest text-accent">Propriétaires &amp; Agences</span>
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance max-w-2xl">Vous avez un bien à vendre ou à louer ?</h2>
        <p className="font-body text-body-lg text-on-surface-dark-muted max-w-xl text-pretty">Donnez de la visibilité à votre propriété et trouvez votre prochain acquéreur ou locataire.</p>
        <a href="/templates/form_annonce.html" className="mt-2 inline-flex items-center justify-center gap-2 px-8 py-4 rounded bg-accent text-on-accent hover:bg-champagne-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white transition-colors duration-state-change"><span className="font-label text-label-lg">Publier mon annonce</span></a>
      </div>
    </section>
  );
}