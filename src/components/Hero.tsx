"use client";

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { HeroPrismEngine } from './HeroPrismEngine';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 flex flex-col justify-start overflow-hidden bg-gradient-to-b from-[#F4F0FF] via-[#FAF8FE] to-[#FAF9FE]"
    >
      {/* Ambient background light orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-r from-purple-200/50 via-violet-200/40 to-fuchsia-200/30 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 left-10 w-[450px] h-[300px] bg-indigo-200/30 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute top-1/2 right-10 w-[450px] h-[300px] bg-purple-200/30 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Core Positioning Copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-left z-10">
            {/* Small Badge */}
            <div
              id="hero-badge"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-6 w-fit shadow-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse"></span>
              <span>AI Solutions • Automation • Innovation</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] text-slate-900 tracking-tight mb-6"
            >
              Build Smarter.<br />
              Automate Better.<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600">
                Scale Faster.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p
              id="hero-subtext"
              className="text-lg text-slate-600 max-w-xl leading-relaxed mb-10"
            >
              Prism Lab helps businesses turn repetitive processes into intelligent AI-powered workflows. We design practical automation that saves time and unlocks new possibilities.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                id="hero-primary-cta"
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-[0_10px_25px_rgba(124,58,237,0.35)] transition-all active:scale-95 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>Start a Project →</span>
              </a>

              <a
                id="hero-secondary-cta"
                href="#solutions"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/90 border border-purple-200 text-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-slate-900 hover:border-purple-300 shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <span>Explore Solutions</span>
              </a>
            </div>

            {/* Micro Trust Quote */}
            <div className="mt-10 flex items-center gap-3 pt-6 border-t border-purple-200/60 w-full max-w-lg">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
              <span className="text-xs text-slate-600 font-medium">
                Active studio booking capacity for upcoming AI engineering sprints
              </span>
            </div>
          </div>

          {/* Right Column: Sophisticated Interactive Prism & AI Flow Visualization */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-start relative">
            <HeroPrismEngine />

            {/* Background decorative glow */}
            <div className="absolute -bottom-8 w-4/5 h-12 bg-gradient-to-r from-purple-300/30 via-violet-300/30 to-fuchsia-300/30 blur-2xl -z-10 rounded-full"></div>
          </div>

        </div>
      </div>
    </section>
  );
};
