"use client";

import React from 'react';
import { TRUST_BENEFITS } from '../data/siteData';
import { Cpu, Zap, BrainCircuit, TrendingUp } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Zap,
  BrainCircuit,
  TrendingUp,
};

export const TrustStrip: React.FC = () => {
  return (
    <section id="trust-strip" className="relative py-8 sm:py-10 lg:py-12 border-y border-purple-100/80 bg-[#FAF9FE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Value Statement */}
        <div className="flex items-center justify-center gap-3 mb-5 sm:mb-6">
          <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-violet-400"></div>
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-violet-800 text-center">
            Turning manual processes into intelligent systems.
          </p>
          <div className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-violet-400"></div>
        </div>

        {/* 4 Compact Benefit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_BENEFITS.map((benefit, index) => {
            const IconComponent = iconMap[benefit.iconName] || Cpu;
            return (
              <div
                key={benefit.title}
                id={`trust-benefit-${index + 1}`}
                className="group relative p-5 rounded-2xl bg-white hover:bg-purple-50/50 border border-purple-100/80 hover:border-purple-300 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-purple-100/70 text-violet-700 border border-purple-200/60 flex items-center justify-center transition-transform group-hover:scale-105">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-purple-400 group-hover:text-violet-600 transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-violet-700 transition-colors">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-purple-100/70 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500 group-hover:text-violet-700">
                    {benefit.tagline}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400 group-hover:bg-violet-600 group-hover:scale-125 transition-all"></div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
