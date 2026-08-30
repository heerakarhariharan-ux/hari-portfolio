import React from 'react';

export default function GlassCard({
  children,
  className = '',
  bracketAccents = true,
  glowHover = true,
  headerTag = null,
  statusDot = null
}) {
  return (
    <div
      className={`relative bg-cyber-card/90 backdrop-blur-md border border-cyber-border rounded-lg p-5 md:p-6 transition-all duration-300 ${
        bracketAccents ? 'cyber-corner-brackets' : ''
      } ${
        glowHover ? 'hover:border-cyber-cyan/50 hover:shadow-[0_0_25px_rgba(0,240,255,0.08)]' : ''
      } ${className}`}
    >
      {/* Optional Top Tag Header */}
      {(headerTag || statusDot) && (
        <div className="flex items-center justify-between border-b border-cyber-border/40 pb-3 mb-4 font-mono text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            {statusDot && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-cyan"></span>
              </span>
            )}
            <span className="tracking-widest uppercase text-cyber-cyan font-bold">{headerTag}</span>
          </div>
          <span className="text-[10px] text-slate-500 tracking-wider">SYS::NODE</span>
        </div>
      )}

      {children}
    </div>
  );
}
