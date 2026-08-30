import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function HomeHelperModel({ wireframe = false }) {
  const lidarRef = useRef();
  const ringLedsRef = useRef();

  useFrame((state, delta) => {
    if (lidarRef.current) {
      lidarRef.current.rotation.y += delta * 6; // fast spinning lidar
    }
    if (ringLedsRef.current) {
      ringLedsRef.current.rotation.y -= delta * 0.5;
    }
  });

  return (
    <group position={[0, -0.5, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Cylindrical Base Platform */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.9, 0.95, 0.5, 32]} />
        <meshStandardMaterial
          color="#0F172A"
          metalness={0.9}
          roughness={0.2}
          wireframe={wireframe}
        />
      </mesh>

      {/* Ultrasonic Sensor Bumper Ring */}
      <group ref={ringLedsRef} position={[0, 0.4, 0]}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const theta = (i / 8) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(theta) * 0.92, 0, Math.sin(theta) * 0.92]}>
              <cylinderGeometry args={[0.06, 0.06, 0.04, 12]} rotation={[Math.PI / 2, 0, theta]} />
              <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.6} />
            </mesh>
          );
        })}
      </group>

      {/* Mid Body Housing (Dome) */}
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.7, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#1E293B"
          metalness={0.8}
          roughness={0.2}
          wireframe={wireframe}
        />
      </mesh>

      {/* Interactive OLED Screen / Face HUD */}
      <mesh position={[0, 0.75, 0.62]} rotation={[-0.2, 0, 0]}>
        <planeGeometry args={[0.6, 0.35]} />
        <meshBasicMaterial color="#00F0FF" />
      </mesh>

      {/* 360-Degree Top LiDAR Puck (Spinning) */}
      <group position={[0, 1.25, 0]} ref={lidarRef}>
        <mesh>
          <cylinderGeometry args={[0.25, 0.25, 0.2, 24]} />
          <meshStandardMaterial color="#020617" metalness={0.9} />
        </mesh>
        {/* Laser Emitter Slit */}
        <mesh position={[0.2, 0, 0]}>
          <boxGeometry args={[0.1, 0.08, 0.08]} />
          <meshBasicMaterial color="#EF4444" />
        </mesh>
      </group>
    </group>
  );
}
