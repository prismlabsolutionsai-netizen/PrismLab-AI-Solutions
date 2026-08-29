"use client";

import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { Mail, Copy, Check, Send, ArrowRight, Sparkles } from 'lucide-react';
import { ContactFormData } from '../types';
import { adminStore } from '../lib/adminStore';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    projectType: 'Workflow Automation',
    timeline: 'Within 2-4 weeks',
    message: '',
  });

  const [copied, setCopied] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(COMPANY_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Save to local administrative pipeline
    adminStore.addLead({
      name: formData.name || 'Website Inquirer',
      email: formData.email,
      company: formData.company || 'Direct Web Lead',
      projectType: formData.projectType,
      timeline: formData.timeline,
      message: formData.message,
      status: 'New',
      estimatedValue: 12500,
    });

    // Construct rich mailto link
    const subject = encodeURIComponent(`Prism Lab Project Request: ${formData.projectType} (${formData.company || formData.name || 'New Client'})`);
    const body = encodeURIComponent(
      `Hello Prism Lab Team,\n\n` +
      `My Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Company: ${formData.company || 'Not Specified'}\n` +
      `Project Category: ${formData.projectType}\n` +
      `Estimated Timeline: ${formData.timeline}\n\n` +
      `What we would like to automate / build:\n` +
      `${formData.message}\n\n` +
      `Best regards,\n${formData.name}`
    );

    // Open user's default email client
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-violet-200/40 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Direct Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            Let's Build Something Intelligent.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Tell us about your processes, bottlenecks, or automation goals. We'll reply within 24 hours with an actionable roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Left Column: Direct Contact Info & Quick Email Copy */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="p-6 rounded-3xl bg-white/95 border border-purple-200/90 backdrop-blur-xl shadow-md">
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Direct Studio Contact
              </h3>
              <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                Whether you have a specific system to automate or need exploratory technical consulting, our engineering team is here.
              </p>

              {/* Email Address with Copy Button */}
              <div className="p-3.5 rounded-2xl bg-purple-50/80 border border-purple-200 flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-violet-600 shrink-0" />
                  <span className="text-xs font-mono font-bold text-slate-800 truncate select-all">
                    {COMPANY_INFO.email}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-white border border-purple-200 text-slate-600 hover:text-violet-700 transition-colors shrink-0 shadow-xs"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Direct Mailto Button */}
              <a
                href={`mailto:${COMPANY_INFO.email}?subject=Prism%20Lab%20Inquiry`}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-xs font-bold text-violet-800 transition-colors shadow-xs"
              >
                <span>Open in Email App</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Response Commitment */}
            <div className="p-6 rounded-3xl bg-white/95 border border-purple-200/90 shadow-md">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-700 mb-2">
                <Sparkles className="w-4 h-4 text-violet-600" />
                <span>What Happens Next?</span>
              </div>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                  <span>Technical review within 24 hours</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                  <span>Confidential NDA discussion if required</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                  <span>No sales pressure, practical scope breakdown</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: Interactive Static Request Form */}
          <div className="lg:col-span-7 bg-white/95 border border-purple-200/90 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_rgba(139,92,246,0.08)]">
            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Your Name <span className="text-violet-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Work Email <span className="text-violet-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                  />
                </div>
              </div>

              {/* Company & Project Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-company" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corp"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                  />
                </div>

                <div>
                  <label htmlFor="contact-project-type" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Project Focus
                  </label>
                  <select
                    id="contact-project-type"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-sm text-slate-900 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                  >
                    <option value="Workflow Automation">Workflow Automation</option>
                    <option value="AI Assistant / Copilot">AI Assistant / Copilot</option>
                    <option value="Document Intelligence">Document Intelligence</option>
                    <option value="Lead Qualification Automation">Lead Qualification Automation</option>
                    <option value="Custom AI Solution">Custom AI Solution</option>
                    <option value="Technical Architecture Audit">Technical Architecture Audit</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 mb-1.5">
                  What would you like to automate? <span className="text-violet-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your current manual process, tools used (e.g. HubSpot, Notion, Slack, Postgres), and ideal outcome..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200 resize-y"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                id="contact-submit-button"
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-sm font-bold shadow-md shadow-violet-600/25 transition-all duration-200 active:scale-[0.98]"
              >
                <span>Send Project Request</span>
                <Send className="w-4 h-4" />
              </button>

              {isSubmitted && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs text-emerald-800 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Email client opened! If it did not launch automatically, copy our email above or write to <strong>{COMPANY_INFO.email}</strong>.</span>
                </div>
              )}

              <p className="text-[11px] text-slate-500 text-center pt-1">
                Submitting opens your default email client with your pre-filled inquiry ready to send.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
