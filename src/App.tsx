import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import PropertySection from './components/PropertySection';
import DestinationSection from './components/DestinationSection';
import ValuesSection from './components/ValuesSection';
import PublishSection from './components/PublishSection';
import SiteFooter from './components/SiteFooter';
import OffersPage from './pages/Offres/OffersPage';
import './styles/main.scss';

export default function App() {
  if (window.location.pathname.endsWith('/liste_offres.html')) {
    return <OffersPage />;
  }

  return (
    <div className="min-h-[1024px] flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <PropertySection />
        <DestinationSection />
        <ValuesSection />
        <PublishSection />
      </main>
      <SiteFooter />
    </div>
  );
}