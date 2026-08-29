"use client";

import React from 'react';
import { DIFFERENTIATORS } from '../data/siteData';
import { Target, FastForward, Layers, Sparkle, ShieldCheck } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Target,
  FastForward,
  Layers,
  Sparkle,
};

export const WhyPrismLab: React.FC = () => {
  return (
    <section id="why-us" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Statement */}
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>The Prism Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            Technology Should Simplify Business — Not Complicate It.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Prism Lab focuses on practical AI. We don't build technology just because it is impressive. We build systems that solve real problems, eliminate unnecessary manual work, and create measurable business value.
          </p>
        </div>

        {/* 4 Differentiator Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {DIFFERENTIATORS.map((diff, index) => {
            const Icon = iconMap[diff.iconName] || Target;
            return (
              <div
                key={diff.title}
                id={`why-prism-item-${index + 1}`}
                className="group relative rounded-3xl p-8 bg-white/95 border border-purple-100/80 hover:border-purple-300 transition-all duration-300 hover:shadow-[0_15px_40px_-10px_rgba(139,92,246,0.15)] flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100/80 border border-purple-200 flex items-center justify-center text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-all shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-violet-700 font-bold">
                      {diff.highlight}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-violet-700 transition-colors">
                    {diff.title}
                  </h3>

                  <p className="text-xs font-mono font-bold text-violet-600 mb-3 uppercase tracking-wider">
                    {diff.tagline}
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {diff.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-purple-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium">Prism Engineering Standard</span>
                  <span className="font-mono font-bold text-purple-400">0{index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
