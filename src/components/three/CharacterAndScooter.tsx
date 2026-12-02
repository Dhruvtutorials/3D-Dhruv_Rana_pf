import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROFILE } from '../../data/portfolioData';
import { scooterCurve } from './RoadSpline';

interface CharacterModelProps {
  mode: 'idle' | 'scooter' | 'skydive' | 'lean-lamp';
  withHelmet?: boolean;
  withBackpack?: boolean;
  velocity?: number;
}

/**
 * Generates an orange vintage helmet texture with black center racing stripe
 * and Dhruv's custom badge number ("24") on the back, matching reference "77".
 */
function createHelmetTexture(badge: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Orange base gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#f2a552');
  grad.addColorStop(1, '#d97e32');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Center black racing stripe along back/top (uv x = 0.25 or 0.75 depending on sphere rotation)
  ctx.fillStyle = '#252122';
  ctx.fillRect(114, 0, 28, 256);

  // Crisp badge number on back of helmet
  ctx.fillStyle = '#211c1d';
  ctx.font = 'bold 64px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badge, 128, 134);

  // Subtle white outline behind number so it pops clearly
  ctx.strokeStyle = '#f2a552';
  ctx.lineWidth = 3;
  ctx.strokeText(badge, 128, 134);
  ctx.fillText(badge, 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Smoothly sculpted stylized 3D developer character matching the reference avatar.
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

  const helmetTex = useMemo(() => createHelmetTexture(PROFILE.helmetCode), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!rootRef.current) return;

    if (mode === 'idle' || mode === 'lean-lamp') {
      rootRef.current.position.y = Math.sin(t * 1.8) * 0.012;
      if (headRef.current) {
        headRef.current.rotation.y =
          mode === 'lean-lamp' ? -0.35 + Math.sin(t * 0.7) * 0.1 : -0.22 + Math.sin(t * 0.8) * 0.08;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = 0.08 + Math.sin(t * 1.4) * 0.03;
        rightArmRef.current.rotation.x = mode === 'lean-lamp' ? -0.52 : 0.08 - Math.sin(t * 1.4) * 0.03;
        rightArmRef.current.rotation.z = mode === 'lean-lamp' ? -0.38 : -0.14;
      }
    } else if (mode === 'scooter') {
      const vibe = Math.sin(t * 24) * (0.006 + Math.min(0.012, Math.abs(velocity) * 2));
      rootRef.current.position.y = vibe;
      if (headRef.current) {
        headRef.current.rotation.x = 0.1;
      }
    } else if (mode === 'skydive') {
      rootRef.current.rotation.z = Math.sin(t * 3.5) * 0.07;
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = 0.98 + Math.sin(t * 10) * 0.14;
        rightArmRef.current.rotation.z = -0.98 - Math.cos(t * 10) * 0.14;
        leftArmRef.current.rotation.x = -0.35;
        rightArmRef.current.rotation.x = -0.35;
      }
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.z = 0.36 + Math.sin(t * 9) * 0.09;
        rightLegRef.current.rotation.z = -0.36 - Math.cos(t * 9) * 0.09;
        leftLegRef.current.rotation.x = 0.24;
        rightLegRef.current.rotation.x = 0.24;
      }
    }
  });

  const isSeated = mode === 'scooter';

  return (
    <group ref={rootRef}>
      {/* Torso (sculpted rounded sweater + white collar & shirt hem) */}
      <group position={[0, isSeated ? 1.0 : 1.1, 0]} rotation={[isSeated ? 0.22 : 0, 0, 0]}>
        {/* Organic rounded chest/torso */}
        <mesh castShadow receiveShadow position={[0, 0.19, 0]} scale={[1.28, 1.0, 0.78]}>
          <capsuleGeometry args={[0.17, 0.26, 8, 14]} />
          <meshStandardMaterial color="#4e535d" roughness={0.85} />
        </mesh>
        {/* White shirt collar & lower shirt peek */}
        <mesh position={[0, 0.46, 0.01]}>
          <cylinderGeometry args={[0.092, 0.115, 0.07, 14]} />
          <meshStandardMaterial color="#f2f1f4" roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.07, 0]} scale={[1.28, 1.0, 0.8]}>
          <cylinderGeometry args={[0.165, 0.17, 0.07, 14]} />
          <meshStandardMaterial color="#efedf0" roughness={0.75} />
        </mesh>

        {/* Rounded Brown Backpack */}
        {withBackpack && (
          <group position={[0, 0.2, -0.17]}>
            <mesh castShadow scale={[1.1, 1.25, 0.7]}>
              <sphereGeometry args={[0.155, 16, 14]} />
              <meshStandardMaterial color="#9c745c" roughness={0.82} />
            </mesh>
            <mesh castShadow position={[0, -0.05, -0.08]} scale={[1.0, 0.9, 0.6]}>
              <sphereGeometry args={[0.09, 12, 10]} />
              <meshStandardMaterial color="#835d48" roughness={0.85} />
            </mesh>
            {/* Shoulder straps */}
            {[-0.1, 0.1].map((sx, i) => (
              <mesh key={i} position={[sx, 0.02, 0.1]} rotation={[0.25, 0, 0]}>
                <torusGeometry args={[0.13, 0.02, 6, 12, Math.PI]} />
                <meshStandardMaterial color="#7d5944" />
              </mesh>
            ))}
          </group>
        )}

        {/* Head + Hair/Beard + Helmet 24 */}
        <group ref={headRef} position={[0, 0.6, 0.02]}>
          <mesh castShadow scale={[0.94, 1.08, 0.98]}>
            <sphereGeometry args={[0.132, 18, 16]} />
            <meshStandardMaterial color="#dba487" roughness={0.72} />
          </mesh>
          {!withHelmet && (
            <>
              <mesh castShadow position={[0, 0.04, -0.02]} scale={[0.98, 1.04, 1.02]}>
                <sphereGeometry args={[0.134, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
                <meshStandardMaterial color="#3b2820" roughness={0.9} />
              </mesh>
              <mesh position={[0, -0.04, 0.035]} scale={[0.92, 0.72, 0.9]}>
                <sphereGeometry args={[0.118, 14, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.45]} />
                <meshStandardMaterial color="#4a3328" roughness={0.92} />
              </mesh>
            </>
          )}
          {withHelmet && (
            <mesh castShadow position={[0, 0.03, -0.01]} rotation={[0, Math.PI, 0]}>
              <sphereGeometry args={[0.162, 22, 18]} />
              <meshStandardMaterial map={helmetTex} roughness={0.34} metalness={0.14} />
            </mesh>
          )}
        </group>

        {/* Left Arm (rounded shoulder + forearm + cuff + hand) */}
        <group
          ref={leftArmRef}
          position={[-0.25, 0.36, 0]}
          rotation={isSeated ? [-1.05, 0.16, 0.12] : [0, 0, 0.16]}
        >
          <mesh castShadow position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.062, 0.33, 8, 12]} />
            <meshStandardMaterial color="#4e535d" roughness={0.85} />
          </mesh>
          <mesh position={[0, -0.39, 0]}>
            <cylinderGeometry args={[0.052, 0.052, 0.04, 10]} />
            <meshStandardMaterial color="#efedf0" />
          </mesh>
          <mesh castShadow position={[0, -0.45, 0]}>
            <sphereGeometry args={[0.052, 12, 12]} />
            <meshStandardMaterial color="#dba487" roughness={0.7} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group
          ref={rightArmRef}
          position={[0.25, 0.36, 0]}
          rotation={isSeated ? [-1.05, -0.16, -0.12] : [0, 0, -0.16]}
        >
          <mesh castShadow position={[0, -0.2, 0]}>
            <capsuleGeometry args={[0.062, 0.33, 8, 12]} />
            <meshStandardMaterial color="#4e535d" roughness={0.85} />
          </mesh>
          <mesh position={[0, -0.39, 0]}>
            <cylinderGeometry args={[0.052, 0.052, 0.04, 10]} />
            <meshStandardMaterial color="#efedf0" />
          </mesh>
          <mesh castShadow position={[0, -0.45, 0]}>
            <sphereGeometry args={[0.052, 12, 12]} />
            <meshStandardMaterial color="#dba487" roughness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Legs (smooth tapered jeans + shoes) */}
      <group
        ref={leftLegRef}
        position={[-0.115, isSeated ? 0.9 : 0.96, isSeated ? 0.14 : 0]}
        rotation={isSeated ? [-1.15, 0.14, 0.08] : [0, 0, 0]}
      >
        <mesh castShadow position={[0, -0.42, 0]}>
          <capsuleGeometry args={[0.074, 0.68, 8, 12]} />
          <meshStandardMaterial color="#2c4161" roughness={0.88} />
        </mesh>
        <mesh castShadow position={[0, -0.84, 0.05]} scale={[0.85, 0.72, 1.55]}>
          <sphereGeometry args={[0.072, 12, 10]} />
          <meshStandardMaterial color="#211d1f" roughness={0.82} />
        </mesh>
      </group>

      <group
        ref={rightLegRef}
        position={[0.115, isSeated ? 0.9 : 0.96, isSeated ? 0.14 : 0]}
        rotation={isSeated ? [-1.15, -0.14, -0.08] : [0, 0, 0]}
      >
        <mesh castShadow position={[0, -0.42, 0]}>
          <capsuleGeometry args={[0.074, 0.68, 8, 12]} />
          <meshStandardMaterial color="#2c4161" roughness={0.88} />
        </mesh>
        <mesh castShadow position={[0, -0.84, 0.05]} scale={[0.85, 0.72, 1.55]}>
          <sphereGeometry args={[0.072, 12, 10]} />
          <meshStandardMaterial color="#211d1f" roughness={0.82} />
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
 * Curved Vintage Vespa Scooter with rounded side cowlings, sculpted leg shield,
 * glowing headlight, twin mirrors, chrome muffler, and animated exhaust puffs.
 */
export const VespaScooter: React.FC<VespaScooterProps> = ({
  wheelSpin = 0,
  withRider = false,
  velocity = 0
}) => {
  const frontWheelRef = useRef<THREE.Group>(null);
  const rearWheelRef = useRef<THREE.Group>(null);
  const smokeRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (frontWheelRef.current) frontWheelRef.current.rotation.x = wheelSpin;
    if (rearWheelRef.current) rearWheelRef.current.rotation.x = wheelSpin;

    const t = clock.getElapsedTime();
    smokeRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      if (!withRider || Math.abs(velocity) < 0.0002) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      const cycle = (t * 2.9 + idx * 0.25) % 1;
      mesh.position.set(
        0.15 + Math.sin(cycle * 5) * 0.05,
        0.24 + cycle * 0.36,
        -0.98 - cycle * 1.25
      );
      mesh.scale.setScalar(0.08 + cycle * 0.24);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle) * 0.42;
    });
  });

  const renderWheel = (ref: React.RefObject<THREE.Group>, pos: [number, number, number]) => (
    <group ref={ref} position={pos}>
      <mesh castShadow rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.2, 0.075, 10, 22]} />
        <meshStandardMaterial color="#222328" roughness={0.88} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.145, 0.145, 0.11, 16]} />
        <meshStandardMaterial color="#aeb5bf" roughness={0.35} metalness={0.55} />
      </mesh>
    </group>
  );

  return (
    <group>
      {renderWheel(rearWheelRef, [0, 0.27, -0.58])}
      {renderWheel(frontWheelRef, [0, 0.27, 0.68])}

      {/* Curved Tan Floorboard */}
      <mesh castShadow receiveShadow position={[0, 0.29, 0.05]} scale={[1.0, 0.32, 2.3]}>
        <capsuleGeometry args={[0.19, 0.24, 6, 12]} />
        <meshStandardMaterial color="#c99374" roughness={0.55} />
      </mesh>

      {/* Rounded Vespa Rear Engine Cowls (pastel yellow) */}
      <mesh castShadow receiveShadow position={[0, 0.56, -0.45]} scale={[0.92, 0.72, 1.38]}>
        <sphereGeometry args={[0.31, 18, 14]} />
        <meshStandardMaterial color="#e6da94" roughness={0.44} />
      </mesh>
      <mesh castShadow position={[0, 0.64, -0.18]} scale={[0.8, 0.6, 0.9]}>
        <sphereGeometry args={[0.24, 14, 12]} />
        <meshStandardMaterial color="#c99374" roughness={0.52} />
      </mesh>

      {/* Curved Leather Seat */}
      <mesh castShadow position={[0, 0.79, -0.26]} scale={[0.8, 0.36, 1.35]}>
        <sphereGeometry args={[0.22, 14, 10]} />
        <meshStandardMaterial color="#2d292d" roughness={0.84} />
      </mesh>

      {/* Glowing Tail Light + Blinkers */}
      <mesh position={[0, 0.63, -0.86]}>
        <sphereGeometry args={[0.072, 12, 12]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffd1c4" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
      {[-0.17, 0.17].map((bx, i) => (
        <mesh key={i} position={[bx, 0.59, -0.82]}>
          <sphereGeometry args={[0.042, 10, 10]} />
          <meshStandardMaterial color="#f2a246" emissive="#e57f24" emissiveIntensity={0.3} />
        </mesh>
      ))}

      {/* Exhaust Muffler */}
      <mesh castShadow position={[0.16, 0.24, -0.68]} rotation={[Math.PI / 2 - 0.14, 0, 0]}>
        <cylinderGeometry args={[0.052, 0.062, 0.48, 12]} />
        <meshStandardMaterial color="#4b4b53" metalness={0.55} roughness={0.42} />
      </mesh>

      {/* Curved Front Leg-Shield Apron + Mudguard */}
      <mesh castShadow position={[0, 0.72, 0.5]} rotation={[-0.22, 0, 0]} scale={[1.0, 1.4, 0.42]}>
        <capsuleGeometry args={[0.21, 0.3, 8, 14]} />
        <meshStandardMaterial color="#c99374" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0, 0.48, 0.7]} rotation={[0.3, 0, 0]} scale={[0.7, 0.45, 1.0]}>
        <sphereGeometry args={[0.22, 14, 10]} />
        <meshStandardMaterial color="#e6da94" roughness={0.45} />
      </mesh>

      {/* Sculpted Handlebar + Headlight + Chrome Mirrors */}
      <mesh castShadow position={[0, 1.12, 0.44]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.05, 0.56, 6, 12]} />
        <meshStandardMaterial color="#e6da94" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.12, 0.52]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.082, 0.082, 0.06, 16]} />
        <meshStandardMaterial color="#fff8d6" emissive="#ffe5a3" emissiveIntensity={0.85} />
      </mesh>
      {[-0.31, 0.31].map((mx, i) => (
        <group key={i} position={[mx, 1.24, 0.44]}>
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.14, 8]} />
            <meshStandardMaterial color="#9da4b0" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.062, 0.062, 0.02, 14]} />
            <meshStandardMaterial color="#d2dfec" metalness={0.88} roughness={0.16} />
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
          <meshBasicMaterial color="#fff4ee" transparent opacity={0.34} depthWrite={false} />
        </mesh>
      ))}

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
      riderGroupRef.current.rotation.set(0, yaw, -curveTangent.x * 0.2);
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
      {showHomeChar && (
        <group position={[3.35, 0.04, -1.55]} rotation={[0, Math.PI * 0.86, 0]}>
          <DeveloperCharacter mode="lean-lamp" />
        </group>
      )}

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

      {showRideScooter && (
        <group ref={riderGroupRef}>
          <VespaScooter withRider wheelSpin={wheelSpinRef.current} velocity={velocity} />
        </group>
      )}

      {showSkydive && (
        <group ref={skydiveGroupRef} rotation={[-Math.PI * 0.42, Math.PI, 0]}>
          <DeveloperCharacter mode="skydive" withHelmet withBackpack />
        </group>
      )}
    </>
  );
};
