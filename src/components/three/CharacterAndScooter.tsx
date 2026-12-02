import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scooterCurve } from './RoadSpline';

interface CharacterModelProps {
  mode: 'idle' | 'scooter' | 'skydive' | 'lean-lamp';
  withHelmet?: boolean;
  withBackpack?: boolean;
  velocity?: number;
}

/**
 * Stylized low-poly / matte-shaded 3D developer character matching the reference avatar:
 * - Dark slate knit sweater with white collar/hem cuffs
 * - Dark blue/charcoal trousers & dark shoes
 * - Optional orange racing helmet with black stripe & brown backpack
 */
export const DeveloperCharacter: React.FC<CharacterModelProps> = ({
  mode,
  withHelmet = false,
  withBackpack = false,
  velocity = 0
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!rootRef.current) return;

    if (mode === 'idle' || mode === 'lean-lamp') {
      rootRef.current.position.y = Math.sin(t * 1.8) * 0.015;
      if (headRef.current) {
        headRef.current.rotation.y =
          mode === 'lean-lamp' ? -0.35 + Math.sin(t * 0.7) * 0.12 : -0.25 + Math.sin(t * 0.8) * 0.1;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = 0.08 + Math.sin(t * 1.4) * 0.04;
        rightArmRef.current.rotation.x = mode === 'lean-lamp' ? -0.42 : 0.08 - Math.sin(t * 1.4) * 0.04;
        rightArmRef.current.rotation.z = mode === 'lean-lamp' ? -0.32 : -0.14;
      }
    } else if (mode === 'scooter') {
      const vibe = Math.sin(t * 22) * (0.008 + Math.min(0.014, Math.abs(velocity) * 2));
      rootRef.current.position.y = vibe;
      if (headRef.current) {
        headRef.current.rotation.x = 0.12;
      }
    } else if (mode === 'skydive') {
      // Spread-eagle skydiving pose fluttering in wind
      rootRef.current.rotation.z = Math.sin(t * 3.5) * 0.08;
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = 0.95 + Math.sin(t * 10) * 0.14;
        rightArmRef.current.rotation.z = -0.95 - Math.cos(t * 10) * 0.14;
        leftArmRef.current.rotation.x = -0.35;
        rightArmRef.current.rotation.x = -0.35;
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.z = 0.34 + Math.sin(t * 9) * 0.09;
        rightLegRef.current.rotation.z = -0.34 - Math.cos(t * 9) * 0.09;
        leftLegRef.current.rotation.x = 0.25;
        rightLegRef.current.rotation.x = 0.25;
      }
    }
  });

  const isSeated = mode === 'scooter';

  return (
    <group ref={rootRef}>
      {/* Torso (slate sweater + white shirt hem/collar) */}
      <group position={[0, isSeated ? 1.02 : 1.12, 0]} rotation={[isSeated ? 0.22 : 0, 0, 0]}>
        {/* Sweater */}
        <mesh castShadow receiveShadow position={[0, 0.18, 0]}>
          <boxGeometry args={[0.42, 0.52, 0.24]} />
          <meshStandardMaterial color="#4f545e" roughness={0.85} />
        </mesh>
        {/* White shirt collar & bottom peek */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.1, 0.115, 0.07, 12]} />
          <meshStandardMaterial color="#f0eff2" roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.09, 0]}>
          <boxGeometry args={[0.43, 0.06, 0.25]} />
          <meshStandardMaterial color="#eceaef" roughness={0.8} />
        </mesh>

        {/* Brown Backpack */}
        {withBackpack && (
          <group position={[0, 0.18, -0.18]}>
            <mesh castShadow>
              <boxGeometry args={[0.32, 0.4, 0.14]} />
              <meshStandardMaterial color="#9c735b" roughness={0.82} />
            </mesh>
            <mesh castShadow position={[0, -0.06, -0.07]}>
              <boxGeometry args={[0.2, 0.18, 0.05]} />
              <meshStandardMaterial color="#835d48" roughness={0.85} />
            </mesh>
          </group>
        )}

        {/* Head + Helmet */}
        <group ref={headRef} position={[0, 0.58, 0.02]}>
          <mesh castShadow>
            <sphereGeometry args={[0.135, 16, 16]} />
            <meshStandardMaterial color="#d8a386" roughness={0.72} />
          </mesh>
          {/* Hair / Beard silhouette */}
          {!withHelmet && (
            <mesh castShadow position={[0, 0.05, -0.02]}>
              <sphereGeometry args={[0.138, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
              <meshStandardMaterial color="#3c2a21" roughness={0.9} />
            </mesh>
          )}
          {/* Orange Vintage Helmet with dark racing stripe */}
          {withHelmet && (
            <group>
              <mesh castShadow position={[0, 0.03, -0.01]}>
                <sphereGeometry args={[0.16, 18, 16]} />
                <meshStandardMaterial color="#e09446" roughness={0.4} metalness={0.12} />
              </mesh>
              <mesh position={[0, 0.05, -0.012]}>
                <boxGeometry args={[0.045, 0.27, 0.325]} />
                <meshStandardMaterial color="#2a2425" roughness={0.6} />
              </mesh>
            </group>
          )}
        </group>

        {/* Left Arm */}
        <group
          ref={leftArmRef}
          position={[-0.26, 0.38, 0]}
          rotation={isSeated ? [-1.05, 0.18, 0.12] : [0, 0, 0.15]}
        >
          <mesh castShadow position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.065, 0.34, 6, 10]} />
            <meshStandardMaterial color="#4f545e" roughness={0.85} />
          </mesh>
          <mesh castShadow position={[0, -0.43, 0]}>
            <sphereGeometry args={[0.052, 10, 10]} />
            <meshStandardMaterial color="#d8a386" roughness={0.7} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group
          ref={rightArmRef}
          position={[0.26, 0.38, 0]}
          rotation={isSeated ? [-1.05, -0.18, -0.12] : [0, 0, -0.15]}
        >
          <mesh castShadow position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.065, 0.34, 6, 10]} />
            <meshStandardMaterial color="#4f545e" roughness={0.85} />
          </mesh>
          <mesh castShadow position={[0, -0.43, 0]}>
            <sphereGeometry args={[0.052, 10, 10]} />
            <meshStandardMaterial color="#d8a386" roughness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Legs */}
      <group
        ref={leftLegRef}
        position={[-0.12, isSeated ? 0.92 : 0.98, isSeated ? 0.14 : 0]}
        rotation={isSeated ? [-1.15, 0.14, 0.08] : [0, 0, 0]}
      >
        <mesh castShadow position={[0, -0.42, 0]}>
          <capsuleGeometry args={[0.075, 0.68, 6, 10]} />
          <meshStandardMaterial color="#2c3f5e" roughness={0.88} />
        </mesh>
        <mesh castShadow position={[0, -0.84, 0.05]}>
          <boxGeometry args={[0.11, 0.09, 0.22]} />
          <meshStandardMaterial color="#211d1f" roughness={0.85} />
        </mesh>
      </group>

      <group
        ref={rightLegRef}
        position={[0.12, isSeated ? 0.92 : 0.98, isSeated ? 0.14 : 0]}
        rotation={isSeated ? [-1.15, -0.14, -0.08] : [0, 0, 0]}
      >
        <mesh castShadow position={[0, -0.42, 0]}>
          <capsuleGeometry args={[0.075, 0.68, 6, 10]} />
          <meshStandardMaterial color="#2c3f5e" roughness={0.88} />
        </mesh>
        <mesh castShadow position={[0, -0.84, 0.05]}>
          <boxGeometry args={[0.11, 0.09, 0.22]} />
          <meshStandardMaterial color="#211d1f" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
};

interface VespaScooterProps {
  wheelSpin?: number;
  withRider?: boolean;
  velocity?: number;
}

/**
 * Vintage pastel-yellow & tan Vespa scooter with chrome headlight, mirrors, muffler & spinning wheels.
 */
export const VespaScooter: React.FC<VespaScooterProps> = ({
  wheelSpin = 0,
  withRider = false,
  velocity = 0
}) => {
  const frontWheelRef = useRef<THREE.Mesh>(null);
  const rearWheelRef = useRef<THREE.Mesh>(null);
  const smokeRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const spin = wheelSpin;
    if (frontWheelRef.current) frontWheelRef.current.rotation.x = spin;
    if (rearWheelRef.current) rearWheelRef.current.rotation.x = spin;

    // Animated exhaust smoke puffs behind muffler when riding
    const t = clock.getElapsedTime();
    smokeRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      if (!withRider || Math.abs(velocity) < 0.0002) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      const cycle = ((t * 2.8 + idx * 0.25) % 1);
      mesh.position.set(0.14 + Math.sin(cycle * 5) * 0.04, 0.26 + cycle * 0.35, -0.95 - cycle * 1.15);
      const s = 0.08 + cycle * 0.22;
      mesh.scale.setScalar(s);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle) * 0.38;
    });
  });

  return (
    <group>
      {/* Rear Wheel */}
      <mesh ref={rearWheelRef} castShadow position={[0, 0.26, -0.58]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.14, 18]} />
        <meshStandardMaterial color="#222328" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.26, -0.58]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 0.15, 14]} />
        <meshStandardMaterial color="#9ea3ad" roughness={0.35} metalness={0.6} />
      </mesh>

      {/* Front Wheel */}
      <mesh ref={frontWheelRef} castShadow position={[0, 0.26, 0.68]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.13, 18]} />
        <meshStandardMaterial color="#222328" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.26, 0.68]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 0.14, 14]} />
        <meshStandardMaterial color="#9ea3ad" roughness={0.35} metalness={0.6} />
      </mesh>

      {/* Main Tan Frame & Floorboard */}
      <mesh castShadow receiveShadow position={[0, 0.3, 0.05]}>
        <boxGeometry args={[0.42, 0.12, 1.05]} />
        <meshStandardMaterial color="#c99374" roughness={0.55} />
      </mesh>

      {/* Rear Body Cowling (pastel yellow) */}
      <mesh castShadow receiveShadow position={[0, 0.56, -0.45]}>
        <boxGeometry args={[0.5, 0.38, 0.72]} />
        <meshStandardMaterial color="#e6da94" roughness={0.48} />
      </mesh>

      {/* Seat */}
      <mesh castShadow position={[0, 0.78, -0.28]}>
        <boxGeometry args={[0.34, 0.12, 0.56]} />
        <meshStandardMaterial color="#2d292d" roughness={0.85} />
      </mesh>

      {/* Tail Light */}
      <mesh position={[0, 0.64, -0.82]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#e8eef7" emissive="#ff9080" emissiveIntensity={0.4} roughness={0.25} />
      </mesh>

      {/* Exhaust Muffler */}
      <mesh castShadow position={[0.15, 0.24, -0.68]} rotation={[Math.PI / 2 - 0.15, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.065, 0.48, 12]} />
        <meshStandardMaterial color="#4a4a52" metalness={0.5} roughness={0.45} />
      </mesh>

      {/* Front Apron & Fender */}
      <mesh castShadow position={[0, 0.72, 0.52]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[0.44, 0.68, 0.2]} />
        <meshStandardMaterial color="#c99374" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0, 0.48, 0.72]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.26, 0.14, 0.34]} />
        <meshStandardMaterial color="#e6da94" roughness={0.48} />
      </mesh>

      {/* Handlebar + Headlight + Mirrors */}
      <mesh castShadow position={[0, 1.12, 0.44]}>
        <boxGeometry args={[0.66, 0.08, 0.14]} />
        <meshStandardMaterial color="#e6da94" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.12, 0.53]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.06, 14]} />
        <meshStandardMaterial color="#fff7d6" emissive="#ffe5a3" emissiveIntensity={0.8} />
      </mesh>
      {[-0.31, 0.31].map((mx, i) => (
        <group key={i} position={[mx, 1.24, 0.44]}>
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.14, 8]} />
            <meshStandardMaterial color="#9da4b0" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.02, 14]} />
            <meshStandardMaterial color="#c9d6e4" metalness={0.85} roughness={0.18} />
          </mesh>
        </group>
      ))}

      {/* Exhaust smoke spheres */}
      {[0, 1, 2, 3].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            smokeRefs.current[idx] = el;
          }}
          visible={false}
        >
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#fff4ee" transparent opacity={0.3} depthWrite={false} />
        </mesh>
      ))}

      {/* Seated Rider */}
      {withRider && (
        <group position={[0, 0.16, -0.22]}>
          <DeveloperCharacter mode="scooter" withHelmet withBackpack velocity={velocity} />
        </group>
      )}
    </group>
  );
};

interface CharacterDirectorProps {
  smoothProgress: number;
  velocity: number;
}

/**
 * Coordinates the character & scooter across all 5 world stages:
 * 1. Home: standing near riverbank lamppost (3.6, 0, -2.2)
 * 2. About: standing beside parked yellow scooter (-1.1, 0, -40.5)
 * 3. Scooter Ride: riding along scooterCurve (0.28..0.57)
 * 4. Skydive: free-falling spread-eagled through clouds (0.77..0.88)
 */
export const CharacterDirector: React.FC<CharacterDirectorProps> = ({
  smoothProgress,
  velocity
}) => {
  const riderGroupRef = useRef<THREE.Group>(null);
  const wheelSpinRef = useRef(0);
  const skydiveGroupRef = useRef<THREE.Group>(null);

  const curvePoint = useMemo(() => new THREE.Vector3(), []);
  const curveTangent = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    wheelSpinRef.current += (Math.abs(velocity) * 280 + 0.04) * delta * 60;

    if (riderGroupRef.current && smoothProgress >= 0.27 && smoothProgress <= 0.59) {
      const t = THREE.MathUtils.clamp((smoothProgress - 0.27) / 0.3, 0, 1);
      scooterCurve.getPointAt(t, curvePoint);
      scooterCurve.getTangentAt(t, curveTangent);
      riderGroupRef.current.position.copy(curvePoint);
      const yaw = Math.atan2(curveTangent.x, curveTangent.z);
      riderGroupRef.current.rotation.set(0, yaw, -curveTangent.x * 0.18);
    }

    if (skydiveGroupRef.current && smoothProgress >= 0.77 && smoothProgress <= 0.89) {
      const fallT = THREE.MathUtils.clamp((smoothProgress - 0.77) / 0.11, 0, 1);
      const y = THREE.MathUtils.lerp(28, 7.5, fallT);
      const z = THREE.MathUtils.lerp(-199, -226, fallT);
      skydiveGroupRef.current.position.set(0, y, z);
    }
  });

  const showHomeChar = smoothProgress < 0.14;
  const showAboutChar = smoothProgress >= 0.12 && smoothProgress < 0.28;
  const showRideScooter = smoothProgress >= 0.27 && smoothProgress <= 0.59;
  const showSkydive = smoothProgress >= 0.77 && smoothProgress <= 0.89;

  return (
    <>
      {/* Home riverbank character leaning near lamppost */}
      {showHomeChar && (
        <group position={[3.35, 0.02, -1.6]} rotation={[0, Math.PI * 0.86, 0]}>
          <DeveloperCharacter mode="lean-lamp" />
        </group>
      )}

      {/* About Eiffel arch character + parked yellow scooter */}
      {showAboutChar && (
        <group>
          <group position={[-1.4, 0.05, -40.8]} rotation={[0, -0.35, 0]}>
            <DeveloperCharacter mode="idle" />
          </group>
          <group position={[-2.1, 0.05, -41.3]} rotation={[0, 0.75, 0]}>
            <VespaScooter withRider={false} />
          </group>
        </group>
      )}

      {/* Moving scooter & rider along the winding pink road */}
      {showRideScooter && (
        <group ref={riderGroupRef}>
          <VespaScooter
            withRider
            wheelSpin={wheelSpinRef.current}
            velocity={velocity}
          />
        </group>
      )}

      {/* Skydiving character above Belgium */}
      {showSkydive && (
        <group ref={skydiveGroupRef} rotation={[-Math.PI * 0.42, Math.PI, 0]}>
          <DeveloperCharacter mode="skydive" withHelmet withBackpack />
        </group>
      )}
    </>
  );
};
