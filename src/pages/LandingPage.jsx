import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ImpactSection from '../components/ImpactSection';
import ActionCardsSection from '../components/ActionCardsSection';
import FoundersSection from '../components/FoundersSection';
import FrameworkSection from '../components/FrameworkSection';
import DocumentsSection from '../components/DocumentsSection';
import JoinBannerSection from '../components/JoinBannerSection';
import Footer from '../components/Footer';
import LightboxModal from '../components/LightboxModal';
import ContactModal from '../components/ContactModal';
import SearchModal from '../components/SearchModal';
import { useContent } from '../hooks/useContent';

export default function LandingPage() {
  const { content } = useContent();
  const [lightboxItem, setLightboxItem] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactCategory, setContactCategory] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openContact = (category = '') => {
    setContactCategory(category);
    setContactOpen(true);
  };

  const navigateToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="site-wrapper">
      <Navbar
        branding={content.branding}
        onOpenContact={openContact}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        <Hero
          hero={content.hero}
          gallery={content.gallery}
          onOpenContact={openContact}
        />

        <ImpactSection
          branding={content.branding}
          purpose={content.purpose}
          onOpenDossier={() => navigateToSection('documents')}
        />

        <ActionCardsSection
          gallery={content.gallery}
          onOpenContact={openContact}
        />

        <FoundersSection leadership={content.leadership} />

        <FrameworkSection
          infographics={content.infographics}
          onSelectImage={setLightboxItem}
        />

        <DocumentsSection
          branding={content.branding}
          documents={content.documents}
        />

        <JoinBannerSection onOpenContact={openContact} />
      </main>

      <Footer
        branding={content.branding}
        office={content.office}
        onOpenContact={openContact}
      />

      <button
        type="button"
        className={`floating-top-btn ${showTop ? 'visible' : ''}`}
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={20} />
      </button>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />

      <ContactModal
        open={contactOpen}
        defaultCategory={contactCategory}
        branding={content.branding}
        office={content.office}
        onClose={() => setContactOpen(false)}
      />

      <SearchModal
        open={searchOpen}
        content={content}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateToSection}
      />
    </div>
  );
}
