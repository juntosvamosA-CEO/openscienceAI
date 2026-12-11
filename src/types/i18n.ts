export type SupportedLocale = 'en' | 'pt';

export interface TranslationDictionary {
  nav: {
    home: string;
    caseStudies: string;
    flagshipDemo: string;
    methodology: string;
    architecture: string;
    about: string;
    credentials: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaDemo: string;
    ctaMethodology: string;
  };
  common: {
    status: string;
    maturity: string;
    evidenceLevel: string;
    anonymizedNotice: string;
    simulationNotice: string;
    viewCaseStudy: string;
    launchDemo: string;
    reproducibleSeed: string;
    downloadDataset: string;
    auditTrail: string;
    gdprCompliant: string;
  };
}

export const translationsEn: TranslationDictionary = {
  nav: {
    home: 'Home',
    caseStudies: 'Case Studies',
    flagshipDemo: 'Live Prototype',
    methodology: 'Open Science & Evidence',
    architecture: 'Architecture & ADRs',
    about: 'About',
    credentials: 'Certifications',
    contact: 'Contact',
  },
  hero: {
    badge: 'Open Science Aligned • Enterprise Systems Engineering',
    title: 'AI & Systems Architecture, Cloud Computing & Digital Transformation',
    subtitle: 'Turning complex operational fragmentation into structured, secure, measurable, and auditable technology solutions.',
    ctaDemo: 'Explore Interactive Prototype',
    ctaMethodology: 'Inspect Evidence Register',
  },
  common: {
    status: 'Maturity Status',
    maturity: 'Maturity',
    evidenceLevel: 'Evidence Classification',
    anonymizedNotice: 'Anonymized professional case study with an independently developed reference prototype. Zero client credentials or proprietary data included.',
    simulationNotice: 'Public interactive demonstration running 100% in-browser on deterministic synthetic fixtures (Seed: 42).',
    viewCaseStudy: 'View Engineering Case Study',
    launchDemo: 'Launch Interactive Demonstrator',
    reproducibleSeed: 'Deterministic PRNG Seed',
    downloadDataset: 'Export Synthetic Schema',
    auditTrail: 'Immutable Simulation Audit Trail',
    gdprCompliant: 'Privacy by Design (GDPR Art. 25)',
  },
};

export const translationsPt: TranslationDictionary = {
  nav: {
    home: 'Início',
    caseStudies: 'Estudos de Caso',
    flagshipDemo: 'Protótipo Interativo',
    methodology: 'Ciência Aberta & Evidência',
    architecture: 'Arquitetura & ADRs',
    about: 'Sobre',
    credentials: 'Certificações',
    contact: 'Contato',
  },
  hero: {
    badge: 'Alinhado com Ciência Aberta • Engenharia de Sistemas Corporativos',
    title: 'Arquitetura de Sistemas & IA, Computação em Nuvem e Transformação Digital',
    subtitle: 'Transformando fragmentação operacional complexa em soluções tecnológicas estruturadas, seguras, mensuráveis e auditáveis.',
    ctaDemo: 'Explorar Protótipo Interativo',
    ctaMethodology: 'Inspecionar Registro de Evidências',
  },
  common: {
    status: 'Status de Maturidade',
    maturity: 'Maturidade',
    evidenceLevel: 'Classificação de Evidência',
    anonymizedNotice: 'Estudo de caso profissional anonimizado com protótipo de referência desenvolvido de forma independente. Zero credenciais de clientes ou dados proprietários.',
    simulationNotice: 'Demonstração pública interativa em execução 100% no navegador sobre dados sintéticos determinísticos (Semente: 42).',
    viewCaseStudy: 'Ver Estudo de Caso de Engenharia',
    launchDemo: 'Iniciar Demonstração Interativa',
    reproducibleSeed: 'Semente Determinística de PRNG',
    downloadDataset: 'Exportar Esquema Sintético',
    auditTrail: 'Trilha de Auditoria Imutável',
    gdprCompliant: 'Privacidade por Design (RGPD Art. 25)',
  },
};

export const i18nRegistry: Record<SupportedLocale, TranslationDictionary> = {
  en: translationsEn,
  pt: translationsPt,
};
