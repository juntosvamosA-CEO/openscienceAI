import React, { useState } from 'react';
import type { MetricDefinition } from '../../../types/caseStudy';
import { Info, HelpCircle } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  definition?: MetricDefinition;
  trend?: string;
  subtext?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  unit,
  definition,
  trend,
  subtext,
}) => {
  const [showFormula, setShowFormula] = useState(false);

  return (
    <div className="relative bg-slate-900/80 border border-slate-800 rounded-xl p-4 transition-all hover:border-slate-700 hover:shadow-lg">
      <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-1">
        <span>{label}</span>
        {definition && (
          <button
            onClick={() => setShowFormula(!showFormula)}
            className="text-slate-500 hover:text-cyan-400 p-0.5 rounded transition-colors"
            title="Inspect calculation formula and data source"
            aria-label="Inspect formula"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="flex items-baseline gap-1.5 my-1">
        <span className="text-2xl font-bold font-mono tracking-tight text-white">{value}</span>
        {unit && <span className="text-sm font-medium text-slate-400">{unit}</span>}
      </div>

      {(subtext || trend) && (
        <div className="flex items-center justify-between text-xs mt-2 text-slate-400">
          <span>{subtext}</span>
          {trend && <span className="font-mono text-cyan-400 font-semibold">{trend}</span>}
        </div>
      )}

      {showFormula && definition && (
        <div className="mt-3 pt-3 border-t border-slate-800 text-xs space-y-1.5 animate-fadeIn">
          <div className="flex items-center gap-1 font-mono text-cyan-300 font-medium">
            <HelpCircle className="w-3 h-3" />
            <span>Formula: {definition.formula}</span>
          </div>
          <div className="text-slate-400">
            <strong className="text-slate-300">Source:</strong> {definition.source}
          </div>
          <div className="text-slate-500 italic">
            <strong className="text-slate-400">Limitation:</strong> {definition.limitations}
          </div>
        </div>
      )}
    </div>
  );
};
