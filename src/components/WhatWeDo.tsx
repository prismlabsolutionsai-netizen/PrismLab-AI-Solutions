"use client";

import React, { useState } from 'react';
import { CAPABILITY_CARDS } from '../data/siteData';
import { Sparkles, Workflow, Bot, Gauge, ArrowRight, Check } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Workflow,
  Bot,
  Gauge,
};

export const WhatWeDo: React.FC = () => {
  const [activeCardId, setActiveCardId] = useState<string>('ai-solutions');

  return (
    <section id="solutions" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] overflow-hidden">
      
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            AI That Works for Your Business
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            We combine AI, automation, and modern technology to solve real operational problems.
          </p>
        </div>

        {/* 4 Premium Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CAPABILITY_CARDS.map((card, index) => {
            const IconComponent = iconMap[card.iconName] || Sparkles;
            const isHovered = activeCardId === card.id;

            return (
              <div
                key={card.id}
                id={`capability-card-${card.id}`}
                onMouseEnter={() => setActiveCardId(card.id)}
                className={`group relative rounded-3xl p-7 lg:p-8 transition-all duration-300 border bg-white/95 backdrop-blur-xl flex flex-col justify-between ${
                  isHovered
                    ? 'border-purple-300 shadow-[0_15px_40px_-10px_rgba(139,92,246,0.18)] -translate-y-1'
                    : 'border-purple-100/80 hover:border-purple-200 shadow-xs'
                }`}
              >
                {/* Top Subtle Ambient Gradient */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-b from-purple-50/50 to-transparent opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none`}
                ></div>

                <div className="relative z-10">
                  {/* Card Header Row */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100/80 border border-purple-200 flex items-center justify-center text-violet-700 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300 shadow-xs">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-violet-700">
                      {card.metricsText}
                    </span>
                  </div>

                  {/* Card Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-violet-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Examples Checklist Pills */}
                  <div className="space-y-2 mb-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Practical Implementations:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {card.examples.map((example) => (
                        <div
                          key={example}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700 py-1.5 px-3 rounded-xl bg-purple-50/60 border border-purple-100"
                        >
                          <Check className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                          <span className="truncate">{example}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Bottom CTA Link */}
                <div className="relative z-10 pt-4 border-t border-purple-100 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 transition-colors"
                  >
                    <span>Discuss this solution</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <span className="text-[11px] font-mono font-semibold text-purple-400">0{index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
