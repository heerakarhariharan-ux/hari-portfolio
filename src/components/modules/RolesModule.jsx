import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ROLES } from '../../data/portfolioData';
import GlassCard from '../common/GlassCard';
import TechBadge from '../common/TechBadge';
import { playClickFx, playHoverBeep } from '../../utils/audioFx';
import { Network, Users, ShieldCheck, ChevronRight } from 'lucide-react';

export default function RolesModule() {
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8 xl:px-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            <span>MODULE::05 // LEADERSHIP & ORGANIZATIONAL TOPOLOGY</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wider">
            ROLES & RESPONSIBILITIES
          </h2>
        </div>
        <TechBadge variant="blue" size="sm" icon={<Network className="w-3.5 h-3.5" />}>
          TECHNICAL LEADERSHIP & OUTREACH
        </TechBadge>
      </div>

      {/* Interactive Network Topology Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
        
        {/* Left Column: Interactive Connected Node Tree */}
        <div className="lg:col-span-6 xl:col-span-6 space-y-4">
          <div className="font-mono text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>ORGANIZATIONAL NODES:</span>
          </div>

          <div className="space-y-3.5">
            {ROLES.map((role, idx) => {
              const isSelected = selectedRole.id === role.id;

              return (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <button
                    onClick={() => {
                      playClickFx();
                      setSelectedRole(role);
                    }}
                    onMouseEnter={playHoverBeep}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                      isSelected
                        ? 'bg-cyber-cyan/15 border-cyber-cyan shadow-[0_0_20px_rgba(0,240,255,0.15)]'
                        : 'bg-cyber-card/70 border-cyber-border/50 hover:border-cyber-cyan/40 hover:bg-cyber-card'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-cyber-darker border border-cyber-border text-cyber-cyan font-semibold">
                          {role.badge}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">{role.period}</span>
                      </div>

                      <div className="font-display font-bold text-base sm:text-lg text-white group-hover:text-cyber-cyan transition-colors">
                        {role.organization}
                      </div>

                      <div className="font-sans text-xs sm:text-sm text-slate-300">
                        {role.title}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse shadow-[0_0_8px_#00F0FF]" />
                      )}
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyber-cyan group-hover:translate-x-1 transition-all" />
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Node Details & Impact Panel */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div
            key={selectedRole.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard headerTag={`ROLE_TELEMETRY::${selectedRole.id.toUpperCase()}`} statusDot>
              {/* Role Title & Org */}
              <div className="border-b border-cyber-border/40 pb-4 mb-5 space-y-1.5">
                <div className="font-mono text-xs text-cyber-cyan font-bold uppercase tracking-wider">
                  {selectedRole.category}
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                  {selectedRole.organization}
                </h3>
                <div className="font-mono text-sm sm:text-base text-cyber-blue font-semibold">
                  {selectedRole.title}
                </div>
              </div>

              {/* Responsibility Description */}
              <div className="space-y-3 mb-6">
                <div className="font-mono text-xs text-slate-400 tracking-wider">MANDATE & CONTRIBUTIONS:</div>
                <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed bg-cyber-darker/70 p-4 rounded-xl border border-cyber-border/50">
                  {selectedRole.description}
                </p>
              </div>

              {/* Metrics if available */}
              {selectedRole.metrics && (
                <div className="grid grid-cols-2 gap-3 mb-6 font-mono">
                  {selectedRole.metrics.map((m, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-cyber-darker/80 border border-cyber-border/50 text-center">
                      <div className="text-[10px] text-slate-400 uppercase">{m.label}</div>
                      <div className="text-sm sm:text-base font-bold text-cyber-cyan mt-1">{m.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Verified Badge */}
              <div className="pt-3.5 border-t border-cyber-border/30 flex items-center justify-between font-mono text-[10px] sm:text-xs text-slate-500">
                <span className="flex items-center gap-1.5 text-cyber-success">
                  <ShieldCheck className="w-4 h-4" />
                  <span>LEADERSHIP RECORD CONFIRMED</span>
                </span>
                <span>MECS CHAPTER</span>
              </div>
            </GlassCard>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
