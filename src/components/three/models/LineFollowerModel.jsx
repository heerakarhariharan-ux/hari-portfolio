import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function LineFollowerModel({ wireframe = false }) {
  const roverRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 2;
    if (roverRef.current) {
      // Subtle weaving path correction motion
      roverRef.current.position.x = Math.sin(t * 1.5) * 0.15;
      roverRef.current.rotation.y = Math.cos(t * 1.5) * 0.12;
    }
  });

  return (
    <group position={[0, -0.4, 0]} scale={[1.15, 1.15, 1.15]}>
      {/* Active Glowing Path on Ground */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 3.8]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.3} />
      </mesh>

      {/* Rover Body */}
      <group ref={roverRef}>
        {/* Chassis */}
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[1.5, 0.15, 1.0]} />
          <meshStandardMaterial
            color="#0A1526"
            metalness={0.9}
            roughness={0.2}
            wireframe={wireframe}
          />
        </mesh>

        {/* Front Extended 5-Channel IR Sensor Bar */}
        <group position={[0, 0.18, 0.7]}>
          <mesh>
            <boxGeometry args={[1.2, 0.06, 0.15]} />
            <meshStandardMaterial color="#1E293B" metalness={0.8} />
          </mesh>
          {/* 5 IR LEDs */}
          {[-0.45, -0.22, 0, 0.22, 0.45].map((x, i) => (
            <mesh key={i} position={[x, -0.04, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.04, 8]} />
              <meshBasicMaterial color={i === 2 ? '#EF4444' : '#00F0FF'} />
            </mesh>
          ))}
        </group>

        {/* Rear Drive Wheels */}
        {[-0.6, 0.6].map((x, i) => (
          <group key={i} position={[x, 0.25, -0.3]} rotation={[0, 0, Math.PI / 2]}>
            <mesh>
              <cylinderGeometry args={[0.26, 0.26, 0.15, 16]} />
              <meshStandardMaterial color="#0F172A" />
            </mesh>
            <mesh position={[0, x > 0 ? 0.08 : -0.08, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 0.02, 12]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0072FF" emissiveIntensity={0.6} />
            </mesh>
          </group>
        ))}

        {/* Front Caster Wheel */}
        <mesh position={[0, 0.12, 0.4]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#64748B" metalness={0.9} />
        </mesh>

        {/* Microcontroller & H-Bridge Driver Board */}
        <mesh position={[0, 0.38, -0.05]}>
          <boxGeometry args={[0.9, 0.08, 0.7]} />
          <meshStandardMaterial color="#00F0FF" emissive="#0072FF" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </group>
  );
}
