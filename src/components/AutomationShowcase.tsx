"use client";

import React, { useState, useEffect } from 'react';
import { WORKFLOW_STAGES } from '../data/siteData';
import {
  Inbox,
  Eye,
  GitBranch,
  Cpu,
  CheckCircle2,
  Play,
  Pause,
  ArrowRight,
  Sparkles,
  Terminal,
  RefreshCw,
  FileText,
  MessageSquare,
  Users,
  Check,
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Inbox,
  Eye,
  GitBranch,
  Cpu,
  CheckCircle2,
};

interface PipelineScenario {
  id: string;
  name: string;
  category: string;
  icon: React.ElementType;
  triggerPayload: string;
  aiLogic: string;
  executionOutcome: string;
  latencyMs: number;
  accuracy: string;
  steps: { name: string; latency: string; status: 'completed' | 'active' | 'queued' }[];
}

const PIPELINE_SCENARIOS: PipelineScenario[] = [
  {
    id: 'invoice-erp',
    name: 'Invoice Ingestion & ERP Reconciliation',
    category: 'Finance & Operations',
    icon: FileText,
    triggerPayload: 'Received vendor PDF "INV-2026-8894.pdf" via ap@company.com ($24,500.00 from Acme Cloud Infra)',
    aiLogic: 'Multi-modal LLM extracts line items, validates against PO #4092, calculates tax variance (0.00%), checks vendor bank routing',
    executionOutcome: 'Posted to NetSuite General Ledger; payment scheduled for net-30; payment receipt confirmation emailed to vendor',
    latencyMs: 184,
    accuracy: '99.98%',
    steps: [
      { name: 'Webhook Ingestion & MIME Parsing', latency: '12ms', status: 'completed' },
      { name: 'Neural OCR & Line-Item Structuring', latency: '86ms', status: 'completed' },
      { name: 'PO 3-Way Match & Fraud Heuristics', latency: '44ms', status: 'completed' },
      { name: 'NetSuite REST API Ledger Injection', latency: '42ms', status: 'completed' },
    ],
  },
  {
    id: 'support-triage',
    name: 'Tier-1 Support Auto-Resolution',
    category: 'Customer Experience',
    icon: MessageSquare,
    triggerPayload: 'Inbound customer ticket: "Can we downgrade our plan to Team tier and export all workspace audit logs?"',
    aiLogic: 'Semantic classifier identifies intent: Plan Adjustment + Audit Log Request; fetches org permission matrix from Postgres',
    executionOutcome: 'Generated secure S3 audit export link; draft tier migration approval sent to workspace owner; ticket resolved in Zendesk',
    latencyMs: 142,
    accuracy: '99.94%',
    steps: [
      { name: 'Zendesk Webhook & Context Retrieval', latency: '18ms', status: 'completed' },
      { name: 'Intent Classification & Policy Verification', latency: '68ms', status: 'completed' },
      { name: 'Secure S3 Presigned URL Generation', latency: '28ms', status: 'completed' },
      { name: 'Zendesk Resolution & Slack Notification', latency: '28ms', status: 'completed' },
    ],
  },
  {
    id: 'lead-enrichment',
    name: 'Inbound Lead Enrichment & CRM Sync',
    category: 'Revenue & Sales',
    icon: Users,
    triggerPayload: 'Demo request form submitted: david@globex.io (Title: "VP Engineering", 450 employees)',
    aiLogic: 'Enrichment agent scrapes tech stack, pulls recent funding rounds, scores enterprise fit (94/100 tier-1)',
    executionOutcome: 'Lead created in HubSpot CRM, assigned to Enterprise AE, customized calendar invite sent with personalized deck',
    latencyMs: 210,
    accuracy: '100%',
    steps: [
      { name: 'Form Webhook Ingestion & Deduplication', latency: '14ms', status: 'completed' },
      { name: 'Clearbit / LinkedIn Neural Enrichment', latency: '110ms', status: 'completed' },
      { name: 'Fit Scoring & Territory Assignment Matrix', latency: '38ms', status: 'completed' },
      { name: 'HubSpot Deal Creation & Slack Alert', latency: '48ms', status: 'completed' },
    ],
  },
];

export const AutomationShowcase: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('invoice-erp');
  const [isSimulatingRun, setIsSimulatingRun] = useState<boolean>(false);
  const [simulationProgress, setSimulationProgress] = useState<number>(100);

  // Cycle automatically through stages when not simulating
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStageId((prev) => (prev >= WORKFLOW_STAGES.length ? 1 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentStage = WORKFLOW_STAGES.find((s) => s.id === activeStageId) || WORKFLOW_STAGES[0];
  const activeScenario = PIPELINE_SCENARIOS.find((s) => s.id === selectedScenarioId) || PIPELINE_SCENARIOS[0];

  const handleTriggerSimulation = () => {
    setIsSimulatingRun(true);
    setSimulationProgress(0);
    setIsPlaying(false);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 25;
      setSimulationProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => setIsSimulatingRun(false), 600);
      }
    }, 250);
  };

  return (
    <section
      id="automation"
      className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-purple-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-violet-200/30 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
            <span>Live Architecture Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            From Manual Work to Intelligent Automation
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            Inspect how Prism Lab replaces multi-hour human latency with sub-second verified AI pipelines.
          </p>
        </div>

        {/* 5-Stage Horizontal Flow Diagram */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-5xl mx-auto mb-4 px-2">
            <div className="flex items-center gap-2 text-xs font-mono text-violet-800 font-semibold">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>PIPELINE ARCHITECTURE • 5 EXECUTION NODES</span>
            </div>
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-white hover:bg-purple-50 border border-purple-200 text-slate-700 hover:text-violet-700 transition-colors shadow-xs"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3 text-amber-500" />
                  <span>Pause Auto-Flow</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-emerald-600" />
                  <span>Cycle Flow</span>
                </>
              )}
            </button>
          </div>

          <div className="relative overflow-x-auto pb-4 pt-2">
            <div className="min-w-[760px] max-w-5xl mx-auto grid grid-cols-5 gap-3 relative">
              
              {/* Connecting Flow Line */}
              <div className="absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-purple-200 -z-0">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 transition-all duration-500"
                  style={{ width: `${((activeStageId - 1) / (WORKFLOW_STAGES.length - 1)) * 100}%` }}
                ></div>
              </div>

              {WORKFLOW_STAGES.map((stage) => {
                const Icon = iconMap[stage.iconName] || Inbox;
                const isActive = activeStageId === stage.id;
                const isPast = activeStageId > stage.id;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setActiveStageId(stage.id);
                      setIsPlaying(false);
                    }}
                    className={`group relative z-10 flex flex-col items-center text-center p-3 rounded-2xl transition-all duration-300 focus:outline-none ${
                      isActive
                        ? 'bg-white border border-violet-400 shadow-[0_8px_25px_rgba(139,92,246,0.18)] scale-105'
                        : 'bg-white/70 border border-purple-100 hover:border-purple-300'
                    }`}
                  >
                    {/* Step Node Icon */}
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-2.5 transition-all duration-300 shadow-xs ${
                        isActive
                          ? 'text-white'
                          : isPast
                          ? 'text-violet-600 bg-purple-100/70'
                          : 'text-slate-500 bg-purple-50'
                      }`}
                      style={{
                        backgroundColor: isActive ? stage.color : undefined,
                        boxShadow: isActive ? `0 4px 15px ${stage.color}50` : undefined,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[10px] font-mono font-bold text-violet-600 mb-0.5">
                      STAGE {stage.stageNumber}
                    </span>
                    <span className={`text-xs font-bold ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                      {stage.title}
                    </span>
                    <span className="text-[10px] text-slate-500 truncate max-w-full">
                      {stage.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Production Pipeline Sandbox */}
        <div className="max-w-5xl mx-auto bg-white/95 border border-purple-200/90 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(139,92,246,0.08)] relative overflow-hidden">
          
          {/* Top Bar with Scenario Switcher */}
          <div className="flex flex-col sm:row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-purple-100">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-violet-600 block mb-1">
                Interactive Pipeline Sandbox
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                Test Real-World Automation Scenarios
              </h3>
            </div>

            {/* Scenario Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {PIPELINE_SCENARIOS.map((sc) => {
                const Icon = sc.icon;
                const isSelected = selectedScenarioId === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setSelectedScenarioId(sc.id);
                      setIsSimulatingRun(false);
                      setSimulationProgress(100);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/20'
                        : 'bg-purple-50 text-slate-700 hover:bg-purple-100 border border-purple-200/80'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{sc.name.split(' ')[0]} {sc.name.split(' ')[1]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scenario Overview Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
            
            {/* Left: Input, AI Reasoning, Output Flow */}
            <div className="lg:col-span-7 space-y-3">
              
              {/* Trigger Input */}
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100">
                <div className="text-[11px] font-mono font-bold uppercase text-sky-700 mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600"></span>
                  <span>1. Ingested Event Payload</span>
                </div>
                <p className="text-xs font-mono text-slate-700 leading-relaxed bg-white p-2.5 rounded-xl border border-purple-100 shadow-xs">
                  {activeScenario.triggerPayload}
                </p>
              </div>

              {/* Cognitive Reasoning */}
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100">
                <div className="text-[11px] font-mono font-bold uppercase text-violet-700 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-violet-600" />
                  <span>2. Cognitive AI Reasoning & Validation</span>
                </div>
                <p className="text-xs font-mono text-slate-700 leading-relaxed bg-white p-2.5 rounded-xl border border-purple-100 shadow-xs">
                  {activeScenario.aiLogic}
                </p>
              </div>

              {/* Action Outcome */}
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100">
                <div className="text-[11px] font-mono font-bold uppercase text-emerald-700 mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>3. Verified Action & Destination Sync</span>
                </div>
                <p className="text-xs font-mono text-slate-700 leading-relaxed bg-white p-2.5 rounded-xl border border-purple-100 shadow-xs">
                  {activeScenario.executionOutcome}
                </p>
              </div>

            </div>

            {/* Right: Live Telemetry Terminal & Execution Trigger */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#1E1B4B] to-[#0F172A] border border-purple-900/40 rounded-3xl p-5 flex flex-col justify-between text-white shadow-lg">
              
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-purple-900/60">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-violet-400" />
                    <span className="text-xs font-mono text-purple-200 font-bold">Execution Telemetry</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                    {activeScenario.accuracy} Accuracy
                  </span>
                </div>

                {/* Sub-step trace */}
                <div className="space-y-2.5 mb-6 font-mono text-xs">
                  {activeScenario.steps.map((step, idx) => {
                    const isStepDone = simulationProgress >= ((idx + 1) * 25);
                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-between p-2 rounded-lg transition-all ${
                          isStepDone
                            ? 'bg-purple-900/40 text-purple-100 border border-purple-700/40'
                            : 'bg-transparent text-purple-400/40 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          {isStepDone ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          ) : (
                            <span className="w-3.5 h-3.5 rounded-full border border-purple-600 flex items-center justify-center text-[9px] text-purple-400">
                              {idx + 1}
                            </span>
                          )}
                          <span className="truncate">{step.name}</span>
                        </div>
                        <span className="text-[10px] text-cyan-300 shrink-0 ml-2 font-bold">
                          {isStepDone ? step.latency : '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Total Latency Meter */}
                <div className="p-3 rounded-xl bg-purple-900/30 border border-purple-800/40 flex items-center justify-between mb-4">
                  <span className="text-xs text-purple-300">Total Execution Latency:</span>
                  <span className="text-sm font-bold font-mono text-cyan-300">
                    {activeScenario.latencyMs} ms
                  </span>
                </div>
              </div>

              {/* Run Simulation Trigger Button */}
              <div>
                <button
                  type="button"
                  onClick={handleTriggerSimulation}
                  disabled={isSimulatingRun}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-slate-900 hover:bg-purple-50 text-xs font-bold transition-all active:scale-[0.98] disabled:opacity-50 shadow-md"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-violet-600 ${isSimulatingRun ? 'animate-spin' : ''}`} />
                  <span>{isSimulatingRun ? 'Executing Pipeline Trace...' : 'Simulate Live Event Trigger'}</span>
                </button>
              </div>

            </div>

          </div>

          {/* Bottom Action Footer */}
          <div className="pt-4 border-t border-purple-100 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-600">
              Prism Lab designs custom pipelines tailored directly to your CRM, ERP, and internal databases.
            </span>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl border border-purple-200 transition-colors"
            >
              <span>Build Custom Pipeline →</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
