"use client";

import React from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { ExternalLink, Sparkles, Building2, Code2, Compass } from 'lucide-react';

export const AboutPrismLab: React.FC = () => {
  return (
    <section id="about" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl mx-auto bg-white/95 border border-purple-200/90 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-[0_20px_50px_rgba(139,92,246,0.08)] relative overflow-hidden">
          
          {/* Subtle prism light gradient in corner */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-200/40 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10">
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
              <span>About Prism Lab</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
              We Build the Systems Behind Smarter Work.
            </h2>

            {/* Core Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
              Prism Lab is an AI solutions and automation startup focused on helping businesses adopt practical artificial intelligence. We combine AI capabilities, automation, and modern software to create intelligent workflows that reduce manual effort and improve how teams operate.
            </p>

            {/* 3 Core Values / Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 pt-4 border-t border-purple-100">
              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
                <div className="flex items-center gap-2 text-violet-700 text-sm font-bold mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Practicality</span>
                </div>
                <p className="text-xs text-slate-600">
                  Measurable operational ROI and time-savings over speculative AI experiments.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
                <div className="flex items-center gap-2 text-indigo-700 text-sm font-bold mb-1">
                  <Code2 className="w-4 h-4" />
                  <span>Engineering</span>
                </div>
                <p className="text-xs text-slate-600">
                  Resilient, fault-tolerant infrastructure built for daily high-volume production.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
                <div className="flex items-center gap-2 text-emerald-700 text-sm font-bold mb-1">
                  <Compass className="w-4 h-4" />
                  <span>Partnership</span>
                </div>
                <p className="text-xs text-slate-600">
                  Direct collaboration with your team to automate the workflows that matter most.
                </p>
              </div>
            </div>

            {/* LinkedIn CTA Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-purple-100">
              <div className="text-xs text-slate-500">
                Follow our technical insights, case studies, and engineering updates.
              </div>
              
              <a
                id="about-linkedin-cta"
                href={COMPANY_INFO.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0077b5]/10 hover:bg-[#0077b5]/20 text-[#0077b5] border border-[#0077b5]/30 text-sm font-bold transition-all duration-200 shadow-xs"
              >
                <span>Connect on LinkedIn</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
