import { useRef } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import PropertySection from './components/PropertySection';
import DestinationSection from './components/DestinationSection';
import ValuesSection from './components/ValuesSection';
import PublishSection from './components/PublishSection';
import SiteFooter from './components/SiteFooter';
import OffersPage from './pages/Offres/OffersPage';
import DetailsOffresPage from './pages/DetailsOffres/DetailsOffresPage';
import AgencesPage from './pages/Agences/AgencesPage';
import AgencyDetailsPage from './pages/Agences/AgencyDetailsPage';
import { useScrollReveal } from './hooks/useScrollReveal';
import './styles/main.scss';

function HomePage() {
  const revealRoot = useRef<HTMLDivElement>(null);
  useScrollReveal(revealRoot);

  return (
    <div ref={revealRoot} className="min-h-[1024px] flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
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

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/accueil.html" element={<HomePage />} />
      <Route path="/offres" element={<OffersPage />} />
      <Route path="/liste_offres.html" element={<OffersPage />} />
      <Route path="/offres/:id" element={<DetailsOffresPage />} />
      <Route path="/agences" element={<AgencesPage />} />
      <Route path="/agences/:id" element={<AgencyDetailsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}