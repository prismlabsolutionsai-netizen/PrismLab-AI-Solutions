"use client";

import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteData';
import { CheckCircle2, ChevronRight, Layers, Sparkles } from 'lucide-react';

export const HowWeWork: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section id="process" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Execution Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            From Idea to Intelligent Workflow
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A battle-tested four-step engineering lifecycle designed to turn complex business problems into reliable automated reality.
          </p>
        </div>

        {/* Interactive Step Navigator for Desktop & Tablet */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = activeStepIndex === index;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveStepIndex(index)}
                className={`text-left p-5 rounded-3xl transition-all duration-300 border relative ${
                  isActive
                    ? 'bg-white border-violet-400 shadow-[0_8px_30px_rgba(139,92,246,0.16)] scale-[1.02]'
                    : 'bg-white/70 border-purple-100/80 hover:bg-white hover:border-purple-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-mono font-bold px-3 py-1 rounded-xl ${
                      isActive
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-xs'
                        : 'bg-purple-50 text-slate-600'
                    }`}
                  >
                    STEP {step.step}
                  </span>
                  {isActive && <Sparkles className="w-4 h-4 text-violet-600 animate-pulse" />}
                </div>

                <h3 className={`text-lg font-bold mb-1 ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-1">
                  {step.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Deep-Dive Showcase Box */}
        <div className="max-w-4xl mx-auto bg-white/95 border border-purple-200/90 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-[0_20px_50px_rgba(139,92,246,0.08)] relative">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-purple-100">
            <div>
              <span className="text-xs font-mono text-violet-700 font-bold tracking-wider uppercase mb-1 block">
                STAGE {PROCESS_STEPS[activeStepIndex].step} OVERVIEW
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {PROCESS_STEPS[activeStepIndex].title} — {PROCESS_STEPS[activeStepIndex].tagline}
              </h3>
            </div>
            
            <div className="px-4 py-2 rounded-xl bg-purple-50 border border-purple-200 text-xs font-mono text-violet-800 font-bold shrink-0 self-start sm:self-auto">
              Deliverable: {PROCESS_STEPS[activeStepIndex].deliverable}
            </div>
          </div>

          <p className="text-base text-slate-600 leading-relaxed mb-8">
            {PROCESS_STEPS[activeStepIndex].description}
          </p>

          <div className="space-y-3 mb-8">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Key Engineering Milestones:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PROCESS_STEPS[activeStepIndex].details.map((detail, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-start gap-2.5 text-xs font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-purple-100">
            <div className="flex items-center gap-2">
              {PROCESS_STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStepIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeStepIndex === i ? 'w-8 bg-violet-600' : 'bg-purple-200 hover:bg-purple-300'
                  }`}
                  aria-label={`Go to step ${i + 1}`}
                ></button>
              ))}
            </div>

            <button
              onClick={() => setActiveStepIndex((prev) => (prev + 1) % PROCESS_STEPS.length)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 transition-colors"
            >
              <span>{activeStepIndex === 3 ? 'Back to Discover' : 'Next Phase'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
