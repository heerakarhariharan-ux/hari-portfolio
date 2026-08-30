import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playTerminalKey } from '../../utils/audioFx';

export default function ModuleTransition({ targetModule, onComplete }) {
  const [progress, setProgress] = useState(15);
  const [logs, setLogs] = useState([
    '> Establishing secure connection...',
    '> Synchronizing ECE & Robotics telemetry...'
  ]);

  useEffect(() => {
    const totalDuration = 850; // ms
    const intervalTime = 45;
    let currentP = 15;

    const timer = setInterval(() => {
      currentP += Math.floor(Math.random() * 12) + 5;
      if (currentP >= 100) {
        currentP = 100;
        clearInterval(timer);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 120);
      }
      setProgress(currentP);

      if (currentP > 40 && logs.length === 2) {
        playTerminalKey();
        setLogs(prev => [...prev, '> Initializing 3D kinematics engine...']);
      } else if (currentP > 70 && logs.length === 3) {
        playTerminalKey();
        setLogs(prev => [...prev, '> Rendering environment...']);
      } else if (currentP >= 100 && logs.length === 4) {
        playTerminalKey();
        setLogs(prev => [...prev, `> Module ready: [${targetModule.toUpperCase()}]`]);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [targetModule, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-cyber-dark/95 backdrop-blur-xl"
      >
        {/* Background scanline & radar grid */}
        <div className="absolute inset-0 cyber-grid-bg opacity-30" />
        <div className="absolute inset-0 cyber-scanlines" />

        {/* Central HUD Loading Card */}
        <div className="relative w-full max-w-md mx-4 p-6 bg-cyber-darker/90 border border-cyber-cyan/40 rounded-lg cyber-corner-brackets shadow-[0_0_50px_rgba(0,240,255,0.2)]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cyber-cyan/20 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping" />
              <span className="font-mono text-xs text-cyber-cyan tracking-widest uppercase font-bold">
                INITIALIZING MODULE
              </span>
            </div>
            <span className="font-mono text-xs text-slate-400">
              SYS::HARI.OS
            </span>
          </div>

          {/* Module Name Target */}
          <div className="mb-4">
            <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">TARGET SYSTEM:</div>
            <div className="text-2xl font-bold font-display text-white tracking-wider text-glow-cyan">
              {targetModule.toUpperCase()}
            </div>
          </div>

          {/* Progress bar */}
          <div className="space-y-1.5 mb-5">
            <div className="flex justify-between font-mono text-xs text-cyber-cyan">
              <span>INITIALIZATION SEQUENCE</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 w-full bg-slate-900 border border-cyber-cyan/30 rounded-sm overflow-hidden p-0.5">
              <div
                className="h-full bg-gradient-to-r from-cyber-blue via-cyber-cyan to-white transition-all duration-75 shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Live Terminal Logs */}
          <div className="bg-black/60 border border-slate-800 rounded p-3 font-mono text-[11px] text-cyber-cyan/90 space-y-1 h-28 overflow-hidden flex flex-col justify-end">
            {logs.map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className={idx === logs.length - 1 ? 'text-white font-semibold' : 'text-slate-400'}
              >
                {log}
              </motion.div>
            ))}
          </div>

          {/* Bottom telemetry line */}
          <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-slate-500">
            <span>MEM: 512MB ALLOCATED</span>
            <span>STATUS: SYNCHRONIZING</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
