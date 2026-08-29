"use client";

import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Send,
  CheckCircle2,
  Workflow,
  ArrowRight,
  ShieldAlert,
  Layers,
  Code2,
  TrendingUp,
  Cpu,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { adminStore } from '../lib/adminStore';

interface WorkflowTemplate {
  id: string;
  name: string;
  trigger: string;
  aiEngine: string;
  integration: string;
  businessImpact: string;
  turnaroundTime: string;
  estimatedRoiMultiplier: string;
  steps: string[];
}

const TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'lead-routing',
    name: 'Instant Inbound Lead Enrichment & Routing',
    trigger: 'Webhook from Web Form / Typeform / Cal.com',
    aiEngine: 'Multi-modal Company Profiling & Lead Scoring (ICP 0-100)',
    integration: 'HubSpot / Salesforce + Slack Alert + Personalized Video Pitch',
    businessImpact: '90% reduction in first-response time; 2.4x meeting conversion',
    turnaroundTime: '< 15 seconds per lead',
    estimatedRoiMultiplier: '4.8x',
    steps: [
      'Webhook listener receives company email & website',
      'Agent crawls domain, firmographics, and funding history',
      'AI scores fit, drafts custom email brief, assigns AE',
      'Slack notification with 1-click calendar invite dispatch',
    ],
  },
  {
    id: 'invoice-reconciliation',
    name: 'Autonomous Accounts Payable & 3-Way Match',
    trigger: 'Vendor Invoice PDF via Email Inbox or Upload Portal',
    aiEngine: 'Neural OCR & Line-Item Tax Extraction with Confidence Scoring',
    integration: 'NetSuite / QuickBooks / Xero + Stripe / Bank ACH API',
    businessImpact: '100% elimination of spreadsheet manual data entry errors',
    turnaroundTime: '< 4 seconds per invoice',
    estimatedRoiMultiplier: '6.2x',
    steps: [
      'MIME parsing & multi-page PDF document OCR',
      'Line-item extraction matching against open Purchase Order',
      'Fraud & bank routing variance verification',
      'Direct ledger posting & vendor confirmation dispatch',
    ],
  },
  {
    id: 'support-deflection',
    name: 'Tier-1 Customer Support Copilot & Auto-Resolver',
    trigger: 'Zendesk / Intercom / Freshdesk Inbound Ticket',
    aiEngine: 'Semantic Intent Classifier & Verified Knowledge Retrieval (RAG)',
    integration: 'Internal Postgres Database + Order Lookup + Slack Escalation',
    businessImpact: '68% instant resolution with zero human touch; 24/7 SLA',
    turnaroundTime: 'Instant (1.8s avg)',
    estimatedRoiMultiplier: '5.1x',
    steps: [
      'Ticket categorization and sentiment scoring',
      'Customer permission & account verification via API',
      'RAG lookup against internal SOPs and verified documentation',
      'Instant resolution or human-in-the-loop escalation draft',
    ],
  },
  {
    id: 'executive-digest',
    name: 'Cross-SaaS Intelligence & Daily Executive Digest',
    trigger: 'Scheduled Cron (Every morning at 07:00 AM)',
    aiEngine: 'Multi-source Data Aggregator & AI Anomaly Detection Engine',
    integration: 'Stripe + Google Analytics + HubSpot + AWS CloudWatch',
    businessImpact: 'Saves executives 45+ mins daily compiling fragmented reports',
    turnaroundTime: 'Scheduled automated sync',
    estimatedRoiMultiplier: '3.9x',
    steps: [
      'Extract daily metrics from billing, traffic, and CRM data lakes',
      'Detect statistical outliers (e.g. churn spikes, server latency)',
      'Synthesize 3-bullet executive briefing with action items',
      'Dispatch to Leadership Slack channel & formatted email',
    ],
  },
];

export const InteractiveAuditor: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<WorkflowTemplate>(TEMPLATES[0]);
  const [customBottleneck, setCustomBottleneck] = useState('');
  const [teamDept, setTeamDept] = useState('Operations');
  const [auditSubmitted, setAuditSubmitted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedBlueprint, setGeneratedBlueprint] = useState<null | {
    summary: string;
    stack: string[];
    timeframe: string;
    expectedGain: string;
  }>(null);

  const handleGenerateAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customBottleneck.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setAuditSubmitted(true);
      const blueprint = {
        summary: `Automated Pipeline for ${teamDept}: Direct ingestion pipeline bypassing manual spreadsheet consolidation with real-time verification and auto-dispatch.`,
        stack: ['Webhook / Event Trigger', 'Specialized LLM Intent Extractor', 'Secure REST API Bridge', 'Automated Audit Log'],
        timeframe: 'Estimated 2–3 weeks deployment',
        expectedGain: '70–85% reduction in repetitive manual processing hours',
      };
      setGeneratedBlueprint(blueprint);

      // Save into admin store for lead tracking
      adminStore.addAudit({
        templateId: `custom-${teamDept.toLowerCase().replace(/\s+/g, '-')}`,
        templateName: `Custom Pipeline: ${teamDept}`,
        businessImpact: blueprint.summary,
        estimatedRoiMultiplier: '4.8x',
        turnaroundTime: blueprint.timeframe,
        clientName: `Simulator User (${teamDept})`,
        clientEmail: 'Inquiry Pending',
        status: 'Pending Review',
      });
    }, 900);
  };

  return (
    <section id="workflow-auditor" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-r from-purple-200/40 via-violet-200/30 to-indigo-200/30 rounded-full blur-[150px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Workflow Architect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            Explore Pre-Engineered Pipelines
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Select a verified production architecture or simulate an instant AI automation blueprint for your specific bottleneck.
          </p>
        </div>

        {/* Interactive Architecture Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {TEMPLATES.map((tmpl) => {
            const isSelected = selectedTemplate.id === tmpl.id;
            return (
              <button
                key={tmpl.id}
                type="button"
                onClick={() => {
                  setSelectedTemplate(tmpl);
                  setAuditSubmitted(false);
                }}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-violet-400 shadow-[0_8px_30px_rgba(139,92,246,0.15)] ring-2 ring-violet-500/20 scale-[1.02]'
                    : 'bg-white/70 border-purple-100 hover:bg-white hover:border-purple-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                        isSelected ? 'bg-violet-100 text-violet-800' : 'bg-purple-50 text-slate-600'
                      }`}
                    >
                      ROI {tmpl.estimatedRoiMultiplier}
                    </span>
                    {isSelected && <span className="w-2 h-2 rounded-full bg-violet-600 animate-ping"></span>}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 line-clamp-2">{tmpl.name}</h4>
                </div>
                <div className="mt-3 text-[11px] text-violet-700 font-medium flex items-center gap-1">
                  <span>View Pipeline</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Column: Deep Dive Pipeline Inspector */}
          <div className="lg:col-span-7 bg-white/95 border border-purple-200/90 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-purple-100">
                <div>
                  <span className="text-[10px] font-mono text-violet-700 font-bold uppercase tracking-wider block">
                    ARCHITECTURE SPECIFICATION
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{selectedTemplate.name}</h3>
                </div>
                <div className="px-3 py-1 rounded-xl bg-purple-50 border border-purple-200 text-xs font-mono text-violet-800 font-bold shrink-0">
                  {selectedTemplate.turnaroundTime}
                </div>
              </div>

              {/* Flow Steps with connected line */}
              <div className="space-y-4 mb-8 relative">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Multi-Stage Autonomous Pipeline:
                </div>
                {selectedTemplate.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 relative z-10">
                    <div className="w-6 h-6 rounded-full bg-purple-100 border border-purple-200 text-violet-700 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="p-3.5 rounded-2xl bg-purple-50/60 border border-purple-100 text-xs font-medium text-slate-800 flex-1">
                      {step}
                    </div>
                  </div>
                ))}
              </div>

              {/* Spec Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-purple-100">
                <div className="p-3 rounded-xl bg-purple-50/50 border border-purple-100">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">Trigger Source</span>
                  <span className="text-xs font-semibold text-slate-800">{selectedTemplate.trigger}</span>
                </div>
                <div className="p-3 rounded-xl bg-purple-50/50 border border-purple-100">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">Business Impact</span>
                  <span className="text-xs font-semibold text-emerald-700">{selectedTemplate.businessImpact}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-purple-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">Deployable into your current software stack</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900"
              >
                <span>Request Custom Spec →</span>
              </a>
            </div>
          </div>

          {/* Right Column: Custom Bottleneck Simulator */}
          <div className="lg:col-span-5 bg-gradient-to-b from-white via-purple-50/40 to-white border border-purple-200/90 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-violet-700 text-xs font-bold uppercase tracking-wider mb-2">
                <Bot className="w-4 h-4" />
                <span>Instant Architecture Simulator</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Have a Unique Bottleneck?
              </h3>
              <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                Describe the repetitive task your team does manually to receive a synthesized automated architecture draft.
              </p>

              <form onSubmit={handleGenerateAudit} className="space-y-4">
                <div>
                  <label htmlFor="auditor-dept" className="block text-xs font-bold text-slate-700 mb-1">
                    Department / Area
                  </label>
                  <select
                    id="auditor-dept"
                    value={teamDept}
                    onChange={(e) => setTeamDept(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs text-slate-800 focus:outline-none focus:border-violet-500"
                  >
                    <option value="Operations">Operations & Back-Office</option>
                    <option value="Sales & Revenue">Sales & Lead Qualification</option>
                    <option value="Finance & Accounting">Finance & Billing</option>
                    <option value="Customer Support">Customer Support & Triage</option>
                    <option value="Engineering & DevOps">Engineering & Internal Tools</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="auditor-bottleneck" className="block text-xs font-bold text-slate-700 mb-1">
                    What is the manual process?
                  </label>
                  <textarea
                    id="auditor-bottleneck"
                    rows={3}
                    required
                    value={customBottleneck}
                    onChange={(e) => setCustomBottleneck(e.target.value)}
                    placeholder="e.g. Exporting CSV from Stripe, cross-referencing with Postgres, and emailing managers for confirmation..."
                    className="w-full px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isGenerating || !customBottleneck.trim()}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 disabled:opacity-50 text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      <span>Synthesizing Architecture...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generate Architecture Blueprint</span>
                    </>
                  )}
                </button>
              </form>

              {/* Generated Result Box */}
              {auditSubmitted && generatedBlueprint && (
                <div className="mt-5 p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs text-slate-700 animate-fadeIn space-y-3">
                  <div className="flex items-center gap-1.5 text-violet-800 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Proposed Architecture:</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600">
                    {generatedBlueprint.summary}
                  </p>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">Key Modules:</span>
                    <div className="flex flex-wrap gap-1">
                      {generatedBlueprint.stack.map((s, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-white border border-purple-200 text-violet-800 font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-purple-200 flex justify-between items-center text-[10px] text-slate-500">
                    <span>{generatedBlueprint.timeframe}</span>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=Custom%20Pipeline%20Inquiry%20(${teamDept})&body=Bottleneck:%20${encodeURIComponent(
                        customBottleneck
                      )}`}
                      className="font-bold text-violet-700 hover:text-violet-900"
                    >
                      Book Blueprint Call →
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 text-center">
              <span className="text-[11px] text-slate-400 font-mono">Prism Lab Engineering Standards • Zero Lock-In</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
