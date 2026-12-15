import SmartLink from '../../components/SmartLink';
import type { Agency } from './agenciesData';

export default function AgencyCard({ agency }: { agency: Agency }) {
  return (
    <article data-reveal className="agency-card bg-light-surface-container rounded-md overflow-hidden border border-light-outline-variant hover:border-accent transition-colors flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-container-low">
        <img src={agency.image} alt={agency.imageAlt} className="w-full h-full object-cover" />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface font-label text-label-md tabular-nums">{agency.count} biens disponibles</span>
      </div>
      <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md uppercase tracking-wider text-accent-deep">{agency.region}, {agency.city}</span>
            {agency.partner && <span className="inline-flex items-center gap-1 font-label text-label-md text-accent-deep" title="Agence partenaire vérifiée"><span className="material-symbols-outlined text-[16px]" aria-hidden="true">verified</span><span>Partenaire</span></span>}
          </div>
          <h2 className="font-headline text-headline-md text-light-on-surface">{agency.name}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{agency.description}</p>
        </div>
        <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
          <div className="flex flex-col gap-1 text-light-on-surface-variant font-body text-body-md">
            <a href={`tel:${agency.phone.replaceAll(' ', '')}`} className="inline-flex items-center gap-2 tabular-nums hover:text-light-on-surface"><span className="material-symbols-outlined text-[16px] text-accent-deep" aria-hidden="true">call</span>{agency.phone}</a>
            <a href={`mailto:${agency.email}`} className="inline-flex items-center gap-2 hover:text-light-on-surface"><span className="material-symbols-outlined text-[16px] text-accent-deep" aria-hidden="true">mail</span>{agency.email}</a>
          </div>
          <SmartLink to={`/agences/${agency.id}`} className="mt-1 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-obsidian-ink/90 font-label text-label-lg transition-colors">Voir l'agence</SmartLink>
        </div>
      </div>
    </article>
  );
}