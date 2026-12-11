import React from 'react';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';

export interface CredentialRecord {
  issuer: string;
  title: string;
  domain: 'Open Science' | 'Cloud Architecture' | 'AI Systems' | 'Cybersecurity' | 'Process Improvement';
  year: string;
  verificationStatus: 'Verified' | 'Completed' | 'In Progress';
  verificationLink?: string;
  publicPermission: boolean;
}

export const CREDENTIAL_RECORDS: CredentialRecord[] = [
  {
    issuer: 'NASA Transform to Open Science (TOPS)',
    title: 'NASA Open Science 101 Certification',
    domain: 'Open Science',
    year: '2024',
    verificationStatus: 'Completed',
    verificationLink: 'https://science.nasa.gov/open-science/training/',
    publicPermission: true,
  },
  {
    issuer: 'Cloud Computing & Infrastructure',
    title: 'Cloud Architecture & Microservices Specialization',
    domain: 'Cloud Architecture',
    year: '2024',
    verificationStatus: 'Completed',
    publicPermission: true,
  },
  {
    issuer: 'Applied AI & Orchestration',
    title: 'Enterprise AI Systems & LLM Governance',
    domain: 'AI Systems',
    year: '2025',
    verificationStatus: 'Completed',
    publicPermission: true,
  },
  {
    issuer: 'Information Security & Privacy',
    title: 'GDPR Compliance & Security by Design for Software Engineers',
    domain: 'Cybersecurity',
    year: '2024',
    verificationStatus: 'Completed',
    publicPermission: true,
  },
  {
    issuer: 'Operations & Process Improvement',
    title: 'Lean Process Automation & Systems Integration',
    domain: 'Process Improvement',
    year: '2023',
    verificationStatus: 'Completed',
    publicPermission: true,
  },
];

export const CredentialsView: React.FC = () => {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Professional Development & Certifications</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
            Continuous Technical & Governance Credentials
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Peer-Reviewable Credential Records
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CREDENTIAL_RECORDS.filter((c) => c.publicPermission).map((cred, idx) => (
          <div
            key={idx}
            className="p-4 bg-slate-950/80 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-cyan-400 font-semibold">{cred.domain}</span>
                <span className="text-slate-500">{cred.year}</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5 leading-snug">{cred.title}</h4>
              <p className="text-xs text-slate-400 font-mono">{cred.issuer}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between text-xs font-mono">
              <span className="flex items-center gap-1 text-emerald-400 text-[11px]">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>{cred.verificationStatus}</span>
              </span>
              {cred.verificationLink && (
                <a
                  href={cred.verificationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 text-[11px]"
                >
                  <span>Curriculum</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
