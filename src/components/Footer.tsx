import React from 'react';
import { ShieldCheck, Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-white font-mono font-bold text-sm">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>OpenscienceAI</span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed">
              AI & Systems Architecture | Cloud Technology | Automation | Digital Transformation.
              Turning complex operational fragmentation into structured, secure, measurable, and auditable technology solutions.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-400">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Privacy by Design & GDPR Article 25 Enforced</span>
            </div>
          </div>

          {/* Col 2: Repository Structure */}
          <div>
            <span className="font-mono font-semibold text-slate-200 uppercase tracking-wider text-[11px] block mb-3">
              Case Studies & Demos
            </span>
            <ul className="space-y-2 font-mono text-[11px]">
              <li>
                <a href="#prototype" className="hover:text-cyan-400 transition-colors">
                  Hospitality Intelligence Demo
                </a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-cyan-400 transition-colors">
                  Digital Business Operations Hub
                </a>
              </li>
              <li>
                <a href="#architecture" className="hover:text-cyan-400 transition-colors">
                  Architecture Decision Records (ADRs)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Open Science & Governance */}
          <div>
            <span className="font-mono font-semibold text-slate-200 uppercase tracking-wider text-[11px] block mb-3">
              Open Science & Governance
            </span>
            <ul className="space-y-2 font-mono text-[11px]">
              <li>
                <a href="#methodology" className="hover:text-cyan-400 transition-colors">
                  NASA OS 101 Methodology
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-cyan-400 transition-colors">
                  STRIDE Threat Model
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-cyan-400 transition-colors">
                  GDPR Article 25 Assessment
                </a>
              </li>
              <li>
                <a href="#credentials" className="hover:text-cyan-400 transition-colors">
                  Verified Credentials
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Open Science Notice */}
        <div className="pt-8 border-t border-slate-900/80 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} OpenscienceAI. Built with React, TypeScript & Vite. All demonstration data is strictly synthetic.
          </p>
          <p className="max-w-xl text-center md:text-right">
            <strong>Methodology Notice:</strong> Applies research and documentation practices taught in NASA Open Science 101. This is an independent portfolio and is not affiliated with, sponsored by, or endorsed by NASA.
          </p>
        </div>
      </div>
    </footer>
  );
};
