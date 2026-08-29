"use client";

import React from 'react';
import Link from 'next/link';
import { COMPANY_INFO, NAV_ITEMS } from '../data/siteData';
import { ExternalLink, Mail, ArrowUp, Shield } from 'lucide-react';
import { PrismLogo } from './PrismLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="relative bg-[#FAF9FE] border-t border-purple-200/80 pt-10 pb-8 overflow-hidden">
      
      {/* Ambient background blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-32 bg-purple-200/30 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-purple-100">
          
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a href="#home" className="flex items-center gap-3 mb-4 group">
              <PrismLogo size="md" showText={true} />
            </a>

            <p className="text-xs font-mono font-bold text-violet-700 mb-4">
              {COMPANY_INFO.tagline}
            </p>

            <p className="text-xs text-slate-600 max-w-sm leading-relaxed mb-6">
              Prism Lab designs and builds practical AI solutions and automations that convert repetitive manual tasks into intelligent, high-velocity workflows.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Mail className="w-3.5 h-3.5 text-violet-600" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-violet-800 font-medium transition-colors">
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs text-slate-600 hover:text-violet-700 font-medium transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={COMPANY_INFO.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-600 hover:text-violet-700 font-medium transition-colors py-1 flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Engineering Philosophy Column */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
                Engineering Standard
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Zero vanity AI. High-precision autonomous workflows tailored to real operational stacks.
              </p>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-violet-700 transition-colors mt-6 pt-4 border-t border-purple-100"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <a href="#about" className="hover:text-violet-700 transition-colors font-medium">About Studio</a>
            <a href="#contact" className="hover:text-violet-700 transition-colors font-medium">Start a Project</a>
            <a
              href={COMPANY_INFO.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-700 transition-colors flex items-center gap-1 font-medium"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <Link
              href="/admin"
              className="hover:text-violet-700 transition-colors flex items-center gap-1 font-medium text-slate-500 hover:text-slate-900 bg-purple-50/80 hover:bg-purple-100 px-2.5 py-1 rounded-lg border border-purple-200"
            >
              <Shield className="w-3 h-3 text-violet-600" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
