import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { setMuteState, getMuteState, playClickFx } from '../../utils/audioFx';

export default function AudioToggle() {
  const [muted, setMuted] = useState(getMuteState());

  const handleToggle = () => {
    const nextState = !muted;
    setMuted(nextState);
    setMuteState(nextState);
    if (!nextState) {
      playClickFx();
    }
  };

  return (
    <button
      onClick={handleToggle}
      title={muted ? 'Enable System Audio' : 'Mute System Audio'}
      className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-cyber-card/80 border border-cyber-border hover:border-cyber-cyan text-xs font-mono transition-colors text-slate-400 hover:text-cyber-cyan"
    >
      {muted ? <VolumeX className="w-3.5 h-3.5 text-cyber-alert" /> : <Volume2 className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />}
      <span className="hidden sm:inline">{muted ? 'AUDIO: OFF' : 'AUDIO: ON'}</span>
    </button>
  );
}
