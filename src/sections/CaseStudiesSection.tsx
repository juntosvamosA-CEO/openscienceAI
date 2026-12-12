import { ChevronRight, Layers } from 'lucide-react';
import { CASE_STUDIES } from '../content/caseStudiesData';
import type { CaseStudy } from '../types/caseStudy';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (project: CaseStudy) => void;
}

export function CaseStudiesSection({ onSelectCaseStudy }: CaseStudiesSectionProps) {
  return (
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
                onClick={() => onSelectCaseStudy(project)}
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

      <div className="mt-8 p-6 bg-slate-950/60 border border-slate-800/80 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-mono font-semibold text-slate-400 uppercase">
            Case Study Template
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
  );
}
