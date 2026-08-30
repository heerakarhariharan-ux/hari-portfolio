import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function RoboDogModel({ wireframe = false }) {
  const bodyRef = useRef();
  const legRefs = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 3; // walk speed

    // Subtle breathing/pitching body motion
    if (bodyRef.current) {
      bodyRef.current.position.y = 0.2 + Math.sin(t * 2) * 0.05;
      bodyRef.current.rotation.z = Math.sin(t) * 0.03;
    }

    // Coordinated 12-DOF Quadruped Trot Gait:
    // Diagonal pairs (FL & BR vs FR & BL)
    legRefs.current.forEach((leg, idx) => {
      if (!leg) return;
      const isDiagonalGroupA = idx === 0 || idx === 3;
      const phase = isDiagonalGroupA ? t : t + Math.PI;

      // Hip / Femur pitch
      const femurAngle = Math.sin(phase) * 0.35;
      // Knee / Tibia pitch
      const tibiaAngle = -Math.abs(Math.sin(phase)) * 0.45;

      if (leg.femur) leg.femur.rotation.z = femurAngle;
      if (leg.tibia) leg.tibia.rotation.z = tibiaAngle;
    });
  });

  const legPositions = [
    { x: 0.8, z: 0.55, name: 'FL' },
    { x: 0.8, z: -0.55, name: 'FR' },
    { x: -0.8, z: 0.55, name: 'BL' },
    { x: -0.8, z: -0.55, name: 'BR' }
  ];

  return (
    <group position={[0, -0.4, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* Quadruped Body Group */}
      <group ref={bodyRef}>
        {/* Main Torso / CAD Chassis */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[1.8, 0.35, 0.9]} />
          <meshStandardMaterial
            color="#0B132B"
            metalness={0.9}
            roughness={0.2}
            wireframe={wireframe}
          />
        </mesh>

        {/* Top Electronics / Battery Module Cover */}
        <mesh position={[0, 0.62, 0]}>
          <boxGeometry args={[1.4, 0.12, 0.7]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#0072FF"
            emissiveIntensity={0.4}
            wireframe={wireframe}
          />
        </mesh>

        {/* Head Sensor Hub (Stereo Camera / LiDAR) */}
        <group position={[1.0, 0.5, 0]}>
          <mesh>
            <boxGeometry args={[0.35, 0.3, 0.45]} />
            <meshStandardMaterial color="#1E293B" metalness={0.8} />
          </mesh>
          {/* Stereo Eyes */}
          <mesh position={[0.18, 0.05, 0.12]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color="#00F0FF" />
          </mesh>
          <mesh position={[0.18, 0.05, -0.12]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color="#00F0FF" />
          </mesh>
        </group>

        {/* 4 Articulated 12-DOF Legs */}
        {legPositions.map((pos, idx) => {
          return (
            <group
              key={idx}
              position={[pos.x, 0.35, pos.z]}
              ref={(el) => {
                if (!legRefs.current[idx]) legRefs.current[idx] = {};
                legRefs.current[idx].root = el;
              }}
            >
              {/* Coxa Joint / Shoulder Servo */}
              <mesh>
                <sphereGeometry args={[0.14, 12, 12]} />
                <meshStandardMaterial color="#38BDF8" metalness={0.8} />
              </mesh>

              {/* Femur (Upper Leg) */}
              <group
                ref={(el) => {
                  if (legRefs.current[idx]) legRefs.current[idx].femur = el;
                }}
              >
                <mesh position={[0, -0.35, 0]}>
                  <cylinderGeometry args={[0.07, 0.06, 0.7, 12]} />
                  <meshStandardMaterial
                    color="#00F0FF"
                    emissive="#0072FF"
                    emissiveIntensity={0.25}
                    wireframe={wireframe}
                  />
                </mesh>

                {/* Knee Joint Servo */}
                <group position={[0, -0.7, 0]}>
                  <mesh>
                    <cylinderGeometry args={[0.09, 0.09, 0.15, 12]} rotation={[Math.PI / 2, 0, 0]} />
                    <meshStandardMaterial color="#F59E0B" metalness={0.9} />
                  </mesh>

                  {/* Tibia (Lower Leg) */}
                  <group
                    ref={(el) => {
                      if (legRefs.current[idx]) legRefs.current[idx].tibia = el;
                    }}
                  >
                    <mesh position={[0, -0.35, 0]}>
                      <cylinderGeometry args={[0.05, 0.04, 0.7, 12]} />
                      <meshStandardMaterial color="#334155" metalness={0.8} wireframe={wireframe} />
                    </mesh>

                    {/* Rubber Foot Contact */}
                    <mesh position={[0, -0.72, 0]}>
                      <sphereGeometry args={[0.08, 12, 12]} />
                      <meshStandardMaterial color="#020617" roughness={0.9} />
                    </mesh>
                  </group>
                </group>
              </group>
            </group>
          );
        })}
      </group>
    </group>
  );
}
