import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function SelfBalancingModel({ wireframe = false, pidActive = true }) {
  const robotRef = useRef();
  const leftWheelRef = useRef();
  const rightWheelRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Simulated PID balancing response:
    // When PID is active, the pendulum oscillates with damped micro-corrections (±2-3 degrees)
    // When disturbed, it quickly restores equilibrium
    const tiltAngle = pidActive
      ? Math.sin(t * 3.5) * 0.04 + Math.sin(t * 1.2) * 0.02
      : Math.sin(t * 0.8) * 0.35;

    if (robotRef.current) {
      robotRef.current.rotation.z = tiltAngle;
      // Position shifts slightly to balance center of mass
      robotRef.current.position.x = -tiltAngle * 0.8;
    }

    // Wheels roll back and forth to counteract tilt
    const wheelSpin = tiltAngle * 4;
    if (leftWheelRef.current) leftWheelRef.current.rotation.x = wheelSpin;
    if (rightWheelRef.current) rightWheelRef.current.rotation.x = wheelSpin;
  });

  return (
    <group position={[0, -0.6, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* Dynamic Balancing Assembly */}
      <group ref={robotRef}>
        {/* Main Inverted Pendulum Vertical Stacking Tower */}
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[0.3, 1.6, 0.7]} />
          <meshStandardMaterial
            color="#0A1526"
            metalness={0.9}
            roughness={0.2}
            wireframe={wireframe}
          />
        </mesh>

        {/* Middle Deck Circuit / MPU6050 Sensor Board */}
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[0.35, 0.05, 0.75]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#00F0FF"
            emissiveIntensity={0.6}
            wireframe={wireframe}
          />
        </mesh>
        {/* MPU6050 IMU Chip */}
        <mesh position={[0, 1.16, 0]}>
          <boxGeometry args={[0.12, 0.04, 0.12]} />
          <meshBasicMaterial color="#F59E0B" />
        </mesh>

        {/* Top Battery Pack */}
        <mesh position={[0, 1.6, 0]}>
          <boxGeometry args={[0.26, 0.4, 0.6]} />
          <meshStandardMaterial color="#1E293B" metalness={0.8} />
        </mesh>

        {/* Base Motor Bracket Axle */}
        <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 1.0, 16]} />
          <meshStandardMaterial color="#64748B" metalness={0.9} />
        </mesh>

        {/* Left Wheel */}
        <group position={[0, 0.3, 0.55]} ref={leftWheelRef} rotation={[0, 0, Math.PI / 2]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.42, 0.15, 24]} />
            <meshStandardMaterial color="#0F172A" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.02, 16]} />
            <meshStandardMaterial color="#00F0FF" emissive="#0072FF" emissiveIntensity={0.7} />
          </mesh>
        </group>

        {/* Right Wheel */}
        <group position={[0, 0.3, -0.55]} ref={rightWheelRef} rotation={[0, 0, Math.PI / 2]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.42, 0.15, 24]} />
            <meshStandardMaterial color="#0F172A" roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.08, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.02, 16]} />
            <meshStandardMaterial color="#00F0FF" emissive="#0072FF" emissiveIntensity={0.7} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
