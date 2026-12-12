import { EvidenceBadge } from '../components/EvidenceBadge';
import type { CaseStudy } from '../types/caseStudy';

interface CaseStudyModalProps {
  caseStudy: CaseStudy;
  onClose: () => void;
}

export function CaseStudyModal({ caseStudy, onClose }: CaseStudyModalProps) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 space-y-6 shadow-2xl animate-fadeIn cursor-default"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono text-cyan-400 font-semibold">
              {caseStudy.category} • {caseStudy.maturity}
            </span>
            <h3 className="text-xl font-bold text-white mt-1">
              {caseStudy.publicAlternativeTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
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
            {caseStudy.anonymizationNotice}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-mono text-slate-400 uppercase font-semibold mb-1">
            Operational Problem Statement
          </h4>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            {caseStudy.problemStatement}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-mono text-slate-400 uppercase font-semibold mb-3">
            Evidence Classification Register ({caseStudy.evidenceRegister.length} Claims)
          </h4>
          <div className="space-y-2">
            {caseStudy.evidenceRegister.map((evid) => (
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
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono rounded-xl transition-colors"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
