import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { INTERNSHIPS } from '../../data/portfolioData';
import GlassCard from '../common/GlassCard';
import TechBadge from '../common/TechBadge';
import SignalGraph3D from '../three/SignalGraph3D';
import { playClickFx, playHoverBeep } from '../../utils/audioFx';
import { Shield, Activity, Sliders, Cpu, CheckCircle } from 'lucide-react';

export default function InternshipsModule() {
  const [filterEnabled, setFilterEnabled] = useState(true);
  const [filterTaps, setFilterTaps] = useState(32);
  const [cutoffFreq, setCutoffFreq] = useState(0.85);

  const internship = INTERNSHIPS[0];

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8 xl:px-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-cyber-gold animate-pulse" />
            <span>MODULE::03 // DEFENCE R&D & INDUSTRIAL EXPERIENCE</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wider">
            RESEARCH & INDUSTRIAL EXPERIENCE
          </h2>
        </div>
        <TechBadge variant="amber" size="sm" icon={<Shield className="w-3.5 h-3.5" />}>
          DRDO // RESEARCH CENTRE IMARAT
        </TechBadge>
      </div>

      {/* Main Internship Profile Card */}
      <GlassCard headerTag="DEFENCE R&D APPOINTMENT" statusDot className="border-cyber-gold/40">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-cyber-border/40 pb-5 mb-5">
          <div>
            <div className="font-mono text-xs text-cyber-gold font-bold tracking-widest uppercase">
              {internship.title}
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white mt-1">
              {internship.organization}
            </h3>
            <div className="font-sans text-sm sm:text-base text-slate-300 mt-1">
              {internship.fullOrg} • {internship.location}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <TechBadge variant="amber" size="sm">
              DURATION: {internship.duration}
            </TechBadge>
            <TechBadge variant="emerald" size="sm">
              STATUS: {internship.status}
            </TechBadge>
          </div>
        </div>

        {/* Project Title & Summary */}
        <div className="space-y-4">
          <div>
            <div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-1">
              ASSIGNED R&D PROJECT:
            </div>
            <h4 className="font-display font-bold text-lg sm:text-xl text-cyber-cyan">
              {internship.projectTitle}
            </h4>
          </div>

          <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed bg-cyber-darker/70 p-4 rounded-xl border border-cyber-border/50">
            {internship.summary}
          </p>
        </div>
      </GlassCard>

      {/* Interactive DSP & Signal Processing Laboratory */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan">
            <Activity className="w-4 h-4" />
            <span className="font-bold tracking-wider uppercase">
              INTERACTIVE DSP LABORATORY // OPTICAL GYRO DITHER FILTER
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-400 flex items-center gap-2">
            <span>REAL-TIME FIR CONVOLUTION SIMULATION</span>
          </div>
        </div>

        {/* 3D Waveform & FIR Tap Visualizer Canvas */}
        <SignalGraph3D filterCutoff={cutoffFreq} isFiltered={filterEnabled} />

        {/* Live Filter Controls & Metrics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8">
          
          {/* Controls Panel */}
          <div className="lg:col-span-6 p-5 rounded-xl bg-cyber-card/85 border border-cyber-border backdrop-blur-md space-y-5 cyber-corner-brackets">
            <div className="flex items-center justify-between border-b border-cyber-border/40 pb-3 font-mono text-xs">
              <span className="text-white font-bold flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyber-cyan" />
                <span>FILTER CONTROLS</span>
              </span>
              <button
                onClick={() => {
                  playClickFx();
                  setFilterEnabled(!filterEnabled);
                }}
                onMouseEnter={playHoverBeep}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                  filterEnabled
                    ? 'bg-cyber-cyan text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'bg-cyber-alert text-white'
                }`}
              >
                {filterEnabled ? 'FILTER: ACTIVE' : 'FILTER: BYPASS'}
              </button>
            </div>

            {/* Filter Cutoff Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-slate-300">Dither Attenuation Strength</span>
                <span className="text-cyber-cyan font-bold text-sm">{Math.round(cutoffFreq * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.0"
                step="0.05"
                value={cutoffFreq}
                onChange={(e) => setCutoffFreq(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyber-cyan"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-500">
                <span>Low Attenuation (0.2)</span>
                <span>Max Attenuation (1.0)</span>
              </div>
            </div>

            {/* FIR Filter Taps Selector */}
            <div className="space-y-2">
              <div className="font-mono text-xs text-slate-300">FIR Filter Order / Taps (N):</div>
              <div className="grid grid-cols-4 gap-2 font-mono text-xs">
                {[16, 32, 64, 128].map((taps) => (
                  <button
                    key={taps}
                    onClick={() => {
                      playClickFx();
                      setFilterTaps(taps);
                    }}
                    onMouseEnter={playHoverBeep}
                    className={`py-2 rounded-lg border transition-colors ${
                      filterTaps === taps
                        ? 'bg-cyber-blue text-white border-cyber-cyan font-bold shadow-[0_0_12px_#0072FF]'
                        : 'bg-cyber-darker text-slate-400 border-cyber-border hover:border-cyber-cyan/50 hover:text-white'
                    }`}
                  >
                    N = {taps}
                  </button>
                ))}
              </div>
            </div>

            {/* Status note */}
            <div className="p-3.5 rounded-lg bg-cyber-darker/70 border border-cyber-border/40 font-mono text-xs text-slate-300 space-y-1">
              <div className="text-cyber-cyan font-bold">SIGNAL TELEMETRY:</div>
              <div>• Input: Optical Gyro Sensor + Mechanical Dither (30 Hz)</div>
              <div>• Output: Dither Harmonics Attenuated &gt; 45 dB</div>
              <div>• Phase Response: Strictly Linear FIR Characteristic</div>
            </div>
          </div>

          {/* Technical Specs & Impact */}
          <div className="lg:col-span-6 space-y-4">
            <GlassCard headerTag="ENGINEERING BREAKDOWN">
              <div className="space-y-3 font-sans text-xs sm:text-sm text-slate-300">
                <div>
                  <span className="font-mono text-cyber-cyan font-semibold block mb-0.5">PROBLEM FORMULATION:</span>
                  {internship.technicalDetails.problemStatement}
                </div>
                <div>
                  <span className="font-mono text-cyber-blue font-semibold block mb-0.5">DSP IMPLEMENTATION:</span>
                  {internship.technicalDetails.solutionMethod}
                </div>
                <div className="p-3 rounded-lg bg-cyber-darker border border-cyber-border/60 font-mono text-xs sm:text-sm text-cyber-gold">
                  {internship.technicalDetails.algorithm}
                </div>
              </div>
            </GlassCard>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 font-mono">
              {internship.metrics.map((m, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-cyber-card/70 border border-cyber-border/40 text-center">
                  <div className="text-[10px] text-slate-400">{m.label}</div>
                  <div className="text-sm sm:text-base font-bold text-cyber-cyan mt-1">{m.value}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
