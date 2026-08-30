import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CustomCursor from './components/common/CustomCursor';
import VerticalNavRail from './components/navigation/VerticalNavRail';
import MobileHeader from './components/navigation/MobileHeader';
import SystemStatus from './components/navigation/SystemStatus';
import ModuleTransition from './components/common/ModuleTransition';
import { playModuleTransitionSound } from './utils/audioFx';
import { PERSONAL_INFO } from './data/portfolioData';

// Modules
import HeroModule from './components/modules/HeroModule';
import AboutModule from './components/modules/AboutModule';
import EducationModule from './components/modules/EducationModule';
import InternshipsModule from './components/modules/InternshipsModule';
import ProjectsModule from './components/modules/ProjectsModule';
import RolesModule from './components/modules/RolesModule';
import PublicationsModule from './components/modules/PublicationsModule';
import ContactModule from './components/modules/ContactModule';

export default function App() {
  const [activeModule, setActiveModule] = useState('hero');
  const [transitioningTo, setTransitioningTo] = useState(null);

  // Sync with browser URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validModules = ['hero', 'about', 'education', 'internships', 'work', 'roles', 'publications', 'contact'];
      if (validModules.includes(hash)) {
        setActiveModule(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectModule = (moduleId) => {
    if (moduleId === activeModule || transitioningTo) return;
    
    playModuleTransitionSound();
    setTransitioningTo(moduleId);
  };

  const handleTransitionComplete = () => {
    if (transitioningTo) {
      setActiveModule(transitioningTo);
      window.location.hash = transitioningTo === 'hero' ? '' : transitioningTo;
      setTransitioningTo(null);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const renderCurrentModule = () => {
    switch (activeModule) {
      case 'about':
        return <AboutModule />;
      case 'education':
        return <EducationModule />;
      case 'internships':
        return <InternshipsModule />;
      case 'work':
        return <ProjectsModule />;
      case 'roles':
        return <RolesModule />;
      case 'publications':
        return <PublicationsModule />;
      case 'contact':
        return <ContactModule />;
      case 'hero':
      default:
        return <HeroModule onEnterSystem={handleSelectModule} />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-cyber-dark text-slate-100 font-sans relative cyber-grid-bg overflow-x-hidden">
      {/* Custom HUD Crosshair Cursor (Desktop) */}
      <CustomCursor />

      {/* Global CRT Scanlines Overlay */}
      <div className="fixed inset-0 cyber-scanlines z-30 pointer-events-none opacity-30" />

      {/* Left Navigation Rail (Desktop) */}
      <VerticalNavRail activeModule={activeModule} onSelectModule={handleSelectModule} />

      {/* Mobile Floating HUD Header */}
      <MobileHeader activeModule={activeModule} onSelectModule={handleSelectModule} />

      {/* Top Right Live Telemetry Header (Desktop) */}
      <SystemStatus />

      {/* Cinematic HUD Module Transition Overlay */}
      {transitioningTo && (
        <ModuleTransition
          targetModule={transitioningTo}
          onComplete={handleTransitionComplete}
        />
      )}

      {/* Main Module Content Area (Edge-to-Edge Responsive Fit) */}
      <main className="lg:pl-64 pt-16 sm:pt-20 lg:pt-8 pb-12 min-h-screen w-full flex flex-col justify-between">
        <div className="w-full flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full"
            >
              {renderCurrentModule()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal Engineering Footer (Full Width) */}
        <footer className="mt-14 pt-6 border-t border-cyber-border/40 px-4 sm:px-8 xl:px-12 text-center font-mono text-xs text-slate-500 select-none">
          <div className="w-full max-w-[1720px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="text-white font-bold font-display">HARIHARAN HEERAKAR</span>
              <span className="mx-2 text-cyber-cyan">•</span>
              <span>ROBOTICS • ECE • R&D</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">© 2026 Hariharan Heerakar</span>
              <span className="mx-1 text-slate-700">|</span>
              <span className="text-cyber-success font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-success animate-pulse" />
                <span>SYSTEM STATUS: ONLINE</span>
              </span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
