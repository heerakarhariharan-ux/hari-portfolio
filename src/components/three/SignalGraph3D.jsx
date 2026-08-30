import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function WaveformLine({ filterCutoff = 0.5, isFiltered = false, color = '#00F0FF' }) {
  const lineRef = useRef();
  const pointsCount = 180;

  const initialPoints = useMemo(() => {
    const pts = [];
    for (let i = 0; i < pointsCount; i++) {
      const x = (i / pointsCount) * 6 - 3;
      pts.push(new THREE.Vector3(x, 0, 0));
    }
    return pts;
  }, [pointsCount]);

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(initialPoints);
    return g;
  }, [initialPoints]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const positions = lineRef.current.geometry.attributes.position.array;

    for (let i = 0; i < pointsCount; i++) {
      const x = (i / pointsCount) * 6 - 3;
      // Fundamental gyro rotation signal (low frequency 0.5 Hz)
      const baseSignal = Math.sin(x * 2 + t * 2.5) * 0.7 + Math.sin(x * 0.8 - t) * 0.3;

      // High frequency mechanical dither noise (25-40 Hz)
      const ditherNoise = (Math.sin(x * 35 + t * 25) * 0.45 + Math.cos(x * 50 - t * 30) * 0.25);

      // FIR filtered output attenuates the high-frequency dither
      const noiseMultiplier = isFiltered ? (1.0 - filterCutoff * 0.92) : 1.0;
      const y = baseSignal + ditherNoise * noiseMultiplier;

      positions[i * 3 + 1] = y;
    }
    lineRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <line ref={lineRef} geometry={geom}>
      <lineBasicMaterial attach="material" color={color} linewidth={2} />
    </line>
  );
}

// 3D FIR Filter Taps Impulse Response visualizer
function FilterTaps3D({ filterTaps = 32 }) {
  const taps = useMemo(() => {
    const arr = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const n = i - count / 2;
      // Sinc function windowed FIR impulse response
      const sinc = n === 0 ? 1.0 : Math.sin(n * 0.8) / (n * 0.8);
      // Hamming window
      const window = 0.54 - 0.46 * Math.cos((2 * Math.PI * i) / (count - 1));
      const coeff = sinc * window * 1.1;
      arr.push({ x: (i / count) * 5 - 2.5, height: Math.abs(coeff), coeff });
    }
    return arr;
  }, []);

  return (
    <group position={[0, -1.2, -1]}>
      {taps.map((tap, i) => (
        <group key={i} position={[tap.x, tap.height / 2, 0]}>
          <mesh>
            <cylinderGeometry args={[0.04, 0.04, tap.height, 8]} />
            <meshStandardMaterial
              color={tap.coeff >= 0 ? '#00F0FF' : '#EF4444'}
              emissive={tap.coeff >= 0 ? '#0072FF' : '#EF4444'}
              emissiveIntensity={0.5}
            />
          </mesh>
          <mesh position={[0, tap.height / 2, 0]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshBasicMaterial color={tap.coeff >= 0 ? '#00F0FF' : '#EF4444'} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function SignalGraph3D({ filterCutoff = 0.85, isFiltered = true }) {
  return (
    <div className="w-full h-64 md:h-72 relative rounded bg-cyber-darker/90 border border-cyber-border overflow-hidden select-none">
      <div className="absolute top-2 left-3 z-10 flex items-center gap-2 font-mono text-[10px] text-cyber-cyan">
        <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
        <span>3D OSCILLOSCOPE & FIR TAP MATRIX</span>
      </div>

      <Canvas camera={{ position: [0, 0.5, 4.2], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#00F0FF" />

        {/* Raw Signal (Red/Orange with High Dither Noise) */}
        {!isFiltered && <WaveformLine filterCutoff={0} isFiltered={false} color="#EF4444" />}

        {/* Filtered Signal (Cyan Clean Waveform) */}
        {isFiltered && <WaveformLine filterCutoff={filterCutoff} isFiltered={true} color="#00F0FF" />}

        {/* 3D FIR Filter Taps */}
        <FilterTaps3D />
      </Canvas>
    </div>
  );
}
