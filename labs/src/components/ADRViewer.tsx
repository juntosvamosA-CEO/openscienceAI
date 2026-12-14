import React, { useState } from 'react';
import { ADR_RECORDS } from '../content/openScienceData';
import { FileCode, CheckCircle2, AlertTriangle, Shield } from 'lucide-react';

export const ADRViewer: React.FC = () => {
  const [selectedAdrId, setSelectedAdrId] = useState<string>(ADR_RECORDS[0].id);
  const activeAdr = ADR_RECORDS.find((r) => r.id === selectedAdrId) || ADR_RECORDS[0];

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <FileCode className="w-4 h-4" />
            <span>Architecture Decision Records (ADRs)</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
            Auditable Architectural Decisions & Trade-Offs
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Showing {ADR_RECORDS.length} Documented ADRs
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ADR List */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          {ADR_RECORDS.map((adr) => {
            const isSelected = selectedAdrId === adr.id;
            return (
              <button
                key={adr.id}
                onClick={() => setSelectedAdrId(adr.id)}
                className={`text-left p-3.5 rounded-xl border transition-all text-xs flex flex-col gap-1 ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-500/80 text-white shadow-md'
                    : 'bg-slate-950/50 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-cyan-400 font-bold">{adr.id}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/50">
                    {adr.status}
                  </span>
                </div>
                <div className="font-semibold text-slate-200 text-xs line-clamp-1">{adr.title}</div>
              </button>
            );
          })}
        </div>

        {/* ADR Detail View */}
        <div className="lg:col-span-8 bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
            <div>
              <span className="font-mono text-xs text-cyan-400 font-semibold">{activeAdr.id}</span>
              <h4 className="text-lg font-bold text-white mt-0.5">{activeAdr.title}</h4>
            </div>
            <div className="text-right text-xs font-mono text-slate-400">
              <div>Status: <span className="text-emerald-400 font-semibold">{activeAdr.status}</span></div>
              <div>Date: {activeAdr.date}</div>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
              1. Context & Operational Problem
            </h5>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
              {activeAdr.context}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
              2. Architectural Decision
            </h5>
            <p className="text-xs md:text-sm text-cyan-100 font-mono leading-relaxed bg-cyan-950/30 p-3.5 rounded-xl border border-cyan-800/50">
              {activeAdr.decision}
            </p>
          </div>

          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
              3. Trade-Off Analysis & Consequences
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-xl space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Positive Consequences</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {activeAdr.consequences.positive.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-amber-950/20 border border-amber-900/40 rounded-xl space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-amber-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Trade-Offs & Overhead</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {activeAdr.consequences.negative.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {activeAdr.complianceGuidelines && (
            <div className="pt-3 border-t border-slate-900 flex items-center gap-2 text-xs text-slate-400 font-mono">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>Compliance Standards: {activeAdr.complianceGuidelines.join(', ')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
