import React, { useState } from 'react';
import type { ArchitectureLayerItem } from '../types/caseStudy';
import { Layers, Shield, Cpu, Lock, CheckCircle2 } from 'lucide-react';

interface ArchitectureViewerProps {
  layers: ArchitectureLayerItem[];
}

export const ArchitectureViewer: React.FC<ArchitectureViewerProps> = ({ layers }) => {
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number>(0);
  const activeLayer = layers[selectedLayerIndex];

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Multi-Layer Reference Architecture</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">Governed Operational Stack</h3>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" /> Deterministic Logic
          </span>
          <span className="flex items-center gap-1.5 text-purple-400">
            <Lock className="w-3.5 h-3.5" /> Human-in-the-Loop
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Layer Selector Stack */}
        <div className="lg:col-span-5 flex flex-col gap-2">
          {layers.map((layer, index) => {
            const isSelected = selectedLayerIndex === index;
            return (
              <button
                key={layer.layer}
                onClick={() => setSelectedLayerIndex(index)}
                className={`text-left p-3.5 rounded-xl border transition-all text-xs flex items-center justify-between ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-500/80 text-white shadow-md shadow-cyan-950/50'
                    : 'bg-slate-950/50 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-mono text-[11px] font-semibold text-cyan-400/90">
                    {layer.layer.split('—')[0].trim()}
                  </div>
                  <div className="font-semibold text-slate-100 text-sm">{layer.title}</div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                      layer.deterministic
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/50'
                        : 'bg-purple-950/80 text-purple-300 border border-purple-800/50'
                    }`}
                  >
                    {layer.deterministic ? 'Deterministic' : 'AI Governed'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Layer Detail Panel */}
        <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-semibold text-cyan-400">
                {activeLayer.layer}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Execution Model: {activeLayer.deterministic ? 'Exact Mathematics' : 'Human Oversight Required'}
              </span>
            </div>

            <h4 className="text-lg font-bold text-white mb-3">{activeLayer.title}</h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {activeLayer.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-900">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 mb-2">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Integrated Technologies</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeLayer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-slate-900 text-slate-300 rounded-md text-xs font-mono border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 mb-2">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Security & Governance</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeLayer.securityControls.map((sec) => (
                    <span
                      key={sec}
                      className="px-2.5 py-1 bg-emerald-950/40 text-emerald-300 rounded-md text-xs font-mono border border-emerald-900/50"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-900/80 text-[11px] text-slate-400 flex items-center justify-between">
            <span>GDPR Art. 25 Privacy by Design Enforced</span>
            <span className="font-mono text-cyan-400">Layer {selectedLayerIndex + 1} of {layers.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
