import { useState, useEffect } from 'react';
import type { SupportedLocale } from './types/i18n';
import { CASE_STUDIES } from './content/caseStudiesData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ArchitectureViewer } from './components/ArchitectureViewer';
import { HospitalityWorkbench } from './features/hospitality';
import { FoodOpsWorkbench } from './features/hospitality/foodops';
import { WarehouseWorkbench } from './features/warehouse';
import { EnterpriseWorkbench } from './features/enterprise-operations';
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

        <section id="foodops" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">Flagship F&amp;B Program</div>
              <h2 className="text-2xl font-bold text-white">F&amp;B Operations Intelligence</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-xl">
              Local synthetic reference for procurement, inventory, POS theoretical consumption, breakfast replenishment,
              invoice matching and exception control. Not a live Microsoft tenant deployment.
            </p>
          </div>
          <FoodOpsWorkbench />
        </section>

        <section id="warehouse" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-mono text-teal-300 uppercase tracking-wider">
                Flagship Warehouse Program
              </div>
              <h2 className="text-2xl font-bold text-white">AI-Augmented Warehouse Operations</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-xl">
              Synthetic fulfillment intelligence laboratory (W01–W12) grounded in anonymized August 2026 field
              immersion. Not a live WMS/WES/WCS integration or measured production deployment.
            </p>
          </div>
          <WarehouseWorkbench />
        </section>

        <section id="enterprise" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-mono text-indigo-300 uppercase tracking-wider">
                Flagship Enterprise Program
              </div>
              <h2 className="text-2xl font-bold text-white">AI-Native Enterprise Operations</h2>
            </div>
            <p className="text-xs text-slate-400 max-w-xl">
              Synthetic multi-tenant ICT outsourcing laboratory (E01–E16) reconstructing a July 2026 strategic
              blueprint. Not an approved corporate strategy or live CCAI / client-system deployment.
            </p>
          </div>
          <EnterpriseWorkbench />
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
