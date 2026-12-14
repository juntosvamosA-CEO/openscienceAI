import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    topic: 'Full-Time Role / Employment',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 text-cyan-400 border border-cyan-800/50 text-xs font-mono font-semibold">
            <Mail className="w-3.5 h-3.5" />
            <span>Inquiries & Professional Discussions</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Initiate a Technical Discussion
          </h3>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto">
            Available for systems architecture advisory, enterprise AI orchestration, cloud engineering, and technology consulting discussions.
          </p>
        </div>

        {submitted ? (
          <div className="p-8 bg-emerald-950/30 border border-emerald-800 rounded-2xl text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-white">Inquiry Received</h4>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Thank you for reaching out. In this local demonstration environment, your message has been validated successfully without third-party email routing.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: '', organization: '', email: '', topic: 'Full-Time Role / Employment', message: '' });
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono rounded-xl transition-colors"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-medium">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:border-cyan-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-medium">
                  Organization / Company
                </label>
                <input
                  type="text"
                  placeholder="e.g. Enterprise Tech Partners"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:border-cyan-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-medium">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="s.jenkins@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:border-cyan-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 font-medium">
                  Discussion Topic
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:border-cyan-500 focus:outline-none transition-colors"
                >
                  <option value="Full-Time Role / Employment">Full-Time Engineering / Architecture Role</option>
                  <option value="Consulting & Advisory">Systems & AI Architecture Advisory</option>
                  <option value="Technical Due Diligence">Technical Due Diligence / Code Audit</option>
                  <option value="Open Science Inquiry">Open Science & Reproducibility Peer Review</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 font-medium">
                Brief Scope / Message
              </label>
              <textarea
                rows={4}
                placeholder="Describe your operational bottleneck, architecture requirements, or role specification..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:border-cyan-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Zero spam policy. Your details are never shared or indexed.</span>
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-mono font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Inquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
