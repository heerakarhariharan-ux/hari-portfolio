import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../../data/portfolioData';
import Project3DViewer from '../three/Project3DViewer';
import GlassCard from '../common/GlassCard';
import TechBadge from '../common/TechBadge';
import { playClickFx, playHoverBeep } from '../../utils/audioFx';
import { Bot, Activity } from 'lucide-react';

export default function ProjectsModule() {
  const [selectedProject, setSelectedProject] = useState(PROJECTS[0]);
  const [pidGains, setPidGains] = useState({ kp: 18.5, ki: 0.8, kd: 2.2 });

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-6 px-4 sm:px-6 lg:px-8 xl:px-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            <span>MODULE::04 // 3D ROBOTICS & R&D LABORATORY</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wider">
            ROBOTICS & R&D PROJECTS
          </h2>
        </div>
        <TechBadge variant="cyan" size="sm" icon={<Bot className="w-3.5 h-3.5" />}>
          6 ACTIVE PROTOTYPES // HARDWARE R&D
        </TechBadge>
      </div>

      {/* Project Selector Horizontal Tabs (Full-width grid) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {PROJECTS.map((proj, idx) => {
          const isSelected = selectedProject.id === proj.id;

          return (
            <button
              key={proj.id}
              onClick={() => {
                playClickFx();
                setSelectedProject(proj);
              }}
              onMouseEnter={playHoverBeep}
              className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-cyber-cyan/15 border-cyber-cyan shadow-[0_0_20px_rgba(0,240,255,0.2)] scale-[1.02]'
                  : 'bg-cyber-card/70 border-cyber-border/50 hover:border-cyber-cyan/40 hover:bg-cyber-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1.5">
                  <span className="font-bold">0{idx + 1}</span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />}
                </div>
                <div className={`font-display font-bold text-sm sm:text-base truncate ${isSelected ? 'text-cyber-cyan' : 'text-white'}`}>
                  {proj.title}
                </div>
              </div>
              <div className="text-[10px] font-mono text-slate-400 mt-2 uppercase truncate">
                {proj.category}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main 3D Project Stage & Inspector Grid (Expanded Full-Screen Width) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
        
        {/* Left Column: Interactive 3D Viewport */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-4">
          <Project3DViewer
            projectId={selectedProject.id}
            title={selectedProject.title}
            category={selectedProject.category}
          />

          {/* Interactive Live Control Simulation for Self Balancing Robot */}
          {selectedProject.id === 'self-balancing-robot' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-cyber-darker/90 border border-cyber-cyan/30 space-y-3 font-mono text-xs cyber-corner-brackets"
            >
              <div className="flex items-center justify-between border-b border-cyber-border/40 pb-2 text-cyber-cyan font-bold">
                <span className="flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span>LIVE PID TUNING CONTROL LOOP</span>
                </span>
                <span className="text-[10px] text-cyber-success">LOOP: 200 Hz STABLE</span>
              </div>

              {/* PID Sliders */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Kp (Proportional)</span>
                    <span className="text-cyber-cyan font-bold">{pidGains.kp}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="35"
                    step="0.5"
                    value={pidGains.kp}
                    onChange={(e) => setPidGains({ ...pidGains, kp: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-slate-800 rounded appearance-none accent-cyber-cyan"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Ki (Integral)</span>
                    <span className="text-cyber-blue font-bold">{pidGains.ki}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="3.0"
                    step="0.1"
                    value={pidGains.ki}
                    onChange={(e) => setPidGains({ ...pidGains, ki: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-slate-800 rounded appearance-none accent-cyber-blue"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                    <span>Kd (Derivative)</span>
                    <span className="text-cyber-gold font-bold">{pidGains.kd}</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5.0"
                    step="0.1"
                    value={pidGains.kd}
                    onChange={(e) => setPidGains({ ...pidGains, kd: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-slate-800 rounded appearance-none accent-cyber-gold"
                  />
                </div>
              </div>

              <div className="text-[10px] text-slate-400 pt-1 flex items-center justify-between">
                <span>IMU SENSOR FUSION → COMPLEMENTARY FILTER → PID MOTOR DRIVE</span>
                <span className="text-cyber-cyan">ERROR: ±0.4°</span>
              </div>
            </motion.div>
          )}

          {/* Project Technical Tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {selectedProject.tags.map((tag, i) => (
              <TechBadge key={i} variant="cyan" size="sm">
                {tag}
              </TechBadge>
            ))}
          </div>
        </div>

        {/* Right Column: Detailed Engineering Inspector Sheet */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              {/* Project Overview Card */}
              <GlassCard headerTag={`PROJECT::${selectedProject.id.toUpperCase()}`} statusDot>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-cyber-cyan font-bold tracking-wider">
                    {selectedProject.category}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded border border-cyber-success/40 bg-cyber-success/10 text-cyber-success font-bold">
                    {selectedProject.status}
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                  {selectedProject.title}
                </h3>
                <div className="font-mono text-xs sm:text-sm text-slate-300 mt-1">
                  {selectedProject.subtitle}
                </div>

                <p className="font-sans text-sm text-slate-200 mt-4 leading-relaxed bg-cyber-darker/70 p-4 rounded-lg border border-cyber-border/50">
                  {selectedProject.description}
                </p>

                <div className="mt-4 pt-3 border-t border-cyber-border/40 font-mono text-xs flex flex-wrap justify-between items-center gap-2">
                  <span className="text-slate-400">ENGINEERING ROLE:</span>
                  <span className="text-white font-bold">{selectedProject.role}</span>
                </div>
              </GlassCard>

              {/* Engineering Architecture Breakdown */}
              <GlassCard headerTag="ENGINEERING ARCHITECTURE">
                <div className="space-y-3">
                  {selectedProject.engineeringBreakdown.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shrink-0 mt-2" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Hardware Specifications */}
              <GlassCard headerTag="HARDWARE SPECIFICATIONS">
                <div className="space-y-2.5 font-mono text-xs sm:text-sm">
                  {Object.entries(selectedProject.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-1.5 border-b border-cyber-border/30 last:border-0">
                      <span className="text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                      <span className="text-white font-bold text-right ml-3">{val}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
