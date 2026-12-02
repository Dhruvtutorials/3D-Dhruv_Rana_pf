import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scooterCurve } from './RoadSpline';
import { HaussmannBuilding } from './ParisZone';

const PineTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1
}) => (
  <group position={position} scale={scale}>
    <mesh castShadow position={[0, 0.9, 0]}>
      <cylinderGeometry args={[0.14, 0.2, 1.8, 7]} />
      <meshStandardMaterial color="#7d5c50" roughness={0.9} />
    </mesh>
    {[1.8, 2.7, 3.5].map((cy, idx) => (
      <mesh key={idx} castShadow position={[0, cy, 0]}>
        <coneGeometry args={[1.25 - idx * 0.26, 1.45, 7]} />
        <meshStandardMaterial color={idx % 2 === 0 ? '#8fa169' : '#9eb076'} roughness={0.88} flatShading />
      </mesh>
    ))}
  </group>
);

const WindTurbine: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const bladesRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (bladesRef.current) {
      bladesRef.current.rotation.z -= delta * 0.85;
    }
  });
  return (
    <group position={position}>
      <mesh castShadow position={[0, 12, 0]}>
        <cylinderGeometry args={[0.32, 0.62, 24, 10]} />
        <meshStandardMaterial color="#d2c3cb" roughness={0.6} />
      </mesh>
      <group ref={bladesRef} position={[0, 23.8, 0.55]}>
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, i) => (
          <group key={i} rotation={[0, 0, ang]}>
            <mesh position={[0, 3.6, 0]}>
              <boxGeometry args={[0.42, 7.2, 0.14]} />
              <meshStandardMaterial color="#e5dce2" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

/**
 * Luxembourg Golden Victory Monument (Gelle Fra inspired) holding golden laurel wreath aloft.
 */
const GoldenVictoryMonument: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Stepped plinth */}
    <mesh castShadow receiveShadow position={[0, 0.7, 0]}>
      <boxGeometry args={[4.4, 1.4, 4.4]} />
      <meshStandardMaterial color="#cfa08c" roughness={0.85} />
    </mesh>
    {/* Tall tapered stone obelisk */}
    <mesh castShadow receiveShadow position={[0, 8.2, 0]}>
      <cylinderGeometry args={[0.72, 1.65, 13.8, 4]} />
      <meshStandardMaterial color="#d9a690" roughness={0.8} />
    </mesh>
    {/* Golden Victory Statue */}
    <group position={[0, 15.2, 0]}>
      {/* Robed figure */}
      <mesh castShadow position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.38, 0.65, 3.0, 10]} />
        <meshStandardMaterial color="#e5b94c" metalness={0.78} roughness={0.25} />
      </mesh>
      {/* Head */}
      <mesh castShadow position={[0, 3.25, 0]}>
        <sphereGeometry args={[0.34, 12, 12]} />
        <meshStandardMaterial color="#eab94c" metalness={0.8} roughness={0.24} />
      </mesh>
      {/* Raised arms */}
      <mesh position={[-0.45, 3.8, 0]} rotation={[0, 0, -0.35]}>
        <cylinderGeometry args={[0.09, 0.11, 1.45, 8]} />
        <meshStandardMaterial color="#e8b849" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0.45, 3.8, 0]} rotation={[0, 0, 0.35]}>
        <cylinderGeometry args={[0.09, 0.11, 1.45, 8]} />
        <meshStandardMaterial color="#e8b849" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Golden Laurel Wreath */}
      <mesh position={[0, 4.55, 0]}>
        <torusGeometry args={[0.58, 0.12, 8, 22]} />
        <meshStandardMaterial
          color="#ffd769"
          emissive="#875c12"
          emissiveIntensity={0.25}
          metalness={0.88}
          roughness={0.18}
        />
      </mesh>
    </group>
  </group>
);

const CloudCluster: React.FC<{
  position: [number, number, number];
  scale?: number;
  color?: string;
  opacity?: number;
}> = ({ position, scale = 1, color = '#f6c8c6', opacity = 0.92 }) => {
  const puffs = useMemo(
    () => [
      [0, 0, 0, 2.4],
      [-2.1, -0.3, 0.4, 1.9],
      [2.2, -0.2, -0.3, 2.0],
      [-0.9, 0.9, -0.4, 1.7],
      [1.0, 0.85, 0.5, 1.65],
      [0, -0.5, 1.4, 1.75]
    ],
    []
  );

  return (
    <group position={position} scale={scale}>
      {puffs.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 14, 12]} />
          <meshStandardMaterial
            color={color}
            roughness={0.95}
            transparent
            opacity={opacity}
          />
        </mesh>
      ))}
    </group>
  );
};

export const LuxembourgAndClouds: React.FC<{ smoothProgress: number }> = ({
  smoothProgress
}) => {
  const streaksRef = useRef<THREE.Group>(null);

  // Build procedural winding pink road mesh + crisp white edge rails along scooterCurve
  const { roadGeo, leftEdgeGeo, rightEdgeGeo } = useMemo(() => {
    const samples = 84;
    const roadHalfWidth = 2.85;
    const roadPositions: number[] = [];
    const roadIndices: number[] = [];
    const leftPositions: number[] = [];
    const rightPositions: number[] = [];
    const edgeIndices: number[] = [];

    const up = new THREE.Vector3(0, 1, 0);
    const pt = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const right = new THREE.Vector3();

    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      scooterCurve.getPointAt(t, pt);
      scooterCurve.getTangentAt(t, tangent);
      right.crossVectors(tangent, up).normalize();

      const l = pt.clone().addScaledVector(right, -roadHalfWidth);
      const r = pt.clone().addScaledVector(right, roadHalfWidth);
      roadPositions.push(l.x, 0.04, l.z, r.x, 0.04, r.z);

      const lIn = pt.clone().addScaledVector(right, -roadHalfWidth - 0.18);
      leftPositions.push(lIn.x, 0.05, lIn.z, l.x, 0.05, l.z);

      const rOut = pt.clone().addScaledVector(right, roadHalfWidth + 0.18);
      rightPositions.push(r.x, 0.05, r.z, rOut.x, 0.05, rOut.z);

      if (i < samples) {
        const idx = i * 2;
        roadIndices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
        edgeIndices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
      }
    }

    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadPositions, 3));
    rGeo.setIndex(roadIndices);
    rGeo.computeVertexNormals();

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.Float32BufferAttribute(leftPositions, 3));
    lGeo.setIndex(edgeIndices);
    lGeo.computeVertexNormals();

    const rtGeo = new THREE.BufferGeometry();
    rtGeo.setAttribute('position', new THREE.Float32BufferAttribute(rightPositions, 3));
    rtGeo.setIndex(edgeIndices);
    rtGeo.computeVertexNormals();

    return { roadGeo: rGeo, leftEdgeGeo: lGeo, rightEdgeGeo: rtGeo };
  }, []);

  // Cloud positions for Project Gallery & Skydiving
  const peachClouds = useMemo<[number, number, number, number][]>(
    () => [
      [-14, 24.5, -174, 2.4],
      [-5, 25.2, -177, 2.8],
      [6, 24.8, -175, 2.6],
      [15, 25.4, -179, 2.5],
      [-10, 26.2, -186, 3.0],
      [2, 25.6, -188, 3.2],
      [12, 26.5, -187, 2.9],
      [-16, 27.5, -196, 2.7],
      [15, 27.0, -197, 2.7]
    ],
    []
  );

  const skydiveClouds = useMemo<[number, number, number, number][]>(
    () => [
      [-8, 22, -206, 2.5],
      [9, 19, -208, 2.7],
      [-10, 13, -216, 2.8],
      [8, 11, -219, 2.6],
      [-7, 6, -225, 2.4],
      [7, 5, -226, 2.5]
    ],
    []
  );

  useFrame(({ clock }) => {
    if (streaksRef.current) {
      streaksRef.current.children.forEach((child, idx) => {
        child.position.y = ((clock.getElapsedTime() * 18 + idx * 3.1) % 24) - 10;
      });
    }
  });

  const isSkydiving = smoothProgress > 0.76 && smoothProgress < 0.89;

  return (
    <group>
      {/* Winding Pink Scooter Road */}
      <mesh geometry={roadGeo} receiveShadow>
        <meshStandardMaterial color="#df8a84" roughness={0.85} />
      </mesh>
      <mesh geometry={leftEdgeGeo}>
        <meshBasicMaterial color="#ffe4df" />
      </mesh>
      <mesh geometry={rightEdgeGeo}>
        <meshBasicMaterial color="#ffe4df" />
      </mesh>

      {/* Luxembourg Golden Avenue Ground (z = -102 to -165) */}
      <mesh receiveShadow position={[0, -0.05, -133]}>
        <boxGeometry args={[84, 0.1, 64]} />
        <meshStandardMaterial color="#cf8a74" roughness={0.92} />
      </mesh>

      {/* Avenue Buildings */}
      <HaussmannBuilding position={[-11, 0, -110]} rotation={[0, Math.PI / 2, 0]} width={7} height={9.0} color="#df937b" />
      <HaussmannBuilding position={[-11, 0, -122]} rotation={[0, Math.PI / 2, 0]} width={7} height={9.6} color="#d68974" />
      <HaussmannBuilding position={[-11, 0, -134]} rotation={[0, Math.PI / 2, 0]} width={7} height={8.8} color="#e29880" />
      <HaussmannBuilding position={[11, 0, -110]} rotation={[0, -Math.PI / 2, 0]} width={7} height={9.4} color="#dc8d76" />
      <HaussmannBuilding position={[11, 0, -122]} rotation={[0, -Math.PI / 2, 0]} width={7} height={9.0} color="#e49b81" />
      <HaussmannBuilding position={[11, 0, -134]} rotation={[0, -Math.PI / 2, 0]} width={7} height={9.8} color="#d98973" />

      {/* Pine Trees, Wind Turbine & Distant Twin Cathedral Spires */}
      <PineTree position={[-5.2, 0, -124]} scale={1.15} />
      <PineTree position={[-4.5, 0, -138]} scale={1.25} />
      <PineTree position={[5.6, 0, -142]} scale={1.1} />
      <WindTurbine position={[-17, 0, -146]} />

      {/* Distant Twin Spires */}
      <group position={[18, 0, -145]}>
        <mesh position={[-1.4, 12, 0]}>
          <coneGeometry args={[0.85, 11, 4]} />
          <meshStandardMaterial color="#c47e72" />
        </mesh>
        <mesh position={[1.4, 12, 0]}>
          <coneGeometry args={[0.85, 11, 4]} />
          <meshStandardMaterial color="#c47e72" />
        </mesh>
      </group>

      {/* Golden Victory Monument (Ascent landmark) */}
      <GoldenVictoryMonument position={[0, 0, -154]} />

      {/* Billowing Pink & Peach Clouds for Project Gallery */}
      {peachClouds.map(([x, y, z, s], i) => (
        <CloudCluster key={i} position={[x, y, z]} scale={s} color="#f6c7c2" opacity={0.93} />
      ))}

      {/* White / Soft Peach Clouds for Skydiving Transition */}
      {skydiveClouds.map(([x, y, z, s], i) => (
        <CloudCluster key={i} position={[x, y, z]} scale={s} color="#ffffff" opacity={0.9} />
      ))}

      {/* Radiating Skydiving Wind Streaks */}
      {isSkydiving && (
        <group ref={streaksRef} position={[0, 18, -210]}>
          {[
            [-3.8, 0, 2],
            [3.8, 2, 2],
            [-5.2, -3, -2],
            [5.0, -1, -2],
            [-2.4, 4, -3],
            [2.8, -4, 3]
          ].map(([sx, sy, sz], i) => (
            <mesh key={i} position={[sx, sy, sz]}>
              <cylinderGeometry args={[0.025, 0.025, 4.8, 6]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.55} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
