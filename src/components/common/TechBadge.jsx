import React from 'react';

export default function TechBadge({ children, variant = 'cyan', size = 'sm', icon = null }) {
  const variantStyles = {
    cyan: 'bg-cyber-cyan/10 border-cyber-cyan/30 text-cyber-cyan hover:border-cyber-cyan',
    blue: 'bg-cyber-blue/10 border-cyber-blue/30 text-cyber-blue hover:border-cyber-blue',
    emerald: 'bg-cyber-success/10 border-cyber-success/30 text-cyber-success hover:border-cyber-success',
    amber: 'bg-cyber-gold/10 border-cyber-gold/30 text-cyber-gold hover:border-cyber-gold',
    alert: 'bg-cyber-alert/10 border-cyber-alert/30 text-cyber-alert hover:border-cyber-alert',
    slate: 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:border-slate-500'
  };

  const sizeStyles = {
    xs: 'px-2 py-0.5 text-[10px]',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 font-mono uppercase tracking-wider rounded border transition-all duration-200 ${variantStyles[variant] || variantStyles.cyan} ${sizeStyles[size] || sizeStyles.sm}`}>
      {icon && <span className="w-3 h-3 flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
