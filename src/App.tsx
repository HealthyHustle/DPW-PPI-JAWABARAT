import { MotionConfig } from 'framer-motion';
import { ContentProvider } from './context/ContentContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OrganizationCarousel } from './components/OrganizationCarousel';
import { MemberCarousel } from './components/MemberCarousel';
import { DocumentationSection } from './components/DocumentationSection';
import { NewsSection } from './components/NewsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { DelegationCarousel } from './components/DelegationCarousel';
import { CollaborationSection } from './components/CollaborationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <ContentProvider>
      <MotionConfig reducedMotion="user">
      <LoadingScreen />
      <div className="min-h-screen bg-cream text-ink">
        <a
          href="#main-content"
          className="bg-cta-gradient fixed left-4 top-4 z-50 -translate-y-24 rounded-full px-4 py-2 text-xs font-bold text-white shadow-pill transition focus:translate-y-0"
        >
          Langsung ke konten utama
        </a>

        <Navbar />

        <main id="main-content">
          {/* Slide 1 — Beranda & Informasi Organisasi */}
          <HeroSection />

          {/* Slide 2 — Struktur Organisasi */}
          <OrganizationCarousel />

          {/* Slide 3 — Anggota DPW Jawa Barat */}
          <MemberCarousel />

          {/* Slide 4 — Dokumentasi Kegiatan & Berita Terbaru */}
          <DocumentationSection />
          <NewsSection />

          {/* Slide 5 — Program Strategis & Roadmap */}
          <RoadmapSection />

          {/* Slide 6 — Delegasi & Kolaborasi */}
          <section id="kolaborasi" className="relative scroll-mt-20 bg-white pb-6">
            <DelegationCarousel />
            <CollaborationSection />
            <ContactSection />
          </section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
    </ContentProvider>
  );
}

export default App;
