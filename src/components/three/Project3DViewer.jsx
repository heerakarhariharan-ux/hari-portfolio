import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import MotionMateModel from './models/MotionMateModel';
import RoboDogModel from './models/RoboDogModel';
import AntBotModel from './models/AntBotModel';
import HomeHelperModel from './models/HomeHelperModel';
import SelfBalancingModel from './models/SelfBalancingModel';
import LineFollowerModel from './models/LineFollowerModel';
import { RotateCcw, Eye, Layers, Sparkles } from 'lucide-react';
import { playClickFx } from '../../utils/audioFx';

const modelMap = {
  'motion-mate': MotionMateModel,
  'robo-dog': RoboDogModel,
  'ant-bot': AntBotModel,
  'ai-home-helper': HomeHelperModel,
  'self-balancing-robot': SelfBalancingModel,
  'line-follower': LineFollowerModel
};

export default function Project3DViewer({ projectId, title, category }) {
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [controlKey, setControlKey] = useState(0);

  const ModelComponent = modelMap[projectId] || MotionMateModel;

  const handleReset = () => {
    playClickFx();
    setControlKey((k) => k + 1);
  };

  const handleWireframeToggle = () => {
    playClickFx();
    setWireframe(!wireframe);
  };

  const handleRotateToggle = () => {
    playClickFx();
    setAutoRotate(!autoRotate);
  };

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] lg:h-[580px] xl:h-[640px] rounded-xl bg-cyber-darker/90 border border-cyber-border overflow-hidden cyber-corner-brackets select-none shadow-[0_0_40px_rgba(0,240,255,0.08)]">
      {/* Top HUD Overlay */}
      <div className="absolute top-3 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 bg-cyber-dark/80 px-3 py-1 rounded border border-cyber-border/60 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
          <span className="font-mono text-[11px] text-cyber-cyan tracking-wider uppercase font-bold">
            3D KINEMATICS RENDER // {projectId.toUpperCase()}
          </span>
        </div>
        <div className="font-mono text-[10px] text-slate-400 bg-cyber-dark/80 px-2.5 py-1 rounded border border-cyber-border/40 backdrop-blur-md hidden sm:flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-cyber-gold" />
          <span>PHYSICAL PROTOTYPE ACCURATE // 60 FPS</span>
        </div>
      </div>

      {/* Control Buttons Overlay */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2">
          {/* Wireframe Button */}
          <button
            onClick={handleWireframeToggle}
            className={`px-3 py-1.5 rounded text-xs font-mono border flex items-center gap-1.5 transition-colors backdrop-blur-md ${
              wireframe
                ? 'bg-cyber-cyan text-black font-bold border-cyber-cyan shadow-[0_0_15px_#00F0FF]'
                : 'bg-cyber-dark/90 text-slate-300 border-cyber-border hover:border-cyber-cyan hover:text-cyber-cyan'
            }`}
            title="Toggle Wireframe Mesh"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WIREFRAME</span>
          </button>

          {/* Auto Rotate Toggle */}
          <button
            onClick={handleRotateToggle}
            className={`px-3 py-1.5 rounded text-xs font-mono border flex items-center gap-1.5 transition-colors backdrop-blur-md ${
              autoRotate
                ? 'bg-cyber-blue/30 text-cyber-cyan border-cyber-cyan/50 font-semibold'
                : 'bg-cyber-dark/90 text-slate-400 border-cyber-border'
            }`}
            title="Toggle Auto Rotation"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{autoRotate ? 'ROTATE: ON' : 'ROTATE: OFF'}</span>
          </button>

          {/* Reset Camera */}
          <button
            onClick={handleReset}
            className="p-2 rounded text-xs font-mono bg-cyber-dark/90 text-slate-400 border border-cyber-border hover:text-cyber-cyan hover:border-cyber-cyan backdrop-blur-md"
            title="Reset 3D Camera"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="font-mono text-[10px] text-slate-400 bg-cyber-dark/80 px-2.5 py-1 rounded border border-cyber-border/40 backdrop-blur-md hidden sm:block">
          DRAG: 360° ORBIT | SCROLL: ZOOM
        </div>
      </div>

      {/* 3D Canvas */}
      <Canvas
        key={controlKey}
        camera={{ position: [3.4, 2.6, 4.8], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[6, 9, 6]} intensity={1.6} color="#FFFFFF" />
        <directionalLight position={[-6, -4, -5]} intensity={0.8} color="#00F0FF" />
        <pointLight position={[0, 5, 2]} intensity={1.2} color="#38BDF8" />
        <pointLight position={[0, -2, 0]} intensity={0.5} color="#0072FF" />

        <Suspense fallback={null}>
          <Float speed={1.0} rotationIntensity={0.12} floatIntensity={0.2}>
            <ModelComponent wireframe={wireframe} />
          </Float>
        </Suspense>

        <OrbitControls
          autoRotate={autoRotate}
          autoRotateSpeed={1.5}
          enablePan={true}
          enableZoom={true}
          maxDistance={9}
          minDistance={2.2}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Canvas>
    </div>
  );
}
