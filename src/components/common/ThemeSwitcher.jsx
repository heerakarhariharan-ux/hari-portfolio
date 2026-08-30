import React, { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';
import { playClickFx } from '../../utils/audioFx';

const THEMES = [
  { id: 'emerald', name: 'Cyber Emerald', color: '#00FF9D', bg: '#081412' },
  { id: 'titanium', name: 'Titanium Slate', color: '#38BDF8', bg: '#0e141c' },
  { id: 'obsidian', name: 'Obsidian Violet', color: '#C084FC', bg: '#100b18' },
  { id: 'bronze', name: 'Industrial Bronze', color: '#F59E0B', bg: '#150f0a' },
];

export default function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState('emerald');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('hari_portfolio_theme') || 'emerald';
    setCurrentTheme(saved);
    document.documentElement.setAttribute('data-theme', saved);
  }, []);

  const handleSelectTheme = (themeId) => {
    playClickFx();
    setCurrentTheme(themeId);
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('hari_portfolio_theme', themeId);
    setOpen(false);
  };

  return (
    <div className="relative font-mono text-xs select-none">
      <button
        onClick={() => {
          playClickFx();
          setOpen(!open);
        }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-card/90 border border-cyber-border hover:border-cyber-cyan text-slate-300 hover:text-cyber-cyan transition-all backdrop-blur-md"
        title="Change Background & Accent Theme"
      >
        <Palette className="w-3.5 h-3.5 text-cyber-cyan" />
        <span className="hidden md:inline uppercase text-[11px] font-semibold">
          THEME: {currentTheme}
        </span>
        <span
          className="w-2.5 h-2.5 rounded-full border border-white/40 shadow-sm"
          style={{ backgroundColor: THEMES.find((t) => t.id === currentTheme)?.color }}
        />
      </button>

      {/* Theme Picker Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 p-2 rounded-xl bg-cyber-darker/95 border border-cyber-border backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] z-50 space-y-1">
          <div className="px-2 py-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider border-b border-cyber-border/40 mb-1">
            COLOR PALETTES:
          </div>
          {THEMES.map((theme) => {
            const isSelected = currentTheme === theme.id;

            return (
              <button
                key={theme.id}
                onClick={() => handleSelectTheme(theme.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                  isSelected
                    ? 'bg-cyber-cyan/20 border border-cyber-cyan text-white font-bold'
                    : 'text-slate-300 hover:bg-cyber-card hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full border border-black shadow-sm"
                    style={{ backgroundColor: theme.color }}
                  />
                  <span>{theme.name}</span>
                </div>
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan shadow-[0_0_8px_currentColor]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
