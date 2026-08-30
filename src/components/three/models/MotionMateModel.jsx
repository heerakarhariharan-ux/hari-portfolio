import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * High-fidelity 3D replica of Hariharan's physical Motion-Mate prototype:
 * - 2-Tier elevated acrylic chassis on 4 white wheels with rubber treads
 * - 4 Heavy-duty vertical linear actuator telescopic columns
 * - Electronics deck (H-bridge motor driver, ESP32, wire routing)
 * - Articulated white 3D-printed robotic arm with SG90 micro-servo wrist
 * - Contoured 2-finger robotic gripper claw with realistic grasp animation
 * - Exposed ribbon wire harnesses along arm links
 */
export default function MotionMateModel({ wireframe = false }) {
  const turretRef = useRef();
  const shoulderRef = useRef();
  const elbowRef = useRef();
  const wristRef = useRef();
  const leftClawRef = useRef();
  const rightClawRef = useRef();
  const wheelsRef = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // 1. Turret Base Yaw rotation (smooth scanning cycle)
    if (turretRef.current) {
      turretRef.current.rotation.y = Math.sin(t * 0.7) * 0.45;
    }

    // 2. Shoulder Pitch
    if (shoulderRef.current) {
      shoulderRef.current.rotation.z = Math.sin(t * 0.9) * 0.25 - 0.15;
    }

    // 3. Elbow Flex
    if (elbowRef.current) {
      elbowRef.current.rotation.z = Math.cos(t * 1.1) * 0.3 + 0.35;
    }

    // 4. Wrist Tilt
    if (wristRef.current) {
      wristRef.current.rotation.z = Math.sin(t * 1.4) * 0.2 - 0.2;
    }

    // 5. Gripper Claw Grasping Cycle (Opening & Closing)
    const clawGrasp = Math.sin(t * 2.0) * 0.18 + 0.15;
    if (leftClawRef.current) {
      leftClawRef.current.rotation.z = -clawGrasp;
    }
    if (rightClawRef.current) {
      rightClawRef.current.rotation.z = clawGrasp;
    }

    // 6. Subtle wheel motion
    wheelsRef.current.forEach((w) => {
      if (w) w.rotation.x += 0.015;
    });
  });

  // Materials & Colors matching the physical prototype
  const whiteMat = (
    <meshStandardMaterial
      color="#F8FAFC"
      roughness={0.35}
      metalness={0.15}
      wireframe={wireframe}
    />
  );

  const acrylicMat = (
    <meshStandardMaterial
      color="#E2E8F0"
      transparent
      opacity={0.88}
      roughness={0.2}
      metalness={0.1}
      wireframe={wireframe}
    />
  );

  const silverMetalMat = (
    <meshStandardMaterial
      color="#CBD5E1"
      metalness={0.92}
      roughness={0.25}
      wireframe={wireframe}
    />
  );

  const darkMetalMat = (
    <meshStandardMaterial
      color="#1E293B"
      metalness={0.85}
      roughness={0.3}
      wireframe={wireframe}
    />
  );

  const blueServoMat = (
    <meshStandardMaterial
      color="#1D4ED8"
      emissive="#1E40AF"
      emissiveIntensity={0.3}
      roughness={0.3}
      wireframe={wireframe}
    />
  );

  return (
    <group position={[0, -1.35, 0]} scale={[1.15, 1.15, 1.15]}>
      
      {/* ======================================================== */}
      {/* TIER 1: LOWER BASE CHASSIS & WHEELS                      */}
      {/* ======================================================== */}
      
      {/* Base Acrylic Platform Plate */}
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[2.0, 0.08, 1.5]} />
        {acrylicMat}
      </mesh>

      {/* Subtle protective film label accents on base plate */}
      <mesh position={[0.2, 0.395, 0.2]}>
        <planeGeometry args={[0.5, 0.25]} />
        <meshBasicMaterial color="#E11D48" transparent opacity={0.7} />
      </mesh>

      {/* 4 White Disc Wheels with Black Rubber Tires */}
      {[
        [-0.85, 0.2, 0.85],
        [0.85, 0.2, 0.85],
        [-0.85, 0.2, -0.85],
        [0.85, 0.2, -0.85]
      ].map((pos, idx) => (
        <group
          key={idx}
          position={pos}
          ref={(el) => (wheelsRef.current[idx] = el)}
          rotation={[0, 0, Math.PI / 2]}
        >
          {/* Black Outer Rubber Tread */}
          <mesh>
            <cylinderGeometry args={[0.28, 0.28, 0.12, 32]} />
            <meshStandardMaterial color="#0F172A" roughness={0.85} metalness={0.1} />
          </mesh>
          {/* White Wheel Disc Hub */}
          <mesh position={[0, pos[2] > 0 ? 0.03 : -0.03, 0]}>
            <cylinderGeometry args={[0.23, 0.23, 0.1, 24]} />
            {whiteMat}
          </mesh>
          {/* Center Axle Nut */}
          <mesh position={[0, pos[2] > 0 ? 0.08 : -0.08, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.04, 12]} />
            {darkMetalMat}
          </mesh>
        </group>
      ))}

      {/* Bottom Motor Wiring pigtails */}
      <group position={[0, 0.18, 0]}>
        <mesh position={[0, 0, 0.3]} rotation={[0, 0, 0.2]}>
          <tubeGeometry
            args={[
              new THREE.CatmullRomCurve3([
                new THREE.Vector3(-0.4, 0.1, 0),
                new THREE.Vector3(0, -0.05, 0.2),
                new THREE.Vector3(0.4, -0.08, 0.3)
              ]),
              16,
              0.015,
              6,
              false
            ]}
          />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      </group>


      {/* ======================================================== */}
      {/* 4 VERTICAL TELESCOPIC LINEAR ACTUATOR COLUMNS            */}
      {/* ======================================================== */}
      {[
        [-0.72, -0.52],
        [0.72, -0.52],
        [-0.72, 0.52],
        [0.72, 0.52]
      ].map(([x, z], idx) => (
        <group key={idx} position={[x, 0.39, z]}>
          {/* Base Mounting Bracket */}
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[0.22, 0.08, 0.22]} />
            {darkMetalMat}
          </mesh>

          {/* Lower Cylindrical Motor Barrel */}
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 0.75, 24]} />
            {silverMetalMat}
          </mesh>

          {/* Motor Cap & Cable Port */}
          <mesh position={[0, 0.15, 0.09]}>
            <boxGeometry args={[0.08, 0.12, 0.06]} />
            {darkMetalMat}
          </mesh>

          {/* Upper Telescoping Chrome Piston Rod */}
          <mesh position={[0, 1.05, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.65, 24]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.98} roughness={0.1} />
          </mesh>

          {/* Top Flange Mount */}
          <mesh position={[0, 1.38, 0]}>
            <boxGeometry args={[0.18, 0.06, 0.18]} />
            {darkMetalMat}
          </mesh>

          {/* Curly Cable looping to bottom */}
          <mesh position={[0.05, 0.4, 0.12]}>
            <cylinderGeometry args={[0.012, 0.012, 0.6, 8]} />
            <meshBasicMaterial color="#0A0A0A" />
          </mesh>
        </group>
      ))}


      {/* ======================================================== */}
      {/* TIER 2: ELEVATED TOP PLATFORM & ELECTRONICS               */}
      {/* ======================================================== */}
      <group position={[0, 1.80, 0]}>
        {/* Upper Acrylic Deck Plate */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.0, 0.08, 1.5]} />
          {acrylicMat}
        </mesh>

        {/* Protective Film Label Branding on top deck */}
        <mesh position={[-0.4, 0.045, -0.3]}>
          <planeGeometry args={[0.45, 0.22]} />
          <meshBasicMaterial color="#E11D48" transparent opacity={0.65} />
        </mesh>
        <mesh position={[0.4, 0.045, 0.3]}>
          <planeGeometry args={[0.45, 0.22]} />
          <meshBasicMaterial color="#E11D48" transparent opacity={0.65} />
        </mesh>

        {/* Motor Driver Board (L298N / Dual H-Bridge style) */}
        <group position={[-0.55, 0.08, 0.15]}>
          {/* PCB Base */}
          <mesh>
            <boxGeometry args={[0.35, 0.04, 0.35]} />
            <meshStandardMaterial color="#1E293B" metalness={0.8} />
          </mesh>
          {/* Black Aluminum Heat Sink */}
          <mesh position={[0, 0.09, 0]}>
            <boxGeometry args={[0.18, 0.14, 0.22]} />
            {darkMetalMat}
          </mesh>
          {/* Blue Screw Terminal Blocks */}
          <mesh position={[-0.12, 0.05, 0]}>
            <boxGeometry args={[0.06, 0.06, 0.24]} />
            <meshBasicMaterial color="#2563EB" />
          </mesh>
          {/* Power Filter Capacitors */}
          <mesh position={[0.1, 0.06, 0.08]}>
            <cylinderGeometry args={[0.035, 0.035, 0.08, 12]} />
            <meshStandardMaterial color="#0F172A" />
          </mesh>
        </group>

        {/* Breadboard / ESP32 Wireless Control Module */}
        <group position={[-0.2, 0.06, -0.42]}>
          <mesh>
            <boxGeometry args={[0.65, 0.03, 0.28]} />
            {whiteMat}
          </mesh>
          {/* ESP32 Module */}
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.28, 0.02, 0.18]} />
            <meshStandardMaterial color="#0284C7" metalness={0.7} />
          </mesh>
          {/* Glowing Status LED */}
          <mesh position={[0.08, 0.05, 0.05]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial color="#00F0FF" />
          </mesh>
        </group>

        {/* Wire Harness Routing Jumper Wires */}
        <mesh position={[-0.35, 0.1, -0.15]}>
          <tubeGeometry
            args={[
              new THREE.CatmullRomCurve3([
                new THREE.Vector3(-0.2, 0, 0.2),
                new THREE.Vector3(0, 0.08, 0),
                new THREE.Vector3(0.2, 0.02, -0.2)
              ]),
              16,
              0.012,
              6,
              false
            ]}
          />
          <meshBasicMaterial color="#F59E0B" />
        </mesh>


        {/* ======================================================== */}
        {/* ARTICULATED 3D ROBOTIC ARM ASSEMBLY                       */}
        {/* ======================================================== */}
        
        {/* Arm Base Turret / Turntable (Yaw Axis) */}
        <group position={[0.05, 0.04, 0.05]} ref={turretRef}>
          {/* Cylindrical Turret Mount Flange Base */}
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.42, 0.46, 0.04, 32]} />
            {whiteMat}
          </mesh>

          {/* Main Cylindrical Turret Housing */}
          <mesh position={[0, 0.20, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.32, 32]} />
            {whiteMat}
          </mesh>

          {/* Shoulder Bracket Clevis / Yoke */}
          <group position={[0, 0.40, 0]}>
            <mesh position={[0, 0.06, 0]}>
              <boxGeometry args={[0.26, 0.16, 0.32]} />
              {whiteMat}
            </mesh>

            {/* ---------------------------------------------------- */}
            {/* SHOULDER JOINT & LOWER ARM LINK (Bicep)              */}
            {/* ---------------------------------------------------- */}
            <group position={[0, 0.12, 0]} ref={shoulderRef}>
              {/* Shoulder Pivot Pin with black center bearing */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.13, 0.13, 0.34, 24]} />
                {whiteMat}
              </mesh>
              <mesh position={[0, 0, 0.175]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.035, 0.035, 0.02, 12]} />
                {darkMetalMat}
              </mesh>
              <mesh position={[0, 0, -0.175]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.035, 0.035, 0.02, 12]} />
                {darkMetalMat}
              </mesh>

              {/* Lower Bicep Arm Segment (White contoured beam) */}
              <group position={[0.38, 0.26, 0]} rotation={[0, 0, 0.58]}>
                <mesh>
                  <boxGeometry args={[0.78, 0.18, 0.22]} />
                  {whiteMat}
                </mesh>
                {/* Rounded Top Cap */}
                <mesh position={[0.39, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.09, 0.09, 0.22, 16]} />
                  {whiteMat}
                </mesh>
                {/* Rounded Bottom Cap */}
                <mesh position={[-0.39, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.09, 0.09, 0.22, 16]} />
                  {whiteMat}
                </mesh>

                {/* Servo Ribbon Wire along lower link */}
                <mesh position={[0, 0.10, 0.06]}>
                  <boxGeometry args={[0.70, 0.015, 0.06]} />
                  <meshBasicMaterial color="#FB923C" />
                </mesh>
              </group>

              {/* ---------------------------------------------------- */}
              {/* ELBOW JOINT & FOREARM LINK                           */}
              {/* ---------------------------------------------------- */}
              <group position={[0.72, 0.50, 0]} ref={elbowRef}>
                {/* Elbow Hinge Disc */}
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.14, 0.14, 0.26, 24]} />
                  {whiteMat}
                </mesh>
                <mesh position={[0, 0, 0.135]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.035, 0.035, 0.02, 12]} />
                  {darkMetalMat}
                </mesh>

                {/* Forearm Upper Segment (White contoured vertical beam) */}
                <group position={[0, 0.45, 0]}>
                  <mesh>
                    <boxGeometry args={[0.20, 0.85, 0.20]} />
                    {whiteMat}
                  </mesh>

                  {/* Wire harness ribbon running along forearm */}
                  <mesh position={[0.105, 0, 0]}>
                    <boxGeometry args={[0.015, 0.80, 0.08]} />
                    <meshBasicMaterial color="#EF4444" />
                  </mesh>

                  {/* -------------------------------------------------- */}
                  {/* WRIST JOINT & BLUE SG90 MICRO-SERVO                */}
                  {/* -------------------------------------------------- */}
                  <group position={[0, 0.48, 0]} ref={wristRef}>
                    {/* Blue Micro Servo Housing (SG90) */}
                    <mesh position={[0, 0.08, 0]}>
                      <boxGeometry args={[0.16, 0.22, 0.26]} />
                      {blueServoMat}
                    </mesh>

                    {/* Servo Shaft & Horn Mount */}
                    <mesh position={[0, 0.22, 0]}>
                      <cylinderGeometry args={[0.05, 0.05, 0.06, 16]} />
                      {whiteMat}
                    </mesh>

                    {/* ------------------------------------------------ */}
                    {/* CONTOURED 2-FINGER ROBOTIC GRIPPER CLAW          */}
                    {/* ------------------------------------------------ */}
                    <group position={[0, 0.26, 0]}>
                      {/* Claw Base Crossbar */}
                      <mesh position={[0, 0.04, 0]}>
                        <boxGeometry args={[0.38, 0.06, 0.14]} />
                        {whiteMat}
                      </mesh>

                      {/* Left Finger Claw */}
                      <group position={[-0.14, 0.06, 0]} ref={leftClawRef}>
                        {/* Finger Base */}
                        <mesh position={[0, 0.14, 0]}>
                          <boxGeometry args={[0.06, 0.26, 0.08]} />
                          {whiteMat}
                        </mesh>
                        {/* Curved Inward Pincer Tip */}
                        <mesh position={[0.04, 0.30, 0]} rotation={[0, 0, -0.45]}>
                          <boxGeometry args={[0.05, 0.18, 0.08]} />
                          {whiteMat}
                        </mesh>
                        {/* High-grip rubber pad */}
                        <mesh position={[0.06, 0.22, 0]}>
                          <boxGeometry args={[0.015, 0.20, 0.06]} />
                          <meshStandardMaterial color="#0F172A" roughness={0.9} />
                        </mesh>
                      </group>

                      {/* Right Finger Claw */}
                      <group position={[0.14, 0.06, 0]} ref={rightClawRef}>
                        {/* Finger Base */}
                        <mesh position={[0, 0.14, 0]}>
                          <boxGeometry args={[0.06, 0.26, 0.08]} />
                          {whiteMat}
                        </mesh>
                        {/* Curved Inward Pincer Tip */}
                        <mesh position={[-0.04, 0.30, 0]} rotation={[0, 0, 0.45]}>
                          <boxGeometry args={[0.05, 0.18, 0.08]} />
                          {whiteMat}
                        </mesh>
                        {/* High-grip rubber pad */}
                        <mesh position={[-0.06, 0.22, 0]}>
                          <boxGeometry args={[0.015, 0.20, 0.06]} />
                          <meshStandardMaterial color="#0F172A" roughness={0.9} />
                        </mesh>
                      </group>

                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>

    </group>
  );
}
