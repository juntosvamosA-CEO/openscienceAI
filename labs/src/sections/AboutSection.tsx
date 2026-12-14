import { Terminal } from 'lucide-react';

const COMPETENCIES = [
  { label: 'AI & Systems Architecture', desc: 'Governed LLM orchestration, RAG, Human-in-the-Loop workflows' },
  { label: 'Cloud Infrastructure', desc: 'Google Cloud Run, Firebase, Docker, REST/Webhook gateways' },
  { label: 'Deterministic Software', desc: 'Integer-cents financial logic, state machines, audit trails' },
  { label: 'Data Engineering & Analytics', desc: 'Data contracts, schema normalization, Looker Studio, KPIs' },
  { label: 'Security & Data Governance', desc: 'GDPR Art. 25 Privacy by Design, RBAC, STRIDE threat modeling' },
  { label: 'Open Science Research', desc: 'NASA OS 101, FAIR principles, reproducible seeded simulations' },
];

export function AboutSection() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
              <Terminal className="w-4 h-4" />
              <span>Engineering Background & Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Professional Experience & Engineering Competence
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Pragmatic Problem Solver & Systems Architect
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              Technology professional operating at the intersection of <strong>AI Systems Architecture, Cloud Computing, Workflow Automation, and Digital Transformation</strong>. Professional experience spans enterprise technical support, SaaS operations, international business environments, cloud infrastructure, and operational process improvement.
            </p>
            <p>
              Rather than treating software as static code or marketing mockups, the focus is on a practical, high-leverage engineering capability: <strong>turning complex, fragmented operational problems into structured, secure, measurable, and scalable technology solutions</strong>.
            </p>
            <p>
              Passionate about applying <strong>NASA Open Science 101 principles</strong> (transparency, FAIR data, reproducibility, and epistemic honesty) to commercial software engineering—ensuring that every technical proposal is supported by auditable evidence and reproducible code.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-3">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block mb-2">
              Technical Competencies Matrix
            </span>
            <div className="space-y-2 text-xs font-mono">
              {COMPETENCIES.map((skill) => (
                <div key={skill.label} className="py-1.5 border-b border-slate-900 last:border-none">
                  <div className="text-cyan-400 font-semibold">{skill.label}</div>
                  <div className="text-slate-400 text-[11px]">{skill.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
