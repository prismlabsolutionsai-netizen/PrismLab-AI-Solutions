"use client";

import React, { useState, useEffect } from 'react';
import {
  Database,
  Brain,
  Cpu,
  CheckCircle2,
  Play,
  Pause,
  Sparkles,
  Activity,
  ArrowRight,
} from 'lucide-react';

interface StageData {
  id: number;
  number: string;
  title: string;
  category: string;
  badge: string;
  icon: React.ElementType;
  color: string;
  glowColor: string;
  inputSample: string;
  outputResult: string;
  latency: string;
  confidence: string;
}

const STAGES: StageData[] = [
  {
    id: 0,
    number: '01',
    title: 'Data Ingestion',
    category: 'Multi-Source Stream',
    badge: 'Raw Unstructured',
    icon: Database,
    color: '#06b6d4', // Cyan 500
    glowColor: 'rgba(6, 182, 212, 0.35)',
    inputSample: 'Inbound PDF invoices, emails, webhooks, Zendesk tickets & ERP logs',
    outputResult: 'Structured binary stream normalized for neural ingestion',
    latency: '14ms',
    confidence: '100% Ingested',
  },
  {
    id: 1,
    number: '02',
    title: 'Cognitive AI',
    category: 'Neural Reasoning',
    badge: 'Multi-Modal LLM',
    icon: Brain,
    color: '#8b5cf6', // Violet 500
    glowColor: 'rgba(139, 92, 246, 0.4)',
    inputSample: 'Normalized document tokens & conversational context vectors',
    outputResult: 'Strict validated JSON schema with extracted entities & intent',
    latency: '78ms',
    confidence: '99.94% Match',
  },
  {
    id: 2,
    number: '03',
    title: 'Agentic Logic',
    category: 'Policy & Guardrails',
    badge: 'Autonomous Rules',
    icon: Cpu,
    color: '#6366f1', // Indigo 500
    glowColor: 'rgba(99, 102, 241, 0.4)',
    inputSample: 'Verified JSON payload + Enterprise permission matrix',
    outputResult: 'Autonomous approval generated under safety guardrails',
    latency: '36ms',
    confidence: 'Zero Drift',
  },
  {
    id: 3,
    number: '04',
    title: 'Action & Execution',
    category: 'Verified Delivery',
    badge: 'Zero Manual Work',
    icon: CheckCircle2,
    color: '#d946ef', // Fuchsia 500
    glowColor: 'rgba(217, 70, 239, 0.4)',
    inputSample: 'Approved transaction token & idempotent mutation payload',
    outputResult: 'NetSuite ERP updated, ledger closed, stakeholder notified',
    latency: '22ms',
    confidence: 'Complete',
  },
];

export const HeroPrismEngine: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  // Auto-cycle through all 4 stages sequentially
  useEffect(() => {
    if (!isPlaying) return;

    const stageTimer = setInterval(() => {
      setActiveStageId((prev) => (prev + 1) % STAGES.length);
      setProgress(0);
    }, 3400);

    return () => clearInterval(stageTimer);
  }, [isPlaying]);

  // Progress bar animation for the active stage
  useEffect(() => {
    if (!isPlaying) return;

    setProgress(0);
    const stepTime = 40;
    const increment = 100 / (3400 / stepTime);

    const progressTimer = setInterval(() => {
      setProgress((prev) => Math.min(prev + increment, 100));
    }, stepTime);

    return () => clearInterval(progressTimer);
  }, [isPlaying, activeStageId]);

  const activeStage = STAGES[activeStageId];

  return (
    <div className="w-full max-w-xl bg-white/95 border border-purple-200/90 rounded-3xl p-5 sm:p-7 backdrop-blur-2xl shadow-[0_25px_60px_rgba(139,92,246,0.14)] relative overflow-hidden transition-all duration-300">
      
      {/* Background soft ambient gradient mesh */}
      <div
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[90px] pointer-events-none transition-all duration-700 opacity-60"
        style={{ backgroundColor: activeStage.glowColor }}
      ></div>
      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-200/40 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Clean Minimal Title & Stream Control Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-purple-100/80 relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
            Intelligence Flow Engine
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(!isPlaying);
              setProgress(0);
            }}
            className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 bg-purple-50/80 hover:bg-purple-100/90 border border-purple-200/70 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            title={isPlaying ? 'Pause auto-cycle' : 'Play auto-cycle'}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3 text-violet-600" />
                <span className="font-medium text-[11px]">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-emerald-600 fill-emerald-600" />
                <span className="font-medium text-[11px]">Resume</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Central 3D Optical Refraction Stage */}
      <div className="relative w-full h-[185px] sm:h-[200px] flex items-center justify-center my-1 rounded-2xl bg-gradient-to-b from-purple-50/50 via-violet-50/20 to-white/90 border border-purple-100/90 p-2 overflow-hidden shadow-[inset_0_2px_8px_rgba(139,92,246,0.04)]">
        
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-[0.22] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(139,92,246,0.35) 1px, transparent 0)',
            backgroundSize: '16px 16px',
          }}
        ></div>

        <svg viewBox="0 0 540 200" className="w-full h-full relative z-10" style={{ overflow: 'visible' }}>
          <defs>
            {/* Input Coherent Beam Gradient - High contrast & vibrant */}
            <linearGradient id="incidentLaser" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="30%" stopColor="#818cf8" />
              <stop offset="70%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#d946ef" />
            </linearGradient>

            {/* Dispersion Spectrum Gradients */}
            <linearGradient id="beamCyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="30%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>

            <linearGradient id="beamViolet" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>

            <linearGradient id="beamIndigo" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>

            <linearGradient id="beamMagenta" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#d946ef" />
              <stop offset="100%" stopColor="#c026d3" />
            </linearGradient>

            {/* Crystal Glass Shading Gradients */}
            <linearGradient id="crystalFaceLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.9)" />
              <stop offset="60%" stopColor="rgba(124, 58, 237, 0.92)" />
              <stop offset="100%" stopColor="rgba(147, 51, 234, 0.95)" />
            </linearGradient>

            <linearGradient id="crystalFaceRight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(168, 85, 247, 0.92)" />
              <stop offset="60%" stopColor="rgba(217, 70, 239, 0.95)" />
              <stop offset="100%" stopColor="rgba(192, 38, 211, 0.9)" />
            </linearGradient>

            <linearGradient id="crystalBase" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.7)" />
              <stop offset="50%" stopColor="rgba(139, 92, 246, 0.8)" />
              <stop offset="100%" stopColor="rgba(217, 70, 239, 0.7)" />
            </linearGradient>
          </defs>

          {/* 1. INPUT LASER BEAM (Entering into Prism Left Face from Ingest Source) */}
          <g>
            {/* Outer soft aura */}
            <line
              x1="20"
              y1="100"
              x2="236"
              y2="100"
              stroke="#a855f7"
              strokeWidth="10"
              strokeOpacity="0.25"
              strokeLinecap="round"
            />
            {/* Solid vibrant core beam */}
            <line
              x1="20"
              y1="100"
              x2="236"
              y2="100"
              stroke="url(#incidentLaser)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Pulsing White laser core dashes (Flowing rightward into Prism) */}
            <line
              x1="20"
              y1="100"
              x2="236"
              y2="100"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-dashoffset"
                values="0;-64"
                dur="1.2s"
                repeatCount="indefinite"
              />
            </line>
            {/* Flowing photon particle bullet */}
            <circle cx="0" cy="0" r="4" fill="#ffffff">
              <animateMotion
                path="M 20,100 L 236,100"
                dur="1.1s"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          {/* Raw Ingest Source Pin & Badge */}
          <g transform="translate(18, 100)">
            <circle cx="0" cy="0" r="6" fill="#38bdf8" />
            <circle cx="0" cy="0" r="10" fill="#38bdf8" fillOpacity="0.3">
              <animate attributeName="r" values="6;14;6" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* Incoming Data Node Label - Positioned cleanly above input line */}
          <g transform="translate(50, 74)">
            <rect
              x="0"
              y="-12"
              width="96"
              height="24"
              rx="12"
              fill="#ffffff"
              stroke="#c084fc"
              strokeWidth="1.5"
            />
            <circle cx="14" cy="0" r="3.5" fill="#7c3aed">
              <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <text x="24" y="4" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="#581c87">
              RAW INGEST
            </text>
          </g>

          {/* 2. Central 3D Optical Glass Pyramid Prism */}
          <g transform="translate(255, 100)">
            {/* Ambient Base Shadow underneath prism */}
            <ellipse cx="0" cy="55" rx="55" ry="14" fill="rgba(139, 92, 246, 0.28)" />

            {/* Left Glass Facet */}
            <polygon
              points="-38,45 0,-60 0,45"
              fill="url(#crystalFaceLeft)"
              stroke="#06b6d4"
              strokeWidth="1.2"
              strokeLinejoin="round"
              className="transition-all duration-500"
              style={{
                filter: activeStageId === 0 || activeStageId === 1 ? 'brightness(1.25)' : 'brightness(1)',
              }}
            />

            {/* Right Glass Facet */}
            <polygon
              points="0,-60 38,45 0,45"
              fill="url(#crystalFaceRight)"
              stroke="#d946ef"
              strokeWidth="1.2"
              strokeLinejoin="round"
              className="transition-all duration-500"
              style={{
                filter: activeStageId === 2 || activeStageId === 3 ? 'brightness(1.25)' : 'brightness(1)',
              }}
            />

            {/* Center Razor Bevel Ridge */}
            <line
              x1="0"
              y1="-60"
              x2="0"
              y2="45"
              stroke="rgba(255, 255, 255, 0.95)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Bottom Base Chamfer */}
            <polygon
              points="-38,45 0,55 38,45 0,45"
              fill="url(#crystalBase)"
              stroke="rgba(139, 92, 246, 0.5)"
              strokeWidth="1"
            />

            {/* Internal Prismatic Caustic Sparkle (Center) */}
            <circle cx="0" cy="-5" r="7" fill="rgba(255, 255, 255, 0.95)">
              <animate attributeName="r" values="5;9;5" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
            </circle>

            {/* Apex Sparkle Star */}
            <circle cx="0" cy="-60" r="3" fill="#ffffff" />
            <line x1="-8" y1="-60" x2="8" y2="-60" stroke="#ffffff" strokeWidth="1" />
            <line x1="0" y1="-68" x2="0" y2="-52" stroke="#ffffff" strokeWidth="1" />
          </g>

          {/* 3. Four Refracted Laser Beams & Particles */}
          
          {/* Beam 0: Cyan (Data Ingestion) */}
          <g>
            <path
              d="M 255,100 C 330,85 410,45 510,35"
              fill="none"
              stroke="url(#beamCyan)"
              strokeWidth={activeStageId === 0 ? '5' : '2'}
              strokeOpacity={activeStageId === 0 ? '1' : '0.4'}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <circle cx="0" cy="0" r="4.5" fill="#06b6d4">
              <animateMotion
                path="M 255,100 C 330,85 410,45 510,35"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          {/* Beam 1: Violet (Cognitive AI) */}
          <g>
            <path
              d="M 255,100 C 335,95 410,75 510,75"
              fill="none"
              stroke="url(#beamViolet)"
              strokeWidth={activeStageId === 1 ? '5' : '2'}
              strokeOpacity={activeStageId === 1 ? '1' : '0.4'}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <circle cx="0" cy="0" r="4.5" fill="#8b5cf6">
              <animateMotion
                path="M 255,100 C 335,95 410,75 510,75"
                dur="1.6s"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          {/* Beam 2: Indigo (Agentic Logic) */}
          <g>
            <path
              d="M 255,100 C 335,105 410,125 510,125"
              fill="none"
              stroke="url(#beamIndigo)"
              strokeWidth={activeStageId === 2 ? '5' : '2'}
              strokeOpacity={activeStageId === 2 ? '1' : '0.4'}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <circle cx="0" cy="0" r="4.5" fill="#6366f1">
              <animateMotion
                path="M 255,100 C 335,105 410,125 510,125"
                dur="1.8s"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          {/* Beam 3: Fuchsia (Action & Execution) */}
          <g>
            <path
              d="M 255,100 C 330,115 410,155 510,165"
              fill="none"
              stroke="url(#beamMagenta)"
              strokeWidth={activeStageId === 3 ? '5' : '2'}
              strokeOpacity={activeStageId === 3 ? '1' : '0.4'}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
            <circle cx="0" cy="0" r="4.5" fill="#d946ef">
              <animateMotion
                path="M 255,100 C 330,115 410,155 510,165"
                dur="1.3s"
                repeatCount="indefinite"
              />
            </circle>
          </g>

          {/* Endpoint Output Target Pins */}
          <g transform="translate(510, 35)">
            <circle cx="0" cy="0" r={activeStageId === 0 ? '6' : '4'} fill="#06b6d4" />
          </g>
          <g transform="translate(510, 75)">
            <circle cx="0" cy="0" r={activeStageId === 1 ? '6' : '4'} fill="#8b5cf6" />
          </g>
          <g transform="translate(510, 125)">
            <circle cx="0" cy="0" r={activeStageId === 2 ? '6' : '4'} fill="#6366f1" />
          </g>
          <g transform="translate(510, 165)">
            <circle cx="0" cy="0" r={activeStageId === 3 ? '6' : '4'} fill="#d946ef" />
          </g>
        </svg>

        {/* Center Floating Label Badge */}
        <div className="absolute top-[52%] left-[47%] -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-white/95 border border-purple-200 text-[10px] font-mono text-violet-900 font-bold shadow-[0_4px_12px_rgba(139,92,246,0.18)] pointer-events-none flex items-center gap-1.5 backdrop-blur-sm z-20">
          <Sparkles className="w-2.5 h-2.5 text-violet-600" />
          <span>NEURAL PRISM</span>
        </div>

      </div>

      {/* 4 Pipeline Stage Selector Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-4 relative z-10">
        {STAGES.map((stage) => {
          const Icon = stage.icon;
          const isActive = activeStageId === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => {
                setActiveStageId(stage.id);
                setIsPlaying(false);
                setProgress(0);
              }}
              className={`p-3 rounded-2xl text-left transition-all duration-200 border relative overflow-hidden group cursor-pointer ${
                isActive
                  ? 'bg-white border-violet-400 shadow-[0_8px_20px_rgba(139,92,246,0.16)] -translate-y-0.5 ring-2 ring-violet-400/30'
                  : 'bg-white/80 border-purple-100 hover:bg-white hover:border-purple-300'
              }`}
            >
              {/* Active Step Progress Indicator Bar at Top of Card */}
              {isActive && isPlaying && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-purple-100 overflow-hidden">
                  <div
                    className="h-full transition-all duration-75"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: stage.color,
                    }}
                  ></div>
                </div>
              )}

              <div className="flex items-center justify-between mb-1.5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                  style={{
                    backgroundColor: `${stage.color}15`,
                    color: stage.color,
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="text-xs font-bold text-slate-900 leading-tight">
                {stage.title}
              </div>

              <div className="text-[11px] text-slate-500 font-medium mt-0.5 truncate">
                {stage.category}
              </div>
            </button>
          );
        })}
      </div>

      {/* Real-time Execution Telemetry & Detail Console */}
      <div className="w-full mt-4 p-4 rounded-2xl bg-gradient-to-r from-purple-50/80 via-white to-purple-50/60 border border-purple-100/90 shadow-xs relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-purple-100">
          <div className="flex items-center gap-2">
            <div
              className="p-1.5 rounded-lg"
              style={{ backgroundColor: `${activeStage.color}18`, color: activeStage.color }}
            >
              {React.createElement(activeStage.icon, { className: 'w-4 h-4' })}
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <span>{activeStage.title}</span>
                <span
                  className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `${activeStage.color}15`,
                    color: activeStage.color,
                    border: `1px solid ${activeStage.color}30`,
                  }}
                >
                  {activeStage.badge}
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-slate-500 flex items-center gap-1">
              <Activity className="w-3 h-3 text-violet-600" />
              <span className="text-slate-800 font-semibold">{activeStage.latency}</span>
            </span>
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-semibold border border-emerald-200/80">
              {activeStage.confidence}
            </span>
          </div>
        </div>

        {/* Live Transformation Pipeline Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-2.5 rounded-xl bg-white/90 border border-purple-100/80 shadow-xs">
            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider font-semibold block mb-1">
              Inbound Stream:
            </span>
            <p className="text-slate-800 font-medium leading-relaxed">
              {activeStage.inputSample}
            </p>
          </div>

          <div className="p-2.5 rounded-xl bg-white/90 border border-purple-100/80 shadow-xs">
            <span className="text-[10px] font-mono text-slate-600 uppercase tracking-wider font-semibold block mb-1">
              Output Transformation:
            </span>
            <p className="text-slate-800 font-medium leading-relaxed">
              {activeStage.outputResult}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
