"use client";

import React from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';

export const CtaSection: React.FC = () => {
  return (
    <section id="cta" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Background Animated Prism Glow Effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[700px] h-[350px] bg-gradient-to-r from-purple-200/50 via-violet-200/50 to-indigo-200/50 rounded-full blur-[140px]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="rounded-3xl p-8 sm:p-12 lg:p-14 bg-white/95 border border-purple-200/90 backdrop-blur-2xl shadow-[0_20px_60px_rgba(139,92,246,0.12)] relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Ready for Smarter Workflows</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Have a Process That Should Be Automated?
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
            Let's turn repetitive work into an intelligent workflow.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              id="cta-start-conversation-button"
              href="#contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-700 hover:to-indigo-700 rounded-2xl shadow-lg shadow-violet-600/25 transition-all duration-300 active:scale-95"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              id="cta-linkedin-button"
              href={COMPANY_INFO.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 text-base font-bold text-slate-700 hover:text-slate-900 bg-purple-50 hover:bg-purple-100 border border-purple-200/80 rounded-2xl transition-all duration-200 shadow-xs"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-4 h-4 text-slate-500" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
