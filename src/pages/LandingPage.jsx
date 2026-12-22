import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PurposeSection from '../components/PurposeSection';
import GallerySection from '../components/GallerySection';
import DocumentsSection from '../components/DocumentsSection';
import OfficeSection from '../components/OfficeSection';
import Footer from '../components/Footer';
import LightboxModal from '../components/LightboxModal';
import { useContent } from '../hooks/useContent';

export default function LandingPage() {
  const { content } = useContent();
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <div className="site-wrapper">
      <Navbar branding={content.branding} />

      <main>
        <Hero hero={content.hero} stats={content.stats} />
        <PurposeSection purpose={content.purpose} />
        <GallerySection
          gallerySection={content.gallerySection}
          gallery={content.gallery}
          infographicsSection={content.infographicsSection}
          infographics={content.infographics}
          pillars={content.pillars}
          onSelectImage={setLightboxItem}
        />
        <DocumentsSection
          branding={content.branding}
          documents={content.documents}
          leadership={content.leadership}
        />
        <OfficeSection office={content.office} />
      </main>

      <Footer
        branding={content.branding}
        office={content.office}
        footer={content.footer}
      />

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
