"use client";

import React, { useState } from 'react';
import { STACK_LAYERS } from '../data/siteData';
import { Layers, CheckCircle2, Cpu, ArrowDown } from 'lucide-react';

export const IntelligenceStack: React.FC = () => {
  const [selectedLayerLevel, setSelectedLayerLevel] = useState<number>(3);

  const activeLayer = STACK_LAYERS.find((l) => l.level === selectedLayerLevel) || STACK_LAYERS[2];

  return (
    <section id="stack" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Background glow lines */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-purple-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Full-Stack Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            The Prism Lab Intelligence Stack
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A cohesive multi-layer architectural blueprint bridging raw operational data to verified business outcomes.
          </p>
        </div>

        {/* Interactive Architecture Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Stack Layers Flow List */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {STACK_LAYERS.map((layer, index) => {
              const isSelected = selectedLayerLevel === layer.level;
              return (
                <div key={layer.level} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedLayerLevel(layer.level)}
                    className={`w-full p-4 rounded-2xl text-left transition-all duration-200 border flex items-center justify-between group ${
                      isSelected
                        ? 'bg-white border-violet-400 shadow-[0_6px_25px_rgba(139,92,246,0.16)] translate-x-1.5'
                        : 'bg-white/80 border-purple-100 hover:border-purple-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-mono font-bold shrink-0"
                        style={{ backgroundColor: `${layer.accentColor}18`, color: layer.accentColor }}
                      >
                        L0{layer.level}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          <span>{layer.name}</span>
                        </div>
                        <span className="text-xs text-slate-500 font-mono">
                          {layer.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor: layer.accentColor,
                          boxShadow: isSelected ? `0 0 10px ${layer.accentColor}` : 'none',
                        }}
                      ></span>
                    </div>
                  </button>

                  {/* Flow Arrow between stacked layers */}
                  {index < STACK_LAYERS.length - 1 && (
                    <div className="h-3 flex items-center justify-center my-0.5 opacity-60 text-purple-400">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Layer Deep-Dive Console */}
          <div className="lg:col-span-5 sticky top-28 bg-white/95 border border-purple-200/90 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_rgba(139,92,246,0.1)]">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-purple-100">
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: activeLayer.accentColor, boxShadow: `0 0 10px ${activeLayer.accentColor}` }}
                ></span>
                <span className="text-xs font-mono text-slate-500 font-bold">LAYER 0{activeLayer.level} DEEP-DIVE</span>
              </div>
              <span
                className="text-xs font-mono px-3 py-1 rounded-full font-bold"
                style={{
                  backgroundColor: `${activeLayer.accentColor}15`,
                  color: activeLayer.accentColor,
                }}
              >
                {activeLayer.category}
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">
              {activeLayer.name}
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {activeLayer.description}
            </p>

            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Core Components &amp; Integrations:
              </div>
              <div className="flex flex-wrap gap-2">
                {activeLayer.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1.5 rounded-xl bg-purple-50 border border-purple-100 text-slate-700 font-mono font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-purple-100 flex items-center justify-between text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-violet-600" />
                Production SLA: 99.9% uptime
              </span>
              <a href="#contact" className="text-violet-700 hover:text-violet-900 font-bold">
                Implement Layer →
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
