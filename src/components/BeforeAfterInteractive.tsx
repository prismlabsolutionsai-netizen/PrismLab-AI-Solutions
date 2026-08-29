"use client";

import React, { useState } from 'react';
import { COMPARISON_SCENARIOS } from '../data/siteData';
import {
  Sparkles,
  XCircle,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Zap,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

export const BeforeAfterInteractive: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('document-processing');
  const [viewMode, setViewMode] = useState<'compare' | 'manual' | 'automated'>('compare');

  const currentScenario =
    COMPARISON_SCENARIOS.find((s) => s.id === activeScenarioId) || COMPARISON_SCENARIOS[0];

  return (
    <section id="what-can-be-automated" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Glow spots */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Workflow Transformation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            What Can Be Automated?
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Compare manual legacy operational drag against streamlined AI-powered automation across typical business workflows.
          </p>
        </div>

        {/* Workflow Domain Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {COMPARISON_SCENARIOS.map((sc) => {
            const isSelected = sc.id === activeScenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveScenarioId(sc.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/20 scale-105'
                    : 'bg-white text-slate-700 hover:bg-purple-50 border border-purple-200/80'
                }`}
              >
                <span>{sc.title}</span>
                <span className="ml-1.5 opacity-70 text-[10px]">({sc.domain})</span>
              </button>
            );
          })}
        </div>

        {/* Mode Toggle Controls (Compare / Manual Only / Automated Only) */}
        <div className="flex items-center justify-center mb-10">
          <div className="inline-flex p-1 rounded-2xl bg-purple-100/80 border border-purple-200 shadow-xs">
            <button
              onClick={() => setViewMode('compare')}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                viewMode === 'compare'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Side-by-Side Comparison
            </button>
            <button
              onClick={() => setViewMode('manual')}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                viewMode === 'manual'
                  ? 'bg-rose-100 text-rose-800 font-bold border border-rose-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Legacy Manual
            </button>
            <button
              onClick={() => setViewMode('automated')}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                viewMode === 'automated'
                  ? 'bg-violet-600 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Prism Automated
            </button>
          </div>
        </div>

        {/* Comparison Cards Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          
          {/* Before: Manual Legacy State */}
          {(viewMode === 'compare' || viewMode === 'manual') && (
            <div
              id="before-manual-panel"
              className={`rounded-3xl p-7 lg:p-8 bg-rose-50/40 border border-rose-200 shadow-sm transition-all duration-300 ${
                viewMode === 'manual' ? 'md:col-span-2 max-w-2xl mx-auto w-full' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-rose-200/80">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-600 shadow-xs">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-rose-700 uppercase tracking-wider block font-bold">
                      BEFORE: MANUAL DRAG
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {currentScenario.manual.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Friction Bullet Points */}
              <div className="space-y-3 mb-8">
                {currentScenario.manual.points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <div className="w-4 h-4 rounded-full bg-rose-100 border border-rose-300 flex items-center justify-center text-rose-600 shrink-0 mt-0.5">
                      <span className="text-[9px] font-bold">✕</span>
                    </div>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Metrics Box */}
              <div className="p-4 rounded-2xl bg-white border border-rose-200 space-y-2 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-rose-500" />
                    Time Investment:
                  </span>
                  <span className="font-mono text-rose-700 font-bold">
                    {currentScenario.manual.timeRequired}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    Error & Fatigue:
                  </span>
                  <span className="font-mono text-amber-700 font-bold">
                    {currentScenario.manual.errorRate}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* After: Prism Lab Automated State */}
          {(viewMode === 'compare' || viewMode === 'automated') && (
            <div
              id="after-automated-panel"
              className={`rounded-3xl p-7 lg:p-8 bg-white border border-purple-200 shadow-[0_10px_30px_rgba(139,92,246,0.12)] transition-all duration-300 relative overflow-hidden ${
                viewMode === 'automated' ? 'md:col-span-2 max-w-2xl mx-auto w-full' : ''
              }`}
            >
              {/* Subtle top ambient glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-100/50 rounded-full blur-2xl pointer-events-none"></div>

              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-purple-100 relative z-10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-violet-700 shadow-xs">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-violet-700 uppercase tracking-wider block font-bold">
                      AFTER: INTELLIGENT WORKFLOW
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {currentScenario.automated.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Solution Points */}
              <div className="space-y-3 mb-8 relative z-10">
                {currentScenario.automated.points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Metrics Box */}
              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 space-y-2 relative z-10 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-700 flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-violet-600" />
                    Processing Latency:
                  </span>
                  <span className="font-mono text-violet-700 font-bold">
                    {currentScenario.automated.timeRequired}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-700 flex items-center gap-1.5 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    Precision & Auditability:
                  </span>
                  <span className="font-mono text-emerald-700 font-bold">
                    {currentScenario.automated.errorRate}
                  </span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-violet-900 transition-colors"
          >
            <span>Ready to convert your repetitive workflows into intelligent pipelines?</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
