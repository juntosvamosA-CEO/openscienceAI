import { useState, useEffect } from 'react';
import type { SupportedLocale } from './types/i18n';
import { CASE_STUDIES } from './content/caseStudiesData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ArchitectureViewer } from './components/ArchitectureViewer';
import { HospitalityWorkbench } from './features/hospitality';
import { ADRViewer } from './components/ADRViewer';
import { SecurityComplianceView } from './components/SecurityComplianceView';
import { CredentialsView } from './components/CredentialsView';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { CaseStudiesSection } from './sections/CaseStudiesSection';
import { MethodologySection } from './sections/MethodologySection';
import { AboutSection } from './sections/AboutSection';
import { CaseStudyModal } from './sections/CaseStudyModal';
import type { CaseStudy } from './types/caseStudy';

export function App() {
  const [currentLocale, setCurrentLocale] = useState<SupportedLocale>('en');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCaseStudy(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar currentLocale={currentLocale} onLocaleChange={setCurrentLocale} />

      <main className="flex-1 space-y-24 pb-24">
        <HeroSection locale={currentLocale} />
        <CaseStudiesSection onSelectCaseStudy={setSelectedCaseStudy} />

        <section id="prototype" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HospitalityWorkbench />
        </section>

        <MethodologySection />

        <section id="architecture" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ArchitectureViewer layers={CASE_STUDIES[0].architectureLayers} />
          <ADRViewer />
        </section>

        <section id="security" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SecurityComplianceView />
        </section>

        <AboutSection />

        <section id="credentials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CredentialsView />
        </section>

        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactSection />
        </section>
      </main>

      <Footer />

      {selectedCaseStudy && (
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}
    </div>
  );
}

export default App;
