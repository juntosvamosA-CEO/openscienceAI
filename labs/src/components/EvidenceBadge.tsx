import React from 'react';
import type { EvidenceCategory } from '../types/evidence';
import { ShieldCheck, CheckCircle2, Eye, FileText, AlertCircle, HelpCircle } from 'lucide-react';

interface EvidenceBadgeProps {
  category: EvidenceCategory;
  showIcon?: boolean;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({ category, showIcon = true }) => {
  const badgeConfig: Record<EvidenceCategory, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
    'Publicly Documented': {
      bg: 'bg-emerald-950/60',
      text: 'text-emerald-400',
      border: 'border-emerald-700/50',
      icon: <FileText className="w-3 h-3" />,
    },
    'Directly Observed': {
      bg: 'bg-blue-950/60',
      text: 'text-blue-400',
      border: 'border-blue-700/50',
      icon: <Eye className="w-3 h-3" />,
    },
    'Measured': {
      bg: 'bg-cyan-950/60',
      text: 'text-cyan-300',
      border: 'border-cyan-700/50',
      icon: <CheckCircle2 className="w-3 h-3" />,
    },
    'Tested': {
      bg: 'bg-indigo-950/60',
      text: 'text-indigo-300',
      border: 'border-indigo-700/50',
      icon: <ShieldCheck className="w-3 h-3" />,
    },
    'Implemented in Prototype': {
      bg: 'bg-violet-950/60',
      text: 'text-violet-300',
      border: 'border-violet-700/50',
      icon: <CheckCircle2 className="w-3 h-3" />,
    },
    'User-Reported': {
      bg: 'bg-amber-950/60',
      text: 'text-amber-300',
      border: 'border-amber-700/50',
      icon: <AlertCircle className="w-3 h-3" />,
    },
    'Inferred': {
      bg: 'bg-purple-950/60',
      text: 'text-purple-300',
      border: 'border-purple-700/50',
      icon: <HelpCircle className="w-3 h-3" />,
    },
    'Proposed': {
      bg: 'bg-amber-950/50',
      text: 'text-amber-400',
      border: 'border-amber-700/50',
      icon: <HelpCircle className="w-3 h-3" />,
    },
    'Not Verified': {
      bg: 'bg-slate-900',
      text: 'text-slate-400',
      border: 'border-slate-700',
      icon: <AlertCircle className="w-3 h-3" />,
    },
  };

  const config = badgeConfig[category] || badgeConfig['Not Verified'];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${config.bg} ${config.text} ${config.border}`}
      title={`NASA Open Science Evidence Tier: ${category}`}
    >
      {showIcon && config.icon}
      <span>{category}</span>
    </span>
  );
};
