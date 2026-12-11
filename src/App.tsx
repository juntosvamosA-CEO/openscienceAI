import { useState, useEffect } from 'react';
import type { SupportedLocale } from './types/i18n';
import { i18nRegistry } from './types/i18n';
import { CASE_STUDIES } from './content/caseStudiesData';
import { OPEN_SCIENCE_PRINCIPLES } from './content/openScienceData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EvidenceBadge } from './components/EvidenceBadge';
import { ArchitectureViewer } from './components/ArchitectureViewer';
import { HospitalityWorkbench } from './components/HospitalityWorkbench';
import { ADRViewer } from './components/ADRViewer';
import { SecurityComplianceView } from './components/SecurityComplianceView';
import { CredentialsView } from './components/CredentialsView';
import { ContactSection } from './components/ContactSection';
import type { CaseStudy } from './types/caseStudy';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';

export function App() {
  const [currentLocale, setCurrentLocale] = useState<SupportedLocale>('en');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const t = i18nRegistry[currentLocale];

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
      {/* Top Navigation */}
      <Navbar currentLocale={currentLocale} onLocaleChange={setCurrentLocale} />

      <main className="flex-1 space-y-24 pb-24">
        {/* HERO SECTION */}
        <section id="home" className="relative pt-16 md:pt-24 pb-12 overflow-hidden">
          {/* Subtle geometric grid background */}
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-6">
              {/* NASA Open Science / Engineering Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-cyan-800/60 text-cyan-300 text-xs font-mono font-medium shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.hero.badge}</span>
              </div>

              {/* Professional Title & Positioning */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                AI & Systems Architecture, Cloud & Digital Transformation
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                {t.hero.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#prototype"
                  className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2"
                >
                  <span>{t.hero.ctaDemo}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#methodology"
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                >
                  <span>{t.hero.ctaMethodology}</span>
                </a>
              </div>

              {/* Architecture & Verification Ticker */}
              <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block">Flagship Case Study</span>
                  <span className="text-white font-bold text-sm">Hospitality Intel</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Financial Logic</span>
                  <span className="text-cyan-400 font-bold text-sm">Exact Integer Cents</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Automated Tests</span>
                  <span className="text-emerald-400 font-bold text-sm">37 / 37 Passing</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Privacy Framework</span>
                  <span className="text-purple-400 font-bold text-sm">GDPR Art. 25</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED CASE STUDIES SECTION */}
        <section id="case-studies" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
                <Layers className="w-4 h-4" />
                <span>Selected Architectural Work</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                Engineering Case Studies & Systems Design
              </h2>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Each project is classified with transparent maturity tiers, strict anonymization, and verifiable evidence registers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.map((project) => (
              <div
                key={project.id}
                className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-slate-700 transition-all hover:shadow-xl group"
              >
                <div>
                  {/* Category & Maturity badge */}
                  <div className="flex items-center justify-between text-xs font-mono mb-3">
                    <span className="text-cyan-400 font-semibold">{project.category}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-950 border border-slate-800 text-slate-300">
                      {project.maturity}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug mb-2">
                    {project.publicAlternativeTitle}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed mb-6 line-clamp-3">
                    {project.executiveSummary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 text-[11px] font-mono border border-slate-850"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedCaseStudy(project)}
                    className="text-xs font-mono font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    <span>Inspect Case Study</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {project.demoAvailable && (
                    <a
                      href="#prototype"
                      className="px-2.5 py-1 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800 text-[10px] font-mono font-bold hover:bg-cyan-900 transition-colors"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Reusable Project Template Card Banner */}
          <div className="mt-8 p-6 bg-slate-950/60 border border-slate-800/80 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-semibold text-slate-400 uppercase">
                Modular Monorepo Structure
              </span>
              <h4 className="text-base font-bold text-white">
                Reusable Engineering Case Study Template (`_project-template`)
              </h4>
              <p className="text-xs text-slate-400 max-w-xl">
                Ready for future project additions across AI Systems Engineering, Cloud Architecture, Cybersecurity, and Applied Analytics without restructuring the portfolio.
              </p>
            </div>
            <a
              href="#architecture"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono rounded-xl shrink-0 transition-colors text-center"
            >
              View Repository ADRs
            </a>
          </div>
        </section>

        {/* FLAGSHIP INTERACTIVE PROTOTYPE WORKBENCH */}
        <section id="prototype" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HospitalityWorkbench />
        </section>

        {/* OPEN SCIENCE METHODOLOGY SECTION */}
        <section id="methodology" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-sm space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>NASA Open Science 101 Alignment</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  Research Rigor & Epistemic Honesty
                </h2>
              </div>
              <p className="text-xs text-slate-400 max-w-md">
                We reject fabricated portfolio metrics and unsupported claims. Every architecture decision and performance assertion adheres to the NASA Open Science lifecycle.
              </p>
            </div>

            {/* Principles Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {OPEN_SCIENCE_PRINCIPLES.map((principle) => (
                <div
                  key={principle.title}
                  className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl flex flex-col justify-between text-xs"
                >
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 mb-2 inline-block">
                      {principle.badge}
                    </span>
                    <h3 className="font-bold text-white text-sm mb-1">{principle.title}</h3>
                    <p className="text-slate-400 leading-relaxed mb-3 text-[11px]">
                      {principle.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-900 text-[10px] font-mono text-cyan-400/90">
                    {principle.implementationInPortfolio}
                  </div>
                </div>
              ))}
            </div>

            {/* Evidence Taxonomy Ribbon */}
            <div className="p-5 bg-slate-950/90 border border-slate-800 rounded-2xl space-y-3">
              <span className="font-mono text-xs font-bold text-slate-300 uppercase">
                9-Tier Evidence Classification Taxonomy
              </span>
              <p className="text-xs text-slate-400">
                In adherence to open science research standards, all claims are explicitly tagged so reviewers can immediately distinguish verified code from theoretical proposals:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Publicly Documented',
                  'Directly Observed',
                  'Measured',
                  'Tested',
                  'Implemented in Prototype',
                  'User-Reported',
                  'Inferred',
                  'Proposed',
                  'Not Verified',
                ].map((tier) => (
                  <EvidenceBadge key={tier} category={tier as any} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ARCHITECTURE & DECISION RECORDS */}
        <section id="architecture" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 6-Layer Architecture Stack */}
          <ArchitectureViewer layers={CASE_STUDIES[0].architectureLayers} />

          {/* ADR Viewer */}
          <ADRViewer />
        </section>

        {/* SECURITY & GOVERNANCE */}
        <section id="security" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SecurityComplianceView />
        </section>

        {/* ABOUT & EXPERIENCE SECTION */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  <Terminal className="w-4 h-4" />
                  <span>Engineering Background & Capabilities</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  Professional Experience & Engineering Competence
                </h2>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Pragmatic Problem Solver & Systems Architect
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Bio Statement */}
              <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>
                  Technology professional operating at the intersection of <strong>AI Systems Architecture, Cloud Computing, Workflow Automation, and Digital Transformation</strong>. Professional experience spans enterprise technical support, SaaS operations, international business environments, cloud infrastructure, and operational process improvement.
                </p>
                <p>
                  Rather than treating software as static code or marketing mockups, the focus is on a practical, high-leverage engineering capability: <strong>turning complex, fragmented operational problems into structured, secure, measurable, and scalable technology solutions</strong>.
                </p>
                <p>
                  Passionate about applying <strong>NASA Open Science 101 principles</strong> (transparency, FAIR data, reproducibility, and epistemic honesty) to commercial software engineering—ensuring that every technical proposal is supported by auditable evidence and reproducible code.
                </p>
              </div>

              {/* Core Competencies Matrix */}
              <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block mb-2">
                  Technical Competencies Matrix
                </span>
                <div className="space-y-2 text-xs font-mono">
                  {[
                    { label: 'AI & Systems Architecture', desc: 'Governed LLM orchestration, RAG, Human-in-the-Loop workflows' },
                    { label: 'Cloud Infrastructure', desc: 'Google Cloud Run, Firebase, Docker, REST/Webhook gateways' },
                    { label: 'Deterministic Software', desc: 'Integer-cents financial logic, state machines, audit trails' },
                    { label: 'Data Engineering & Analytics', desc: 'Data contracts, schema normalization, Looker Studio, KPIs' },
                    { label: 'Security & Data Governance', desc: 'GDPR Art. 25 Privacy by Design, RBAC, STRIDE threat modeling' },
                    { label: 'Open Science Research', desc: 'NASA OS 101, FAIR principles, reproducible seeded simulations' },
                  ].map((skill, i) => (
                    <div key={i} className="py-1.5 border-b border-slate-900 last:border-none">
                      <div className="text-cyan-400 font-semibold">{skill.label}</div>
                      <div className="text-slate-400 text-[11px]">{skill.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & CONTINUOUS LEARNING */}
        <section id="credentials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CredentialsView />
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactSection />
        </section>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* CASE STUDY DETAIL MODAL */}
      {selectedCaseStudy && (
        <div
          onClick={() => setSelectedCaseStudy(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl animate-fadeIn cursor-default"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-semibold">
                  {selectedCaseStudy.category} • {selectedCaseStudy.maturity}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {selectedCaseStudy.publicAlternativeTitle}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCaseStudy(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-950 border border-slate-800"
              >
                ✕
              </button>
            </div>

            <div>
              <h4 className="text-xs font-mono text-slate-400 uppercase font-semibold mb-1">
                Anonymization & Confidentiality Safeguard
              </h4>
              <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-850">
                {selectedCaseStudy.anonymizationNotice}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono text-slate-400 uppercase font-semibold mb-1">
                Operational Problem Statement
              </h4>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                {selectedCaseStudy.problemStatement}
              </p>
            </div>

            {/* Evidence Register in Modal */}
            <div>
              <h4 className="text-xs font-mono text-slate-400 uppercase font-semibold mb-3">
                Evidence Classification Register ({selectedCaseStudy.evidenceRegister.length} Claims)
              </h4>
              <div className="space-y-2">
                {selectedCaseStudy.evidenceRegister.map((evid) => (
                  <div
                    key={evid.id}
                    className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-cyan-400 font-bold">{evid.id}</span>
                      <EvidenceBadge category={evid.category} />
                    </div>
                    <p className="text-slate-200 font-medium">{evid.claim}</p>
                    <div className="text-[11px] text-slate-400 font-mono">
                      Verification: {evid.verificationMethod}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedCaseStudy(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono rounded-xl transition-colors"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
