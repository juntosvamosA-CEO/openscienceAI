import React, { useState } from 'react';
import { GDPR_ANALYSIS, RISK_REGISTER, PUBLICATION_READINESS_CHECKLIST } from '../content/securityData';
import { CheckSquare, Lock } from 'lucide-react';

export const SecurityComplianceView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'gdpr' | 'risks' | 'checklist'>('gdpr');

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-4 h-4" />
            <span>Security, Privacy & Data Governance</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
            Privacy by Design & Enterprise Safeguards
          </h3>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          <button
            onClick={() => setActiveTab('gdpr')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'gdpr'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            GDPR Assessment
          </button>
          <button
            onClick={() => setActiveTab('risks')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'risks'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Risk Register
          </button>
          <button
            onClick={() => setActiveTab('checklist')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'checklist'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Publication Checklist
          </button>
        </div>
      </div>

      {/* TAB 1: GDPR ASSESSMENT */}
      {activeTab === 'gdpr' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-400 max-w-3xl">
            European operations require strict adherence to the General Data Protection Regulation. The reference architecture addresses regulatory mandates through structural engineering safeguards:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GDPR_ANALYSIS.map((item) => (
              <div
                key={item.article}
                className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-cyan-400">{item.article}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800/50">
                    {item.status}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
                <div className="text-slate-400 text-[11px] leading-relaxed">
                  <strong className="text-slate-300">Mandate:</strong> {item.requirement}
                </div>
                <div className="text-cyan-200/90 text-[11px] leading-relaxed bg-cyan-950/30 p-2.5 rounded-lg border border-cyan-900/40 font-mono">
                  <strong className="text-cyan-300">Architectural Solution:</strong> {item.architecturalResponse}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: RISK REGISTER */}
      {activeTab === 'risks' && (
        <div className="space-y-4">
          <div className="max-h-96 overflow-y-auto rounded-2xl border border-slate-800">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-950 text-slate-400 sticky top-0 border-b border-slate-800">
                <tr>
                  <th className="p-3">Risk ID</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Threat</th>
                  <th className="p-3">Technical Mitigation</th>
                  <th className="p-3">Residual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900 bg-slate-950/60">
                {RISK_REGISTER.map((risk) => (
                  <tr key={risk.id} className="hover:bg-slate-900/40">
                    <td className="p-3 text-cyan-400 font-bold">{risk.id}</td>
                    <td className="p-3 text-slate-300">{risk.category}</td>
                    <td className="p-3 text-slate-200">{risk.threat}</td>
                    <td className="p-3 text-slate-400 text-[11px]">{risk.technicalMitigation}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800">
                        {risk.residualRisk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PUBLICATION READINESS CHECKLIST */}
      {activeTab === 'checklist' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-400">
            Every repository commit and release must satisfy these 10 anti-leakage and reproducibility criteria before publication:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
            {PUBLICATION_READINESS_CHECKLIST.map((chk, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5">
                  <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-slate-300 text-[11px]">{chk.item}</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 shrink-0">
                  Passed
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
