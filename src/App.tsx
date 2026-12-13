import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BrandStrip } from './components/BrandStrip';
import { AboutSection } from './components/AboutSection';
import { WhyWorkSection } from './components/WhyWorkSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ReelsSection } from './components/ReelsSection';
import { CollaborationsSection } from './components/CollaborationsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedProjectType, setPreselectedProjectType] = useState<string>('Personal Brand Strategy');
  const [preselectedNote, setPreselectedNote] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const mapServiceToProjectType = (serviceTitle: string) => {
    const upper = serviceTitle.toUpperCase();
    if (upper.includes('BLOG') || upper.includes('CONTENT CREATION')) {
      return 'Blog & Content Creation';
    }
    if (upper.includes('REELS') || upper.includes('VIDEO')) {
      return 'Reels & Short-Form Video';
    }
    if (upper.includes('COMPLETE')) {
      return 'Complete Brand Experience';
    }
    return 'Personal Brand Strategy';
  };

  const handleServiceSelect = (serviceTitle: string) => {
    setPreselectedProjectType(mapServiceToProjectType(serviceTitle));
    setPreselectedNote(`Interested in learning more about ${serviceTitle.toLowerCase()}.`);
    scrollToSection('contact');
  };

  const handleCollaborationSelect = (categoryTitle: string) => {
    setPreselectedProjectType('Brand Collaboration');
    setPreselectedNote(`Exploring a ${categoryTitle.toLowerCase()} partnership with Alina Moreau.`);
    scrollToSection('contact');
  };

  const handlePortfolioCommission = (note: string) => {
    setPreselectedProjectType('Complete Brand Experience');
    setPreselectedNote(note);
    scrollToSection('contact');
  };

  const handleReelsCommission = () => {
    setPreselectedProjectType('Reels & Short-Form Video');
    setPreselectedNote('Interested in commissioning a Reels / Shorts production series.');
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#FCE9E8] text-[#302722]">
      <Header onWorkTogether={() => scrollToSection('contact')} />

      <main>
        <Hero
          onExploreWorld={() => scrollToSection('about')}
          onWorkWithMe={() => scrollToSection('contact')}
        />
        <BrandStrip />
        <AboutSection onEnquire={() => scrollToSection('contact')} />
        <WhyWorkSection />
        <ServicesSection onSelectService={handleServiceSelect} />
        <PortfolioSection onCommissionWork={handlePortfolioCommission} />
        <ReelsSection onCommissionReels={handleReelsCommission} />
        <CollaborationsSection onDiscussCollaboration={handleCollaborationSelect} />
        <TestimonialsSection />
        <ContactSection
          preselectedProjectType={preselectedProjectType}
          preselectedNote={preselectedNote}
        />
      </main>

      <Footer />
    </div>
  );
}
