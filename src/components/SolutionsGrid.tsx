"use client";

import React, { useState } from 'react';
import { SOLUTIONS_LIST } from '../data/siteData';
import {
  UserCheck,
  Headphones,
  FileSpreadsheet,
  SearchCode,
  BarChart3,
  Boxes,
  ArrowRight,
  Sparkles,
  Zap,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  UserCheck,
  Headphones,
  FileSpreadsheet,
  SearchCode,
  BarChart3,
  Boxes,
};

export const SolutionsGrid: React.FC = () => {
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null);

  return (
    <section id="solutions-grid" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Subtle backdrop shapes */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-violet-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Targeted Implementations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            Solutions Built Around Real Problems
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            We target high-friction business operations where AI and automated logic deliver immediate operational leverage.
          </p>
        </div>

        {/* 6 Solution Area Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 sm:mb-10">
          {SOLUTIONS_LIST.map((solution, index) => {
            const Icon = iconMap[solution.iconName] || Sparkles;
            const isSelected = selectedSolution === solution.id;

            return (
              <div
                key={solution.id}
                id={`solution-${solution.id}`}
                onClick={() => setSelectedSolution(isSelected ? null : solution.id)}
                className={`group relative rounded-3xl p-6 transition-all duration-300 border bg-white/95 backdrop-blur-md flex flex-col justify-between cursor-pointer shadow-xs ${
                  isSelected
                    ? 'border-violet-400 shadow-[0_10px_35px_rgba(139,92,246,0.18)] bg-purple-50/40 -translate-y-1'
                    : 'border-purple-100/80 hover:border-purple-300 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Top Row: Icon + Number */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-purple-100/80 border border-purple-200 flex items-center justify-center text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-all shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-purple-400 group-hover:text-violet-600">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2.5 group-hover:text-violet-700 transition-colors">
                    {solution.title}
                  </h3>
                  
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {solution.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {solution.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-100 text-slate-700 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Deliverable & Impact */}
                <div className="pt-4 border-t border-purple-100 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Zap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-bold text-emerald-700">Impact:</span>
                    <span className="truncate text-slate-700 font-medium">{solution.businessImpact}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    <span className="text-violet-700 font-mono font-bold">Stack:</span> {solution.deliverable}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Banner Callout */}
        <div className="relative max-w-4xl mx-auto rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-purple-100/90 via-violet-100/90 to-indigo-100/90 border border-purple-200/80 shadow-lg text-center overflow-hidden">
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                Have a workflow that wastes time?
              </h3>
              <p className="text-sm text-slate-700 max-w-md">
                Tell us about your manual bottleneck and we'll outline a direct automation architecture.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 rounded-xl shadow-md transition-all shrink-0 active:scale-95"
            >
              <span>Let's Automate It →</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
