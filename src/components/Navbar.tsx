"use client";

import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, COMPANY_INFO } from '../data/siteData';
import { Menu, X, ArrowRight, ExternalLink } from 'lucide-react';
import { PrismLogo } from './PrismLogo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9FE]/85 backdrop-blur-md border-b border-purple-200/60 shadow-[0_4px_25px_rgba(139,92,246,0.06)] py-3.5'
          : 'bg-[#FAF9FE]/60 backdrop-blur-sm border-b border-purple-100/60 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8">
          {/* Brand Logo */}
          <a
            id="nav-logo"
            href="#home"
            className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg p-1"
          >
            <PrismLogo size="md" showText={true} />
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" aria-label="Main Navigation" className="hidden lg:flex items-center gap-4 xl:gap-7 text-sm font-medium text-slate-600">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap hover:text-violet-700 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-violet-400 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3 shrink-0">
            <a
              id="nav-linkedin-link"
              href={COMPANY_INFO.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-xs font-semibold text-slate-700 hover:text-slate-900 flex items-center gap-1.5 px-3 py-2 rounded-xl transition-colors bg-purple-50/80 hover:bg-purple-100/80 border border-purple-200/70 shrink-0"
              title="Connect on LinkedIn"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-slate-500 shrink-0" />
            </a>

            <a
              id="nav-cta-button"
              href="#contact"
              className="whitespace-nowrap group flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 px-4 lg:px-5 py-2 rounded-xl text-sm font-semibold text-white shadow-[0_4px_14px_rgba(124,58,237,0.3)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 active:scale-95 shrink-0"
            >
              <span>Let's Build</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="text-xs font-semibold px-3 py-1.5 bg-violet-600 text-white rounded-lg shadow-sm whitespace-nowrap"
            >
              Let's Build
            </a>
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white border border-purple-200 text-slate-700 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 shadow-sm"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden bg-white/95 border-b border-purple-200 backdrop-blur-2xl px-6 py-6 transition-all shadow-xl animate-in slide-in-from-top duration-200"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-800 hover:text-violet-700 py-2 border-b border-purple-100 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={COMPANY_INFO.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-slate-700 hover:text-slate-900 py-2"
              >
                <span>LinkedIn Profile</span>
                <ExternalLink className="w-4 h-4 text-slate-500" />
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold rounded-xl shadow-md hover:from-violet-700 hover:to-indigo-700 transition-all"
              >
                <span>Start a Project →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
