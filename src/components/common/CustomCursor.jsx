import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer / desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
      if (!visible) setVisible(true);

      const target = e.target;
      const isInteractive = target.closest('button, a, input, [role="button"], .interactive-element');
      setIsPointer(!!isInteractive);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer reticle */}
      <div
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out rounded-full border ${
          isPointer
            ? 'w-10 h-10 border-cyber-cyan bg-cyber-cyan/10 scale-125'
            : 'w-6 h-6 border-cyber-cyan/40 scale-100'
        }`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {/* Subtle crosshair ticks */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-cyber-cyan" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-cyber-cyan" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1.5 h-0.5 bg-cyber-cyan" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1.5 h-0.5 bg-cyber-cyan" />
      </div>

      {/* Center dot */}
      <div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyber-cyan"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      />

      {/* Tiny technical coordinate badge beside cursor */}
      {isPointer && (
        <div
          className="fixed font-mono text-[9px] text-cyber-cyan/80 bg-cyber-dark/90 px-1.5 py-0.5 border border-cyber-cyan/30 rounded backdrop-blur-sm pointer-events-none whitespace-nowrap"
          style={{
            transform: `translate3d(${pos.x + 18}px, ${pos.y + 12}px, 0)`,
          }}
        >
          [{coords.x}, {coords.y}]
        </div>
      )}
    </div>
  );
}
