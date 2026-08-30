import React from 'react';
import { motion } from 'framer-motion';
import { PUBLICATIONS } from '../../data/portfolioData';
import GlassCard from '../common/GlassCard';
import TechBadge from '../common/TechBadge';
import { FileText, Sun } from 'lucide-react';

export default function PublicationsModule() {
  const pub = PUBLICATIONS[0];

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8 xl:px-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-cyber-success animate-pulse" />
            <span>MODULE::06 // ACADEMIC RESEARCH & PUBLICATIONS</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wider">
            PUBLICATIONS & RESEARCH
          </h2>
        </div>
        <TechBadge variant="emerald" size="sm" icon={<FileText className="w-3.5 h-3.5" />}>
          BIOMEDICAL HARDWARE ENGINEERING
        </TechBadge>
      </div>

      {/* Main Research Paper Card */}
      <GlassCard headerTag="PEER-REVIEWED RESEARCH CO-AUTHORSHIP" statusDot className="border-cyber-success/30">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyber-border/40 pb-3">
            <div className="font-mono text-xs text-cyber-success font-bold tracking-widest uppercase">
              {pub.role} • {pub.domain}
            </div>
            <TechBadge variant="emerald" size="xs">
              {pub.status}
            </TechBadge>
          </div>

          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
            {pub.title}
          </h3>

          <div className="p-4 rounded-xl bg-cyber-darker/70 border border-cyber-border/50 font-sans text-sm sm:text-base text-slate-200 leading-relaxed">
            <div className="font-mono text-xs text-cyber-cyan uppercase tracking-wider mb-1.5 font-bold">
              RESEARCH ABSTRACT & CO-AUTHOR CONTRIBUTION:
            </div>
            {pub.abstract}
          </div>
        </div>
      </GlassCard>

      {/* Interactive Biomedical Subdermal Solar Harvester Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8">
        
        {/* Schematic Architecture Panel */}
        <div className="lg:col-span-7 space-y-4">
          <GlassCard headerTag="ENGINEERING MICRO-ARCHITECTURE">
            <div className="space-y-3 font-sans text-xs sm:text-sm text-slate-300">
              {pub.keyContributions.map((contrib, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-lg bg-cyber-darker/60 border border-cyber-border/30">
                  <span className="w-6 h-6 rounded-full bg-cyber-cyan/10 border border-cyber-cyan flex items-center justify-center font-mono text-xs text-cyber-cyan shrink-0 mt-0.5">
                    0{i + 1}
                  </span>
                  <span className="leading-relaxed">{contrib}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Abstract Optical Power Loop HUD Graphic */}
        <div className="lg:col-span-5 space-y-4">
          <GlassCard headerTag="SUBDERMAL OPTICAL LOOP HUD">
            <div className="p-5 rounded-xl bg-cyber-darker/90 border border-cyber-cyan/30 text-center space-y-3.5 font-mono">
              <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                {/* Concentric solar photon collection ring */}
                <div className="absolute inset-0 rounded-full border-2 border-cyber-gold/50 animate-ping opacity-30" />
                <div className="absolute inset-2 rounded-full border border-dashed border-cyber-cyan animate-spin" style={{ animationDuration: '12s' }} />
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyber-cyan/20 to-cyber-gold/20 flex items-center justify-center border border-cyber-cyan">
                  <Sun className="w-8 h-8 text-cyber-gold animate-pulse" />
                </div>
              </div>

              <div className="text-sm text-white font-bold font-display">
                OPTICAL POWER CONVERTER
              </div>
              <div className="text-xs text-cyber-cyan">
                TRANSDERMAL FLUX → DC BIAS
              </div>

              {/* Power Pipeline */}
              <div className="text-[11px] text-slate-400 space-y-1.5 pt-2.5 border-t border-cyber-border/30 text-left">
                <div>1. Subdermal Photovoltaic Array (0.8 - 1.2V)</div>
                <div>2. Ultra-Low Power Boost Regulator</div>
                <div>3. Microcontroller Biosensing Engine</div>
                <div>4. Secure Low-Latency Telemetry</div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 font-mono text-center pt-1">
              {pub.technicalHighlights.map((th, i) => (
                <div key={i} className="p-3 rounded-xl bg-cyber-card/70 border border-cyber-border/40">
                  <div className="text-[10px] text-slate-400 uppercase">{th.label}</div>
                  <div className="text-xs sm:text-sm font-bold text-cyber-cyan mt-1">{th.value}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
