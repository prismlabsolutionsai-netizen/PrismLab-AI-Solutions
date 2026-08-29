"use client";

import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight, DollarSign, Clock, Zap, TrendingUp, CheckCircle, Shield } from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [teamSize, setTeamSize] = useState<number>(12);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(8);
  const [hourlyRate, setHourlyRate] = useState<number>(65);
  const [automationRate, setAutomationRate] = useState<number>(75); // 75% automation efficiency

  const calculation = useMemo(() => {
    // Annual work weeks ~ 48 weeks
    const weeksPerYear = 48;
    const totalManualHoursYearly = teamSize * hoursPerWeek * weeksPerYear;
    const totalManualCostYearly = totalManualHoursYearly * hourlyRate;

    const hoursSavedYearly = Math.round(totalManualHoursYearly * (automationRate / 100));
    const dollarsSavedYearly = Math.round(hoursSavedYearly * hourlyRate);

    // Typical Prism Lab deployment is rapid (2-4 weeks) with high ROI
    const estimatedPaybackWeeks = Math.max(2, Math.round((18000 / (dollarsSavedYearly / weeksPerYear)) * 10) / 10);
    const speedBoost = Math.round((100 / (100 - automationRate)) * 10) / 10;

    return {
      hoursSavedYearly,
      dollarsSavedYearly,
      totalManualCostYearly,
      estimatedPaybackWeeks,
      speedBoost,
    };
  }, [teamSize, hoursPerWeek, hourlyRate, automationRate]);

  return (
    <section id="roi-calculator" className="relative py-12 sm:py-14 lg:py-16 bg-[#FAF9FE] border-t border-purple-100/80 overflow-hidden">
      
      {/* Subtle Studio Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-100/90 border border-violet-200 text-violet-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Calculator className="w-3.5 h-3.5" />
            <span>Economic Impact Model</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
            Quantify Your Automation ROI
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Model the direct financial return and reclaimed human hours from deploying Prism Lab AI automation pipelines.
          </p>
        </div>

        {/* Interactive Calculator Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Left Column: Tactile Slider Controls */}
          <div className="lg:col-span-6 bg-white/95 border border-purple-200/90 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-[0_15px_40px_rgba(139,92,246,0.08)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-purple-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span>Operational Parameters</span>
                </h3>
                <span className="text-xs font-mono text-violet-700 font-bold bg-purple-100/80 px-3 py-1 rounded-full border border-purple-200">
                  Live Dynamic Model
                </span>
              </div>

              {/* Slider 1: Team Size */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="roi-team-size-slider" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Team Members Performing Manual Work
                  </label>
                  <span className="text-sm font-bold font-mono text-violet-700 bg-purple-50 px-2.5 py-0.5 rounded-lg border border-purple-200">
                    {teamSize} {teamSize === 1 ? 'person' : 'people'}
                  </span>
                </div>
                <input
                  id="roi-team-size-slider"
                  type="range"
                  min="1"
                  max="100"
                  step="1"
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                  <span>1 person</span>
                  <span>50</span>
                  <span>100+</span>
                </div>
              </div>

              {/* Slider 2: Manual Hours Per Week */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="roi-hours-slider" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Hours Spent on Repetitive Tasks / Week
                  </label>
                  <span className="text-sm font-bold font-mono text-indigo-700 bg-purple-50 px-2.5 py-0.5 rounded-lg border border-purple-200">
                    {hoursPerWeek} hrs / member
                  </span>
                </div>
                <input
                  id="roi-hours-slider"
                  type="range"
                  min="2"
                  max="25"
                  step="1"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                  <span>2 hrs (Light)</span>
                  <span>12 hrs</span>
                  <span>25 hrs (Heavy)</span>
                </div>
              </div>

              {/* Slider 3: Average Hourly Rate */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="roi-rate-slider" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Average Fully-Loaded Hourly Rate
                  </label>
                  <span className="text-sm font-bold font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200">
                    ${hourlyRate} / hr
                  </span>
                </div>
                <input
                  id="roi-rate-slider"
                  type="range"
                  min="25"
                  max="180"
                  step="5"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full h-2 bg-purple-100 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
                <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                  <span>$25/hr</span>
                  <span>$100/hr</span>
                  <span>$180+/hr</span>
                </div>
              </div>

              {/* Automation Depth Preset Selector */}
              <div className="mb-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Target Automation Scope
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Assisted (50%)', val: 50 },
                    { label: 'Standard (75%)', val: 75 },
                    { label: 'Full Agentic (90%)', val: 90 },
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setAutomationRate(preset.val)}
                      className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                        automationRate === preset.val
                          ? 'bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-600/20'
                          : 'bg-purple-50/70 border-purple-200/80 text-slate-700 hover:bg-purple-100'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Micro Benchmark Footer */}
            <div className="pt-4 border-t border-purple-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-violet-600" />
                Conservative 48-week operational calendar
              </span>
              <span className="font-mono font-semibold">v3.4 Model</span>
            </div>
          </div>

          {/* Right Column: High-Impact ROI Display Canvas */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#1E1B4B] via-[#0F172A] to-[#1E1B4B] border border-purple-900/50 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(139,92,246,0.2)] flex flex-col justify-between relative overflow-hidden text-white">
            
            {/* Ambient Corner Reflection */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-purple-800/60">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-200">
                  Annual Realized Value
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
                  <TrendingUp className="w-3 h-3" />
                  Positive ROI in &lt; {calculation.estimatedPaybackWeeks} wks
                </span>
              </div>

              {/* Big Metric Display */}
              <div className="mb-8">
                <div className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-1">
                  Estimated Annual Savings
                </div>
                <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight flex items-baseline gap-1">
                  <span className="text-emerald-400">$</span>
                  <span>{calculation.dollarsSavedYearly.toLocaleString()}</span>
                  <span className="text-xs text-purple-300 font-normal">/ year</span>
                </div>
                <p className="text-xs text-purple-200 mt-2">
                  Replaces manual data handling across {teamSize} team members with zero headcount reduction needed.
                </p>
              </div>

              {/* Key Metric Highlights Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                
                {/* Metric 1: Hours Recovered */}
                <div className="p-4 rounded-2xl bg-purple-950/50 border border-purple-800/40">
                  <div className="flex items-center gap-2 text-violet-300 text-xs font-bold mb-1">
                    <Clock className="w-4 h-4" />
                    <span>Human Hours Reclaimed</span>
                  </div>
                  <div className="text-2xl font-black text-white font-mono">
                    {calculation.hoursSavedYearly.toLocaleString()} <span className="text-xs font-normal text-purple-300">hrs</span>
                  </div>
                  <div className="text-[11px] text-purple-200 mt-0.5">
                    Redirected to high-value strategic growth
                  </div>
                </div>

                {/* Metric 2: Speed Boost */}
                <div className="p-4 rounded-2xl bg-purple-950/50 border border-purple-800/40">
                  <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold mb-1">
                    <Zap className="w-4 h-4" />
                    <span>Cycle Time Velocity</span>
                  </div>
                  <div className="text-2xl font-black text-white font-mono">
                    {calculation.speedBoost}x <span className="text-xs font-normal text-purple-300">faster</span>
                  </div>
                  <div className="text-[11px] text-purple-200 mt-0.5">
                    Sub-second execution vs multi-hour latency
                  </div>
                </div>

              </div>

              {/* Key Deliverable Assurances */}
              <div className="space-y-2 mb-6 text-xs text-purple-100">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Fixed-scope, rapid 2–4 week engineering delivery sprint</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Full intellectual property ownership & zero vendor lock-in</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Enterprise SOC2-compliant data privacy architecture</span>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="pt-4 border-t border-purple-800/60">
              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-400 hover:to-indigo-400 text-white font-bold transition-all shadow-lg active:scale-[0.98]"
              >
                <span>Request a Custom Process Audit →</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
