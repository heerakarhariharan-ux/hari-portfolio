import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EDUCATION } from '../../data/portfolioData';
import GlassCard from '../common/GlassCard';
import TechBadge from '../common/TechBadge';
import { playClickFx, playHoverBeep } from '../../utils/audioFx';
import { GraduationCap, BookOpen, Award, CheckCircle2, ChevronRight, Calendar } from 'lucide-react';

export default function EducationModule() {
  const [selectedNode, setSelectedNode] = useState(EDUCATION[0]);

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8 xl:px-12">
      {/* Module Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            <span>MODULE::02 // ACADEMIC TIMELINE</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wider">
            EDUCATION
          </h2>
        </div>
        <TechBadge variant="blue" size="sm" icon={<GraduationCap className="w-3.5 h-3.5" />}>
          MATRUSRI ENG COLLEGE // ECE
        </TechBadge>
      </div>

      {/* Interactive 3D Node Timeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
        
        {/* Left Column: Glowing Interactive Timeline Nodes */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-6">
          <div className="font-mono text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-cyber-cyan" />
            <span>SELECT ACADEMIC NODE:</span>
          </div>

          <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-cyber-cyan via-cyber-blue to-slate-800">
            {EDUCATION.map((item, idx) => {
              const isSelected = selectedNode.id === item.id;

              return (
                <div key={item.id} className="relative group">
                  {/* Glowing Node Dot */}
                  <div
                    className={`absolute -left-[27px] top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? 'bg-cyber-cyan border-white shadow-[0_0_18px_#00F0FF] scale-125'
                        : item.isPrimary
                        ? 'bg-cyber-darker border-cyber-cyan shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                        : 'bg-cyber-darker border-slate-600'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? 'bg-black' : item.isPrimary ? 'bg-cyber-cyan' : 'bg-slate-400'
                      }`}
                    />
                  </div>

                  {/* Interactive Node Card */}
                  <button
                    onClick={() => {
                      playClickFx();
                      setSelectedNode(item);
                    }}
                    onMouseEnter={playHoverBeep}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? 'bg-cyber-cyan/15 border-cyber-cyan shadow-[0_0_25px_rgba(0,240,255,0.15)]'
                        : 'bg-cyber-card/70 border-cyber-border/50 hover:border-cyber-cyan/50 hover:bg-cyber-card'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs mb-1.5">
                      <span className={isSelected ? 'text-cyber-cyan font-bold' : 'text-slate-400'}>
                        {item.period}
                      </span>
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded border ${
                          item.status === 'CURRENT'
                            ? 'border-cyber-success/50 text-cyber-success bg-cyber-success/10 font-bold'
                            : 'border-slate-700 text-slate-400'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div className="font-display font-bold text-white text-base sm:text-lg group-hover:text-cyber-cyan transition-colors">
                      {item.institution}
                    </div>

                    <div className="font-sans text-xs sm:text-sm text-slate-300 mt-1">
                      {item.degree}
                    </div>

                    <div className="mt-3 flex items-center gap-1 font-mono text-[11px] text-cyber-cyan">
                      <span>INSPECT DETAILS</span>
                      <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Expanded 3D Glass Node Telemetry Card */}
        <div className="lg:col-span-7 xl:col-span-7">
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <GlassCard headerTag={`NODE::${selectedNode.id.toUpperCase()}`} statusDot>
              {/* Institution Header */}
              <div className="space-y-2 border-b border-cyber-border/40 pb-4 mb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-cyber-cyan tracking-wider">
                    {selectedNode.level.toUpperCase()} LEVEL
                  </span>
                  <TechBadge variant={selectedNode.isPrimary ? 'cyan' : 'slate'} size="xs">
                    {selectedNode.period}
                  </TechBadge>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  {selectedNode.institution}
                </h3>
                <div className="font-mono text-sm sm:text-base text-cyber-blue font-semibold">
                  {selectedNode.degree}
                </div>
              </div>

              {/* Core Engineering Coursework / Focus Areas */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <BookOpen className="w-4 h-4 text-cyber-cyan" />
                  <span className="font-bold tracking-wider">CORE FOCUS & CURRICULUM:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedNode.focusAreas.map((area, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-3 rounded-lg bg-cyber-darker/70 border border-cyber-border/40 font-mono text-xs sm:text-sm text-slate-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights & Leadership Nodes */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Award className="w-4 h-4 text-cyber-gold" />
                  <span className="font-bold tracking-wider">KEY HIGHLIGHTS & ACTIVITIES:</span>
                </div>

                <div className="space-y-2.5">
                  {selectedNode.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-cyber-darker/50 border border-cyber-border/40 font-sans text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyber-success shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Note */}
              <div className="mt-6 pt-3.5 border-t border-cyber-border/30 font-mono text-[10px] text-slate-500 flex justify-between">
                <span>MATRUSRI ENGINEERING COLLEGE</span>
                <span>STATUS: VERIFIED ACADEMIC RECORD</span>
              </div>
            </GlassCard>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
