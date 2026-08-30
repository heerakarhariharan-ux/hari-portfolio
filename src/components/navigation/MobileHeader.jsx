import React, { useState } from 'react';
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolioData';
import { playHoverBeep, playClickFx } from '../../utils/audioFx';
import AudioToggle from '../common/AudioToggle';
import ThemeSwitcher from '../common/ThemeSwitcher';
import { Menu, X, Terminal, User, GraduationCap, Cpu, Bot, Network, FileText, Radio } from 'lucide-react';

const iconMap = {
  Terminal,
  User,
  GraduationCap,
  Cpu,
  Bot,
  Network,
  FileText,
  Radio
};

export default function MobileHeader({ activeModule, onSelectModule }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-cyber-darker/95 backdrop-blur-xl border-b border-cyber-border px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyber-card border border-cyber-cyan/40 flex items-center justify-center">
            <span className="font-display font-black text-xs text-cyber-cyan">H</span>
          </div>
          <div>
            <div className="font-display font-bold text-xs text-white tracking-wider">
              HARI.OS
            </div>
            <div className="font-mono text-[9px] text-cyber-cyan tracking-widest uppercase">
              R&D LAB
            </div>
          </div>
        </div>

        {/* Theme + Audio + Menu Trigger */}
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <AudioToggle />
          <button
            onClick={() => {
              playClickFx();
              setOpen(!open);
            }}
            className="p-2 rounded-lg bg-cyber-card border border-cyber-border hover:border-cyber-cyan text-slate-300 hover:text-cyber-cyan"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5 text-cyber-cyan" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="mt-3 pt-3 border-t border-cyber-border/40 space-y-1 font-mono">
          {NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon] || Terminal;
            const isActive = activeModule === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  playClickFx();
                  onSelectModule(item.id);
                  setOpen(false);
                }}
                onMouseEnter={playHoverBeep}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs transition-colors border ${
                  isActive
                    ? 'bg-cyber-cyan/15 border-cyber-cyan text-white font-semibold'
                    : 'bg-transparent border-transparent text-slate-400 hover:text-cyber-cyan hover:bg-cyber-cyan/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-cyber-cyan">{item.number}</span>
                  <Icon className="w-4 h-4 text-cyber-cyan" />
                  <span className="uppercase tracking-wider">{item.label}</span>
                </div>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan" />}
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-cyber-border/30 flex items-center justify-between text-[10px] text-slate-400">
            <span>SYS STATUS: <span className="text-cyber-success font-bold">ONLINE</span></span>
            <span>{PERSONAL_INFO.field}</span>
          </div>
        </div>
      )}
    </header>
  );
}
