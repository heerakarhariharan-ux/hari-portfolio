import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { playClickFx, playHoverBeep } from '../../utils/audioFx';
import HeroCoreScene from '../three/HeroCoreScene';
import TechBadge from '../common/TechBadge';
import { ArrowRight, Terminal, Shield, Cpu, Bot, Sparkles } from 'lucide-react';

export default function HeroModule({ onEnterSystem }) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: x * 15, y: y * 15 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 xl:p-12 overflow-hidden w-full"
    >
      {/* 3D Background Robotics Core Scene */}
      <HeroCoreScene />

      {/* Floating Coordinate HUD Annotations */}
      <div className="hidden 2xl:block absolute top-12 left-10 z-10 font-mono text-[11px] text-cyber-cyan/70 space-y-1.5 pointer-events-none bg-cyber-darker/60 p-3.5 rounded-lg border border-cyber-border/40 backdrop-blur-sm">
        <div>SYSTEM: <span className="text-white font-bold">HARI.OS</span></div>
        <div>FIELD: <span className="text-cyber-cyan">ROBOTICS & ECE</span></div>
        <div>CORE: <span className="text-white">EMBEDDED R&D</span></div>
        <div>MODE: <span className="text-cyber-success font-bold">AUTONOMOUS</span></div>
        <div>STATUS: <span className="text-cyber-success animate-pulse">● ONLINE</span></div>
      </div>

      <div className="hidden 2xl:block absolute bottom-12 right-10 z-10 font-mono text-[11px] text-slate-400 space-y-1.5 pointer-events-none bg-cyber-darker/60 p-3.5 rounded-lg border border-cyber-border/40 backdrop-blur-sm text-right">
        <div>LAT: 17.3850° N | LON: 78.4867° E</div>
        <div>INSTITUTION: MECS HYDERABAD</div>
        <div>DEFENCE R&D: DRDO RCI ALUM</div>
        <div className="text-cyber-cyan font-semibold">SYS_FREQ: 200 Hz DETERMINISTIC</div>
      </div>

      {/* Main Content Grid (Expanded to max-w-[1720px]) */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
        
        {/* Left Column: Bold Glowing Typography & System Entry */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 xl:col-span-7 space-y-6 text-left"
        >
          {/* Top Status Pill */}
          <div className="flex flex-wrap items-center gap-2">
            <TechBadge variant="cyan" size="sm" icon={<Terminal className="w-3 h-3" />}>
              HARI.OS v2.6
            </TechBadge>
            <TechBadge variant="blue" size="sm" icon={<Cpu className="w-3 h-3" />}>
              ECE & ROBOTICS R&D
            </TechBadge>
            <TechBadge variant="amber" size="sm" icon={<Shield className="w-3 h-3" />}>
              DRDO RCI RESEARCH
            </TechBadge>
          </div>

          {/* Bold Name Header */}
          <div className="space-y-1">
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-white leading-none">
              <span className="block">HARIHARAN</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-accent to-cyber-blue text-glow-cyan">
                HEERAKAR
              </span>
            </h1>
            <div className="font-mono text-xs sm:text-base font-semibold tracking-widest text-cyber-cyan/90 uppercase pt-2">
              ROBOTICS • ECE • R&D • AUTONOMOUS SYSTEMS
            </div>
          </div>

          {/* Philosophy Statement */}
          <div className="relative p-5 rounded-xl bg-cyber-card/75 border border-cyber-border backdrop-blur-md max-w-2xl xl:max-w-3xl cyber-corner-brackets">
            <div className="font-display text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
              &ldquo;I don&apos;t just build projects. I engineer systems.&rdquo;
            </div>
            <p className="text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
              {PERSONAL_INFO.heroSubtext}
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-3 gap-3.5 max-w-lg xl:max-w-xl font-mono">
            <div className="p-3 rounded-xl bg-cyber-darker/80 border border-cyber-border/60 text-center">
              <div className="text-xs text-slate-400">PROJECTS</div>
              <div className="text-lg sm:text-2xl font-bold text-cyber-cyan font-display">06</div>
              <div className="text-[10px] text-slate-500">R&D BUILDS</div>
            </div>
            <div className="p-3 rounded-xl bg-cyber-darker/80 border border-cyber-border/60 text-center">
              <div className="text-xs text-slate-400">DEFENCE R&D</div>
              <div className="text-lg sm:text-2xl font-bold text-cyber-gold font-display">DRDO</div>
              <div className="text-[10px] text-slate-500">RCI HYD</div>
            </div>
            <div className="p-3 rounded-xl bg-cyber-darker/80 border border-cyber-border/60 text-center">
              <div className="text-xs text-slate-400">RESEARCH</div>
              <div className="text-lg sm:text-2xl font-bold text-cyber-success font-display">CO-AUTH</div>
              <div className="text-[10px] text-slate-500">SOLAR IMPLANT</div>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                playClickFx();
                onEnterSystem('about');
              }}
              onMouseEnter={playHoverBeep}
              className="cyber-button px-8 py-4 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-display font-bold text-sm sm:text-base tracking-wider uppercase flex items-center gap-3 shadow-[0_0_30px_rgba(0,240,255,0.45)] hover:shadow-[0_0_40px_rgba(0,240,255,0.75)] hover:scale-[1.02] transition-transform"
            >
              <span>ENTER SYSTEM</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                playClickFx();
                onEnterSystem('work');
              }}
              onMouseEnter={playHoverBeep}
              className="px-7 py-4 rounded-xl bg-cyber-card/80 border border-cyber-cyan/30 hover:border-cyber-cyan text-cyber-cyan font-mono text-xs sm:text-sm tracking-wider uppercase flex items-center gap-2 hover:bg-cyber-cyan/10 transition-colors"
            >
              <Bot className="w-4 h-4" />
              <span>EXPLORE 3D ROBOTICS LAB</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Hero Portrait with Straightened Posture, Glowing Aura & HUD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="lg:col-span-5 xl:col-span-5 flex justify-center items-center relative"
        >
          {/* Spotlight & Aura behind portrait */}
          <div className="absolute w-80 sm:w-[480px] h-80 sm:h-[480px] rounded-full bg-gradient-to-tr from-cyber-blue/30 via-cyber-cyan/25 to-transparent blur-3xl pointer-events-none" />

          {/* Portrait Container with Parallax Tilt */}
          <div
            style={{
              transform: `perspective(1000px) rotateY(${mouseOffset.x}deg) rotateX(${-mouseOffset.y}deg)`,
              transition: 'transform 0.15s ease-out'
            }}
            className="relative w-full max-w-sm sm:max-w-md xl:max-w-lg rounded-2xl p-3.5 bg-gradient-to-b from-cyber-cyan/25 via-cyber-border/30 to-black/85 border border-cyber-cyan/40 backdrop-blur-xl cyber-corner-brackets shadow-[0_0_50px_rgba(0,240,255,0.2)]"
          >
            {/* Top HUD Frame Coordinates */}
            <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs text-cyber-cyan/80 pb-2.5 mb-2.5 border-b border-cyber-border/40">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
                <span>ID: HARIHARAN // ECE</span>
              </span>
              <span>BIO-METRIC: AUTHENTICATED</span>
            </div>

            {/* Portrait Image Frame */}
            <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-slate-900 via-cyber-darker to-black border border-cyber-border/60 group aspect-[3/4]">
              {/* Scanline overlay */}
              <div className="absolute inset-0 cyber-scanlines z-10 opacity-50 pointer-events-none" />

              {/* Glowing Rim Light Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-darker via-transparent to-transparent z-10 pointer-events-none" />

              {/* Straightened Hero Portrait */}
              <img
                src="/assets/images/hariharan_hero.png"
                onError={(e) => {
                  e.currentTarget.src = "/assets/images/hariharan_raw.jpg";
                }}
                alt="Hariharan Heerakar"
                className="w-full h-full object-cover object-top filter brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-500"
              />

              {/* Corner HUD Reticle Graphics */}
              <div className="absolute top-3 left-3 z-20 font-mono text-[10px] text-cyber-cyan bg-black/75 px-2.5 py-1 rounded border border-cyber-cyan/40">
                [17.3850° N, 78.4867° E]
              </div>
              <div className="absolute bottom-3 right-3 z-20 font-mono text-[10px] text-cyber-cyan bg-black/85 px-3 py-1 rounded border border-cyber-cyan/40 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyber-gold animate-spin" />
                <span>R&D ROBOTICS CORE</span>
              </div>
            </div>

            {/* Bottom Status Card */}
            <div className="mt-3 pt-2.5 border-t border-cyber-border/40 flex items-center justify-between font-mono text-xs sm:text-sm">
              <div>
                <div className="text-white font-bold font-display">HARIHARAN HEERAKAR</div>
                <div className="text-[11px] text-cyber-cyan">MATRUSRI ENG COLLEGE</div>
              </div>
              <div className="text-right">
                <div className="text-cyber-success font-bold">ACTIVE</div>
                <div className="text-[11px] text-slate-400">2023 — 2027</div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
