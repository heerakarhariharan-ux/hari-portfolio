import React, { useState, useEffect } from 'react';
import AudioToggle from '../common/AudioToggle';
import ThemeSwitcher from '../common/ThemeSwitcher';
import { PERSONAL_INFO } from '../../data/portfolioData';

export default function SystemStatus() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden sm:flex items-center gap-3.5 fixed top-4 right-6 z-30 font-mono text-xs select-none">
      {/* Telemetry pill */}
      <div className="flex items-center gap-3 px-3.5 py-1.5 rounded-lg bg-cyber-darker/85 border border-cyber-border/60 backdrop-blur-md text-slate-300">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
          <span className="text-cyber-cyan font-bold">{PERSONAL_INFO.status}</span>
        </div>
        <span className="text-slate-600">|</span>
        <span className="text-slate-300">{timeStr} UTC+5:30</span>
        <span className="text-slate-600">|</span>
        <span className="text-slate-400">{PERSONAL_INFO.coordinates}</span>
      </div>

      {/* Theme Switcher */}
      <ThemeSwitcher />

      {/* Audio Controller */}
      <AudioToggle />
    </div>
  );
}
