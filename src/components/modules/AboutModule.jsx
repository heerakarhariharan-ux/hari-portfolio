import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';
import GlassCard from '../common/GlassCard';
import TechBadge from '../common/TechBadge';
import CoreDomainsOrbital from '../three/CoreDomainsOrbital';
import { User, Cpu, Shield, Zap, Crosshair } from 'lucide-react';

export default function AboutModule() {
  const [selectedDomain, setSelectedDomain] = useState(null);

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8 xl:px-12">
      {/* Module Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            <span>MODULE::01 // IDENTITY MATRIX</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wider">
            ABOUT ME
          </h2>
        </div>
        <TechBadge variant="cyan" size="sm" icon={<Crosshair className="w-3.5 h-3.5" />}>
          TARGET: ECE / ROBOTICS / R&D
        </TechBadge>
      </div>

      {/* Main Grid: Portrait (Left) + Bio & Profile (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
        
        {/* Left: Holographic Circular Scanning Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 xl:col-span-4 flex flex-col items-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Outer Animated Radar Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyber-cyan/40 animate-spin" style={{ animationDuration: '20s' }} />
            
            {/* Inner Concentric Glowing Ring */}
            <div className="absolute inset-3 rounded-full border border-cyber-blue/50 shadow-[0_0_20px_rgba(0,240,255,0.2)]" />
            
            {/* Holographic Radar Sweep Line */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none z-20">
              <div className="w-full h-full bg-gradient-to-t from-cyber-cyan/20 to-transparent transform origin-center animate-radar-sweep opacity-75" />
            </div>

            {/* Circular Portrait */}
            <div className="relative w-52 h-52 sm:w-68 sm:h-68 rounded-full overflow-hidden border-2 border-cyber-cyan/80 z-10 shadow-[0_0_35px_rgba(0,240,255,0.3)] bg-slate-950">
              <img
                src="/assets/images/hariharan_avatar.png"
                onError={(e) => {
                  e.currentTarget.src = "/assets/images/hariharan_raw.jpg";
                }}
                alt="Hariharan Heerakar Portrait"
                className="w-full h-full object-cover object-top filter brightness-105 contrast-105 hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 cyber-scanlines opacity-40 pointer-events-none" />
            </div>

            {/* Orbiting Coordinate Badges */}
            <div className="absolute -bottom-2 font-mono text-[10px] text-cyber-cyan bg-cyber-darker px-3 py-1 rounded-full border border-cyber-cyan/40 z-30 shadow-lg">
              LAT: 17.3850° N
            </div>
          </div>

          <div className="mt-4 text-center font-mono text-xs text-slate-400">
            <div className="font-bold text-white font-display text-base tracking-wide">HARIHARAN HEERAKAR</div>
            <div className="text-cyber-cyan text-xs mt-0.5">{PERSONAL_INFO.college}</div>
            <div className="text-[10px] text-slate-500 mt-1">CLASS OF 2027 // ECE</div>
          </div>
        </motion.div>

        {/* Right: Technical Biography & Profile Cards */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-8 xl:col-span-8 space-y-6"
        >
          {/* Bio Glass Card */}
          <GlassCard headerTag="ENGINEERING PHILOSOPHY" statusDot>
            <div className="space-y-4 text-slate-200 font-sans leading-relaxed text-sm sm:text-base">
              <p>
                I am an <strong className="text-cyber-cyan font-semibold">Electronics & Communication Engineering</strong> student focused on robotics, embedded systems, autonomous machines, electronics, human-machine interaction and research-oriented engineering.
              </p>
              <p>
                My work revolves around <strong className="text-white font-semibold">turning ideas into functional systems</strong> — from mechanical design and embedded control to sensing, automation and intelligent interaction.
              </p>
              <p className="text-slate-300">
                I am particularly interested in technologies that sit at the intersection of <span className="text-cyber-cyan font-semibold">robotics, defence applications, electronics, autonomous systems</span> and <span className="text-cyber-gold font-semibold">cybersecurity</span>.
              </p>
            </div>
          </GlassCard>

          {/* Technical Profile Breakdown Panel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <GlassCard headerTag="FIELD">
              <div className="font-display font-bold text-white text-base">
                Electronics & Communication Engineering
              </div>
              <div className="text-xs font-mono text-cyber-cyan mt-1">
                Matrusri Eng College (2023–27)
              </div>
            </GlassCard>

            <GlassCard headerTag="FOCUS">
              <div className="font-display font-bold text-white text-base">
                Robotics / Embedded Systems / R&D
              </div>
              <div className="text-xs font-mono text-cyber-blue mt-1">
                Hardware-Software Co-Design
              </div>
            </GlassCard>

            <GlassCard headerTag="CORE MOTTO">
              <div className="font-display font-bold text-cyber-gold text-base italic">
                &ldquo;I engineer systems.&rdquo;
              </div>
              <div className="text-xs font-mono text-slate-400 mt-1">
                Real-World R&D Implementation
              </div>
            </GlassCard>
          </div>

          {/* Interests Cloud */}
          <GlassCard headerTag="PRIMARY TECHNICAL DOMAINS">
            <div className="flex flex-wrap gap-2 pt-1">
              {PERSONAL_INFO.technicalProfile.interests.map((interest, idx) => (
                <TechBadge key={idx} variant={idx === 2 ? 'amber' : idx === 3 ? 'alert' : 'cyan'} size="sm">
                  {interest}
                </TechBadge>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Interactive 3D Core Domains Orbital Sphere */}
      <div className="pt-4">
        <div className="flex items-center justify-between mb-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-cyber-cyan">
            <Cpu className="w-4 h-4" />
            <span className="font-bold tracking-wider uppercase">CORE DOMAINS 3D ORBITAL TOPOLOGY</span>
          </div>
          <span className="text-slate-500 text-[10px]">CLICK DOMAIN TO INSPECT</span>
        </div>

        <CoreDomainsOrbital
          activeDomain={selectedDomain?.id}
          onSelectDomain={(domain) => setSelectedDomain(domain)}
        />

        {selectedDomain && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-4 rounded-lg bg-cyber-darker border border-cyber-cyan/40 font-mono text-xs flex items-center justify-between"
          >
            <div>
              <span className="text-slate-400">INSPECTING DOMAIN: </span>
              <span className="text-cyber-cyan font-bold text-sm ml-1">{selectedDomain.label}</span>
              <span className="text-slate-500 ml-2">({selectedDomain.category})</span>
            </div>
            <button
              onClick={() => setSelectedDomain(null)}
              className="text-xs text-slate-400 hover:text-white underline"
            >
              CLOSE
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
