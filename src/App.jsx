import { useEffect, useState } from 'react';
import AOS from 'aos';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { MobileNavigation } from './components/MobileNavigation';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Mission } from './sections/Mission';
import { Programmes } from './sections/Programmes';
import { Education } from './sections/Education';
import { HealthcareAwareness } from './sections/HealthcareAwareness';
import { FoodSupport } from './sections/FoodSupport';
import { Empowerment } from './sections/Empowerment';
import { Environment } from './sections/Environment';
import { Inclusion } from './sections/Inclusion';
import { Impact } from './sections/Impact';
import { CommunityMethodology } from './sections/CommunityMethodology';
import { Campaigns } from './sections/Campaigns';
import { CommunityStories } from './sections/CommunityStories';
import { VolunteerParticipation } from './sections/VolunteerParticipation';
import { CorporateCollaboration } from './sections/CorporateCollaboration';
import { Events } from './sections/Events';
import { Transparency } from './sections/Transparency';
import { ContributionExperience } from './sections/ContributionExperience';
import { About } from './sections/About';
import { Governance } from './sections/Governance';
import { Team } from './sections/Team';
import { Gallery } from './sections/Gallery';
import { Insights } from './sections/Insights';
import { CommunityFeedback } from './sections/CommunityFeedback';
import { FAQ } from './sections/FAQ';
import { ParticipationBanner } from './sections/ParticipationBanner';
import { Contact } from './sections/Contact';

const TRACKED_NAV_SECTIONS = [
  'home',
  'mission',
  'programmes',
  'impact',
  'volunteers',
  'about',
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
      disable: prefersReducedMotion,
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 560);

      const scrollOffset = window.scrollY + 140;
      let current = 'home';

      for (const id of TRACKED_NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3E8] text-[#26332D]">
      {/* Accessible Skip-to-Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-[10px] focus:bg-[#125652] focus:text-white focus:font-semibold focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
      />

      <main id="main-content" className="flex-1">
        <Hero />
        <Mission />
        <Programmes />
        <Education />
        <HealthcareAwareness />
        <FoodSupport />
        <Empowerment />
        <Environment />
        <Inclusion />
        <Impact />
        <CommunityMethodology />
        <Campaigns />
        <CommunityStories />
        <VolunteerParticipation />
        <CorporateCollaboration />
        <Events />
        <Transparency />
        <ContributionExperience />
        <About />
        <Governance />
        <Team />
        <Gallery />
        <Insights />
        <CommunityFeedback />
        <FAQ />
        <ParticipationBanner />
        <Contact />
      </main>

      <Footer />

      {showBackToTop && (
        <a
          href="#home"
          aria-label="Back to top"
          className="focus-ring fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-[#125652] hover:bg-[#1D6A61] text-white shadow-lg border border-white/20 transition-all"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
