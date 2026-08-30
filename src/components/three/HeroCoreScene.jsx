import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Procedural robotic core with concentric mechanical gimbal rings, servo gears, and sensor node
function RoboticCoreJoint({ mousePos }) {
  const outerRingRef = useRef();
  const midRingRef = useRef();
  const innerCoreRef = useRef();
  const servoGearsRef = useRef();

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    
    // Parallax mouse follow
    const targetX = (mousePos.current.x * 0.4);
    const targetY = (mousePos.current.y * 0.4);

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = time * 0.15;
      outerRingRef.current.rotation.x = THREE.MathUtils.lerp(outerRingRef.current.rotation.x, targetY * 0.5, 0.05);
      outerRingRef.current.rotation.y = THREE.MathUtils.lerp(outerRingRef.current.rotation.y, targetX * 0.5 + time * 0.1, 0.05);
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.x = -time * 0.25;
      midRingRef.current.rotation.y = time * 0.2;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = time * 0.4;
      innerCoreRef.current.rotation.z = Math.sin(time) * 0.2;
    }

    if (servoGearsRef.current) {
      servoGearsRef.current.rotation.y = -time * 0.6;
    }
  });

  return (
    <group scale={[1.2, 1.2, 1.2]}>
      {/* Outer Gimbal Ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.2, 0.04, 16, 64]} />
        <meshStandardMaterial color="#00F0FF" emissive="#0072FF" emissiveIntensity={0.6} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Mechanical Ring Tabs / Actuators */}
      <group ref={outerRingRef}>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
          <mesh key={i} position={[Math.cos(angle) * 2.2, Math.sin(angle) * 2.2, 0]} rotation={[0, 0, angle]}>
            <boxGeometry args={[0.18, 0.12, 0.15]} />
            <meshStandardMaterial color="#38BDF8" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Middle Concentric Ring */}
      <mesh ref={midRingRef}>
        <torusGeometry args={[1.7, 0.035, 16, 48]} />
        <meshStandardMaterial color="#38BDF8" emissive="#00F0FF" emissiveIntensity={0.3} wireframe />
      </mesh>

      {/* Center Servo / Actuator Core Assembly */}
      <group ref={innerCoreRef}>
        {/* Core Cylinder Housing */}
        <mesh>
          <cylinderGeometry args={[0.7, 0.7, 0.6, 24]} />
          <meshStandardMaterial color="#0A1526" metalness={0.95} roughness={0.15} />
        </mesh>

        {/* Core Glowing Optical Sensor Sphere */}
        <mesh position={[0, 0, 0.32]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={1.5} roughness={0.1} />
        </mesh>

        {/* Optical Sensor Aperture Ring */}
        <mesh position={[0, 0, 0.35]}>
          <ringGeometry args={[0.36, 0.45, 32]} />
          <meshBasicMaterial color="#38BDF8" side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Secondary Servo Gear Array */}
      <group ref={servoGearsRef} position={[0, 0, -0.35]}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 0.2, 16]} />
          <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.3} />
        </mesh>
        {/* Gear Teeth */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const theta = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(theta) * 0.55, Math.sin(theta) * 0.55, 0]}>
              <boxGeometry args={[0.08, 0.08, 0.2]} />
              <meshStandardMaterial color="#00F0FF" metalness={0.7} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// Particle field of coordinate telemetry dots
function ParticleStarfield() {
  const count = 350;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    return pos;
  }, [count]);

  const pointsRef = useRef();

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#00F0FF"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        opacity={0.65}
      />
    </Points>
  );
}

export default function HeroCoreScene() {
  const mousePos = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    mousePos.current = { x, y };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="absolute inset-0 z-0 pointer-events-none opacity-85"
    >
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} color="#00F0FF" />
        <pointLight position={[-5, -5, -2]} intensity={0.8} color="#0072FF" />

        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
          <RoboticCoreJoint mousePos={mousePos} />
        </Float>

        <ParticleStarfield />
      </Canvas>
    </div>
  );
}
