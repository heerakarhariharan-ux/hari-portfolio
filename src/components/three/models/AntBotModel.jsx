import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function AntBotModel({ wireframe = false }) {
  const hexBodyRef = useRef();
  const legRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 2.5;

    // Alternating Tripod Hexapod Gait:
    // Group 1: Legs 0, 2, 4
    // Group 2: Legs 1, 3, 5
    legRefs.current.forEach((leg, idx) => {
      if (!leg) return;
      const isTripodA = idx % 2 === 0;
      const phase = isTripodA ? t : t + Math.PI;

      // Coxa (horizontal swing)
      const coxaAngle = Math.sin(phase) * 0.25;
      // Femur (vertical lift)
      const femurAngle = Math.max(0, Math.cos(phase)) * 0.35 - 0.2;

      if (leg.coxa) leg.coxa.rotation.y = coxaAngle;
      if (leg.femur) leg.femur.rotation.z = femurAngle;
    });
  });

  // Hexagonal leg layout: 3 left, 3 right
  const hexLegOffsets = [
    { x: 0.8, z: 0.7, rot: Math.PI / 4 },    // Front Right
    { x: 0.8, z: -0.7, rot: -Math.PI / 4 },  // Front Left
    { x: 0.0, z: 0.85, rot: Math.PI / 2 },   // Mid Right
    { x: 0.0, z: -0.85, rot: -Math.PI / 2 }, // Mid Left
    { x: -0.8, z: 0.7, rot: (3 * Math.PI) / 4 }, // Rear Right
    { x: -0.8, z: -0.7, rot: -(3 * Math.PI) / 4 } // Rear Left
  ];

  return (
    <group position={[0, -0.3, 0]} scale={[1.05, 1.05, 1.05]}>
      {/* Central Hexapod Body */}
      <group ref={hexBodyRef}>
        {/* Hexagonal Chassis */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.9, 0.9, 0.25, 6]} />
          <meshStandardMaterial
            color="#0F172A"
            metalness={0.9}
            roughness={0.2}
            wireframe={wireframe}
          />
        </mesh>

        {/* Top Glowing Core Hex Ring */}
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.05, 6]} />
          <meshStandardMaterial
            color="#F59E0B"
            emissive="#F59E0B"
            emissiveIntensity={0.6}
            wireframe={wireframe}
          />
        </mesh>

        {/* 6 Articulated Bio-Inspired Limbs (3 Servos Each = 18 DOF Total) */}
        {hexLegOffsets.map((off, idx) => (
          <group
            key={idx}
            position={[off.x, 0.2, off.z]}
            rotation={[0, off.rot, 0]}
            ref={(el) => {
              if (!legRefs.current[idx]) legRefs.current[idx] = {};
            }}
          >
            {/* Coxa (Servo 1 - Yaw) */}
            <group
              ref={(el) => {
                if (legRefs.current[idx]) legRefs.current[idx].coxa = el;
              }}
            >
              <mesh position={[0.2, 0, 0]}>
                <boxGeometry args={[0.35, 0.15, 0.15]} />
                <meshStandardMaterial color="#00F0FF" metalness={0.8} />
              </mesh>

              {/* Femur (Servo 2 - Pitch) */}
              <group
                position={[0.35, 0, 0]}
                ref={(el) => {
                  if (legRefs.current[idx]) legRefs.current[idx].femur = el;
                }}
              >
                <mesh position={[0.3, 0.15, 0]}>
                  <boxGeometry args={[0.55, 0.1, 0.1]} />
                  <meshStandardMaterial
                    color="#38BDF8"
                    emissive="#0072FF"
                    emissiveIntensity={0.3}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Tibia (Servo 3 - Knee) */}
                <group position={[0.55, 0.15, 0]}>
                  <mesh position={[0.25, -0.3, 0]} rotation={[0, 0, -Math.PI / 4]}>
                    <cylinderGeometry args={[0.04, 0.03, 0.7, 8]} />
                    <meshStandardMaterial color="#1E293B" metalness={0.9} />
                  </mesh>

                  {/* Foot Tip */}
                  <mesh position={[0.45, -0.55, 0]}>
                    <sphereGeometry args={[0.06, 8, 8]} />
                    <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.5} />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}
