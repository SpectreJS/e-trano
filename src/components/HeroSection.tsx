export default function HeroSection() {
  return (
    <section className="relative min-h-[820px] flex flex-col justify-end pb-16 pt-32 bg-surface-dark text-on-surface-dark overflow-hidden">
      <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85" alt="Villa contemporaine avec piscine à Madagascar entourée d'une végétation tropicale" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/70 to-surface-dark/55" aria-hidden="true" />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-12 flex flex-col gap-10">
        <div className="max-w-3xl flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-accent-tint">Madagascar — Collection Architecturale</span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-pure-white text-balance">Le lieu où commence votre prochaine histoire.</h1>
          <p className="font-body text-body-lg text-pure-white max-w-xl text-pretty">Découvrez des propriétés d'exception à vendre et à louer partout à Madagascar.</p>
        </div>
        <form data-reveal action="/offres" method="get" className="bg-light-surface-container text-light-on-surface rounded-md p-4 lg:p-5 border border-light-outline-variant">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">Transaction</span>
              <div className="grid grid-cols-2 rounded border border-light-outline bg-light-surface-container-low p-1 gap-1">
                <label className="cursor-pointer text-center"><input type="radio" name="tx" value="vente" defaultChecked className="sr-only peer" /><span className="block py-2 px-2 rounded-sm font-label text-label-md peer-checked:bg-light-primary peer-checked:text-light-on-primary text-light-on-surface transition-colors">Acheter</span></label>
                <label className="cursor-pointer text-center"><input type="radio" name="tx" value="location" className="sr-only peer" /><span className="block py-2 px-2 rounded-sm font-label text-label-md peer-checked:bg-light-primary peer-checked:text-light-on-primary text-light-on-surface transition-colors">Louer</span></label>
              </div>
            </div>
            <label className="lg:col-span-2 flex flex-col gap-1.5"><span className="font-label text-label-md text-light-on-surface-variant">Type de bien</span><select name="type" className="w-full rounded border border-light-outline bg-light-surface-container px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent"><option value="">Tous les biens</option><option value="villa">Villa</option><option value="maison">Maison</option><option value="appartement">Appartement</option><option value="studio">Studio</option><option value="terrain">Terrain</option></select></label>
            <label className="lg:col-span-2 flex flex-col gap-1.5"><span className="font-label text-label-md text-light-on-surface-variant">Localisation</span><select name="ville" className="w-full rounded border border-light-outline bg-light-surface-container px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent"><option value="">Tout Madagascar</option><option value="antananarivo">Antananarivo</option><option value="nosy-be">Nosy Be</option><option value="toamasina">Toamasina</option><option value="mahajanga">Mahajanga</option><option value="antsirabe">Antsirabe</option><option value="toliara">Toliara</option><option value="fianarantsoa">Fianarantsoa</option></select></label>
            <div className="lg:col-span-3 grid grid-cols-2 gap-2">
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md text-light-on-surface-variant">Budget min</span><input type="text" name="min" placeholder="150 M Ar" className="w-full rounded border border-light-outline bg-light-surface-container px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant tabular-nums focus:border-accent focus:ring-1 focus:ring-accent" /></label>
              <label className="flex flex-col gap-1.5"><span className="font-label text-label-md text-light-on-surface-variant">Budget max</span><input type="text" name="max" placeholder="1,5 Md Ar" className="w-full rounded border border-light-outline bg-light-surface-container px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant tabular-nums focus:border-accent focus:ring-1 focus:ring-accent" /></label>
            </div>
            <button type="submit" className="lg:col-span-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-obsidian-ink/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors duration-state-change"><span className="material-symbols-outlined text-[18px]" aria-hidden="true">search</span><span className="font-label text-label-lg">Explorer les biens</span></button>
          </div>
        </form>
        <div className="flex items-center justify-between pt-2">
          <a href="#biens" className="inline-flex items-center gap-3 text-pure-white/80 hover:text-pure-white transition-colors"><span className="scroll-cue material-symbols-outlined text-[20px]" aria-hidden="true">south</span><span className="font-label text-label-md uppercase tracking-widest">Découvrir la sélection</span></a>
          <span className="hidden sm:inline-block font-label text-label-md text-pure-white/75 tabular-nums">320+ propriétés à travers l'île</span>
        </div>
      </div>
    </section>
  );
}