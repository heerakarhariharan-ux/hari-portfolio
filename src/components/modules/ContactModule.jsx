import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/portfolioData';
import GlassCard from '../common/GlassCard';
import TechBadge from '../common/TechBadge';
import { playClickFx, playHoverBeep, playTerminalKey } from '../../utils/audioFx';
import { Radio, Mail, Phone, Linkedin, Send, CheckCircle2, Copy } from 'lucide-react';

export default function ContactModule() {
  const [copied, setCopied] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sentStatus, setSentStatus] = useState(false);

  const handleCopy = (text, type) => {
    playClickFx();
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    playClickFx();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Trigger mailto with user's prefilled message
    const subject = encodeURIComponent(`Engineering Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSentStatus(true);
    setTimeout(() => setSentStatus(false), 5000);
  };

  return (
    <div className="w-full max-w-[1720px] mx-auto space-y-8 px-4 sm:px-6 lg:px-8 xl:px-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cyber-border/60 pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-cyber-cyan mb-1">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            <span>MODULE::07 // COMMUNICATIONS CONSOLE</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-wider">
            ESTABLISH CONNECTION
          </h2>
        </div>
        <TechBadge variant="cyan" size="sm" icon={<Radio className="w-3.5 h-3.5" />}>
          CHANNELS: ONLINE // SECURE
        </TechBadge>
      </div>

      {/* Main Grid: Direct Channels & Radar (Left) + Quick Dispatch Terminal (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
        
        {/* Left Column: Direct Communication Channels & Radar */}
        <div className="lg:col-span-5 xl:col-span-5 space-y-5">
          {/* Radar Antenna HUD Box */}
          <div className="relative p-6 sm:p-8 rounded-xl bg-cyber-darker/90 border border-cyber-cyan/30 flex flex-col items-center justify-center text-center cyber-corner-brackets overflow-hidden">
            {/* Background Radar Sweep */}
            <div className="relative w-40 h-40 mb-4 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-cyber-cyan/30" />
              <div className="absolute inset-4 rounded-full border border-dashed border-cyber-cyan/40" />
              <div className="absolute inset-8 rounded-full border border-cyber-blue/50" />
              
              {/* Radar Sweep Wedge */}
              <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                <div className="w-full h-full bg-gradient-to-t from-cyber-cyan/30 to-transparent transform origin-center animate-radar-sweep" />
              </div>

              {/* Center Transmitter Node */}
              <div className="relative z-10 w-9 h-9 rounded-full bg-cyber-cyan flex items-center justify-center shadow-[0_0_20px_#00F0FF]">
                <Radio className="w-4 h-4 text-black animate-pulse" />
              </div>
            </div>

            <div className="font-display font-bold text-xl text-white">
              HARIHARAN HEERAKAR
            </div>
            <div className="font-mono text-xs sm:text-sm text-cyber-cyan mt-1">
              ROBOTICS & ECE R&D ENGINEER
            </div>
            <div className="font-mono text-xs text-slate-500 mt-1">
              HYDERABAD, INDIA // {PERSONAL_INFO.coordinates}
            </div>
          </div>

          {/* Quick Action Channels */}
          <div className="space-y-3">
            {/* Email Channel */}
            <div className="p-4 rounded-xl bg-cyber-card/80 border border-cyber-border hover:border-cyber-cyan/60 transition-colors flex items-center justify-between group">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-slate-400">DIRECT EMAIL</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-xs sm:text-sm font-bold text-white hover:text-cyber-cyan transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  title="Copy Email"
                  className="p-2 rounded-lg bg-cyber-darker text-slate-400 hover:text-white"
                >
                  {copied === 'email' ? <CheckCircle2 className="w-4 h-4 text-cyber-success" /> : <Copy className="w-4 h-4" />}
                </button>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="px-3.5 py-2 rounded-lg bg-cyber-cyan/20 text-cyber-cyan font-mono text-xs font-bold border border-cyber-cyan/40 hover:bg-cyber-cyan hover:text-black transition-all"
                >
                  SEND EMAIL
                </a>
              </div>
            </div>

            {/* LinkedIn Channel */}
            <div className="p-4 rounded-xl bg-cyber-card/80 border border-cyber-border hover:border-cyber-blue/60 transition-colors flex items-center justify-between group">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center text-cyber-blue">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-slate-400">PROFESSIONAL NETWORK</div>
                  <div className="font-mono text-xs sm:text-sm font-bold text-white">
                    linkedin.com/in/hari-haran-heerakar
                  </div>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-cyber-blue/20 text-cyber-blue font-mono text-xs font-bold border border-cyber-blue/40 hover:bg-cyber-blue hover:text-white transition-all"
              >
                LINKEDIN
              </a>
            </div>

            {/* Phone Channel */}
            <div className="p-4 rounded-xl bg-cyber-card/80 border border-cyber-border hover:border-cyber-gold/60 transition-colors flex items-center justify-between group">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-cyber-gold/10 border border-cyber-gold/30 flex items-center justify-center text-cyber-gold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-slate-400">TELEPHONE / MOBILE</div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="font-mono text-xs sm:text-sm font-bold text-white hover:text-cyber-gold transition-colors"
                  >
                    {PERSONAL_INFO.phoneFormatted}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  title="Copy Phone"
                  className="p-2 rounded-lg bg-cyber-darker text-slate-400 hover:text-white"
                >
                  {copied === 'phone' ? <CheckCircle2 className="w-4 h-4 text-cyber-success" /> : <Copy className="w-4 h-4" />}
                </button>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="px-3.5 py-2 rounded-lg bg-cyber-gold/20 text-cyber-gold font-mono text-xs font-bold border border-cyber-gold/40 hover:bg-cyber-gold hover:text-black transition-all"
                >
                  CALL
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Dispatch Terminal */}
        <div className="lg:col-span-7 xl:col-span-7">
          <GlassCard headerTag="TRANSMISSION DISPATCH TERMINAL" statusDot>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-slate-300">
                    SENDER NAME / ORGANIZATION
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Rao / Robotics Lead"
                    value={formData.name}
                    onChange={(e) => {
                      playTerminalKey();
                      setFormData({ ...formData, name: e.target.value });
                    }}
                    className="w-full px-4 py-3 rounded-lg bg-cyber-darker/90 border border-cyber-border focus:border-cyber-cyan focus:outline-none font-mono text-xs sm:text-sm text-white placeholder:text-slate-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs text-slate-300">
                    RETURN EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. contact@lab.org"
                    value={formData.email}
                    onChange={(e) => {
                      playTerminalKey();
                      setFormData({ ...formData, email: e.target.value });
                    }}
                    className="w-full px-4 py-3 rounded-lg bg-cyber-darker/90 border border-cyber-border focus:border-cyber-cyan focus:outline-none font-mono text-xs sm:text-sm text-white placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs text-slate-300">
                  TRANSMISSION PAYLOAD / MESSAGE
                </label>
                <textarea
                  rows={6}
                  required
                  placeholder="Discuss robotics collaborations, R&D projects, embedded systems hardware engineering, or research opportunities..."
                  value={formData.message}
                  onChange={(e) => {
                    playTerminalKey();
                    setFormData({ ...formData, message: e.target.value });
                  }}
                  className="w-full px-4 py-3 rounded-lg bg-cyber-darker/90 border border-cyber-border focus:border-cyber-cyan focus:outline-none font-mono text-xs sm:text-sm text-white placeholder:text-slate-600 resize-none"
                />
              </div>

              <button
                type="submit"
                onMouseEnter={playHoverBeep}
                className="cyber-button w-full py-4 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-display font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.35)] hover:shadow-[0_0_35px_rgba(0,240,255,0.65)]"
              >
                <Send className="w-4 h-4" />
                <span>TRANSMIT MESSAGE VIA MAILTO CLIENT</span>
              </button>

              {sentStatus && (
                <div className="p-3.5 rounded-lg bg-cyber-success/15 border border-cyber-success text-cyber-success font-mono text-xs flex items-center gap-2 animate-pulse">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>MAIL CLIENT DISPATCHED. THANK YOU FOR CONNECTING!</span>
                </div>
              )}
            </form>

            <div className="mt-6 pt-3.5 border-t border-cyber-border/40 font-mono text-[10px] sm:text-xs text-slate-500 flex justify-between">
              <span>SECURITY: 256-BIT DISPATCH ENCRYPTION</span>
              <span>RESPONSE TIME: WITHIN 24 HOURS</span>
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
