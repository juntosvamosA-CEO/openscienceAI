import { CheckCircle2 } from 'lucide-react';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { OPEN_SCIENCE_PRINCIPLES } from '../content/openScienceData';
import type { EvidenceCategory } from '../types/evidence';

const EVIDENCE_TIERS: EvidenceCategory[] = [
  'Publicly Documented',
  'Directly Observed',
  'Measured',
  'Tested',
  'Implemented in Prototype',
  'User-Reported',
  'Inferred',
  'Proposed',
  'Not Verified',
];

export function MethodologySection() {
  return (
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

        <div className="p-5 bg-slate-950/90 border border-slate-800 rounded-2xl space-y-3">
          <span className="font-mono text-xs font-bold text-slate-300 uppercase">
            9-Tier Evidence Classification Taxonomy
          </span>
          <p className="text-xs text-slate-400">
            In adherence to open science research standards, all claims are explicitly tagged so reviewers can immediately distinguish verified code from theoretical proposals:
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {EVIDENCE_TIERS.map((tier) => (
              <EvidenceBadge key={tier} category={tier} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
