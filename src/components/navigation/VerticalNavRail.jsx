import React from 'react';
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolioData';
import { playHoverBeep, playClickFx } from '../../utils/audioFx';
import { Terminal, User, GraduationCap, Cpu, Bot, Network, FileText, Radio } from 'lucide-react';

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

export default function VerticalNavRail({ activeModule, onSelectModule }) {
  return (
    <aside className="hidden lg:flex flex-col justify-between fixed top-0 left-0 bottom-0 w-64 bg-cyber-darker/90 backdrop-blur-xl border-r border-cyber-border z-40 p-6 select-none">
      {/* Top Identity Header */}
      <div>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cyber-border/40">
          <div className="relative w-9 h-9 rounded-lg bg-cyber-card border border-cyber-cyan/40 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <span className="font-display font-black text-sm text-cyber-cyan">H</span>
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
          </div>
          <div>
            <div className="font-display font-bold text-sm tracking-wider text-white">
              HARI.OS
            </div>
            <div className="font-mono text-[10px] text-cyber-cyan tracking-widest uppercase">
              R&D LAB INTERFACE
            </div>
          </div>
        </div>

        {/* Navigation Items List */}
        <nav className="space-y-1.5" aria-label="System Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = iconMap[item.icon] || Terminal;
            const isActive = activeModule === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  playClickFx();
                  onSelectModule(item.id);
                }}
                onMouseEnter={playHoverBeep}
                className={`w-full group flex items-center justify-between px-3.5 py-2.5 rounded-md font-mono text-xs transition-all duration-200 border ${
                  isActive
                    ? 'bg-cyber-cyan/15 border-cyber-cyan text-white shadow-[0_0_20px_rgba(0,240,255,0.2)] font-semibold'
                    : 'bg-transparent border-transparent text-slate-400 hover:text-cyber-cyan hover:bg-cyber-cyan/5 hover:border-cyber-cyan/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-bold ${isActive ? 'text-cyber-cyan' : 'text-slate-600 group-hover:text-cyber-cyan'}`}>
                    {item.number}
                  </span>
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyber-cyan' : 'text-slate-400 group-hover:text-cyber-cyan'}`} />
                  <span className="tracking-wider uppercase">{item.label}</span>
                </div>

                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-[0_0_8px_#00F0FF]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom System Status Rail */}
      <div className="border-t border-cyber-border/40 pt-4 space-y-3 font-mono">
        <div className="bg-cyber-card/60 rounded p-3 border border-cyber-border/30">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-slate-400">SYSTEM STATUS</span>
            <div className="flex items-center gap-1.5 text-cyber-success">
              <span className="w-2 h-2 rounded-full bg-cyber-success animate-pulse" />
              <span className="font-bold text-[10px]">ONLINE</span>
            </div>
          </div>
          <div className="text-[10px] text-cyber-cyan/80 tracking-wider">
            {PERSONAL_INFO.field}
          </div>
          <div className="text-[9px] text-slate-500 mt-1">
            LOC: {PERSONAL_INFO.coordinates}
          </div>
        </div>

        <div className="text-[10px] text-slate-500 text-center">
          SYS::HARI.OS © 2026
        </div>
      </div>
    </aside>
  );
}
