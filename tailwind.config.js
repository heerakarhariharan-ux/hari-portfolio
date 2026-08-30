/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: 'var(--bg-main, #091513)',
          darker: 'var(--bg-darker, #060f0d)',
          card: 'var(--bg-card, rgba(13, 30, 27, 0.85))',
          border: 'var(--border-cyber, rgba(0, 255, 157, 0.22))',
          cyan: 'var(--accent-primary, #00FF9D)',
          blue: 'var(--accent-secondary, #00E5FF)',
          accent: 'var(--accent-glow, #34D399)',
          warning: '#FF5500',
          alert: '#EF4444',
          success: '#10B981',
          gold: '#F59E0B'
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        display: ['Orbitron', 'Space Grotesk', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'radar-sweep': 'radarSweep 4s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'border-pulse': 'borderPulse 3s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 1, filter: 'drop-shadow(0 0 15px var(--accent-glow, rgba(0, 255, 157, 0.6)))' },
          '50%': { opacity: 0.6, filter: 'drop-shadow(0 0 5px var(--accent-glow, rgba(0, 255, 157, 0.2)))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        borderPulse: {
          '0%, 100%': { borderColor: 'rgba(0, 255, 157, 0.25)' },
          '50%': { borderColor: 'rgba(0, 255, 157, 0.7)' },
        }
      }
    },
  },
  plugins: [],
}
