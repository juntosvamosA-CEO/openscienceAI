import { ArrowRight, Sparkles } from 'lucide-react';
import type { SupportedLocale } from '../types/i18n';
import { i18nRegistry } from '../types/i18n';

interface HeroSectionProps {
  locale: SupportedLocale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = i18nRegistry[locale];

  return (
    <section id="home" className="relative pt-16 md:pt-24 pb-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-cyan-800/60 text-cyan-300 text-xs font-mono font-medium shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            AI & Systems Architecture, Cloud & Digital Transformation
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {t.hero.subtitle}
          </p>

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
              <span className="text-emerald-400 font-bold text-sm">Vitest Suite</span>
            </div>
            <div>
              <span className="text-slate-400 block">Privacy Framework</span>
              <span className="text-purple-400 font-bold text-sm">GDPR Art. 25</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
