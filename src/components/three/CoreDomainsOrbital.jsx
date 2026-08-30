import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { CORE_DOMAINS } from '../../data/portfolioData';
import * as THREE from 'three';

function OrbitalCluster({ onSelectDomain, activeDomain }) {
  const clusterRef = useRef();

  useFrame((state, delta) => {
    if (clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.15;
    }
  });

  const radius = 2.4;
  const count = CORE_DOMAINS.length;

  return (
    <group ref={clusterRef}>
      {/* Central HARI.OS Core */}
      <mesh>
        <sphereGeometry args={[0.65, 32, 32]} />
        <meshStandardMaterial
          color="#050E1F"
          emissive="#00F0FF"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Central Core Wireframe Halo */}
      <mesh>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Central Core Label */}
      <Html position={[0, 0, 0]} center distanceFactor={8}>
        <div className="pointer-events-none text-center font-display font-black text-xs text-cyber-cyan text-glow-cyan uppercase tracking-wider bg-black/80 px-2 py-0.5 rounded border border-cyber-cyan/40">
          HARI.OS
        </div>
      </Html>

      {/* Orbital Ring Path */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.015, 16, 64]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.25} />
      </mesh>

      <mesh rotation={[Math.PI / 2.5, Math.PI / 6, 0]}>
        <torusGeometry args={[radius, 0.012, 16, 64]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.18} />
      </mesh>

      {/* Orbiting Satellite Domain Nodes */}
      {CORE_DOMAINS.map((domain, i) => {
        const phi = (i / count) * Math.PI * 2;
        const x = Math.cos(phi) * radius;
        const z = Math.sin(phi) * radius;
        const y = Math.sin(phi * 2) * 0.45; // undulating orbit
        const isSelected = activeDomain === domain.id;

        return (
          <group key={domain.id} position={[x, y, z]}>
            {/* Satellite Node Sphere */}
            <mesh>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial
                color={domain.color}
                emissive={domain.color}
                emissiveIntensity={isSelected ? 1.5 : 0.7}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>

            {/* Connecting radial beam to core */}
            <line>
              <bufferGeometry
                attach="geometry"
                onUpdate={(self) => {
                  const points = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(-x, -y, -z)];
                  self.setFromPoints(points);
                }}
              />
              <lineBasicMaterial attach="material" color={domain.color} transparent opacity={0.15} />
            </line>

            {/* Interactive Domain Label */}
            <Html distanceFactor={8} center position={[0, 0.35, 0]}>
              <button
                onClick={() => onSelectDomain && onSelectDomain(domain)}
                className={`font-mono text-[10px] tracking-wider uppercase px-2 py-1 rounded border transition-all duration-200 whitespace-nowrap shadow-lg ${
                  isSelected
                    ? 'bg-cyber-cyan text-black font-bold border-white scale-110 shadow-[0_0_15px_rgba(0,240,255,0.8)]'
                    : 'bg-cyber-darker/90 text-slate-200 border-cyber-border hover:border-cyber-cyan hover:text-cyber-cyan hover:scale-105'
                }`}
              >
                {domain.label}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function CoreDomainsOrbital({ activeDomain, onSelectDomain }) {
  return (
    <div className="w-full h-80 md:h-96 relative rounded-lg bg-cyber-darker/60 border border-cyber-border/40 overflow-hidden cyber-corner-brackets">
      {/* Background HUD markings */}
      <div className="absolute top-3 left-4 font-mono text-[10px] text-cyber-cyan/80 z-10">
        SYS::ORBITAL_TOPOLOGY // 8 ACTIVE DOMAINS
      </div>
      <div className="absolute bottom-3 right-4 font-mono text-[9px] text-slate-500 z-10 hidden sm:block">
        DRAG TO ROTATE 3D SPACE
      </div>

      <Canvas
        camera={{ position: [0, 2.5, 4.8], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F0FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#0072FF" />

        <OrbitalCluster onSelectDomain={onSelectDomain} activeDomain={activeDomain} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}
