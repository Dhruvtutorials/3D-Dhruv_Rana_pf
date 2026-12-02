import React, { useMemo } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Shiny Chrome Atomium Monument (9 metallic spheres + connecting tubes + 3 structural legs + base pavilion)
 */
const ChromeAtomium: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  // Cube vertices rotated standing on one corner (classic Atomium orientation)
  const spherePositions = useMemo<[number, number, number][]>(
    () => [
      [0, 10.6, 0], // Center sphere
      [0, 18.8, 0], // Top peak sphere
      [0, 2.8, 0], // Bottom inner sphere
      [-5.8, 14.2, 2.2], // Upper-left front
      [5.8, 14.2, 2.2], // Upper-right front
      [0, 14.2, -5.8], // Upper back
      [-5.8, 7.0, -2.2], // Lower-left back
      [5.8, 7.0, -2.2], // Lower-right back
      [0, 7.0, 5.8] // Lower front
    ],
    []
  );

  // Connecting tube pairs (indices into spherePositions)
  const edges = useMemo<[number, number][]>(
    () => [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [0, 6],
      [0, 7],
      [0, 8],
      [1, 3],
      [1, 4],
      [1, 5],
      [3, 8],
      [4, 8],
      [3, 6],
      [4, 7],
      [5, 6],
      [5, 7],
      [2, 6],
      [2, 7],
      [2, 8]
    ],
    []
  );

  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  const tubes = useMemo(() => {
    return edges.map(([aIdx, bIdx]) => {
      const a = new THREE.Vector3(...spherePositions[aIdx]);
      const b = new THREE.Vector3(...spherePositions[bIdx]);
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dir = b.clone().sub(a);
      const len = dir.length();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.normalize());
      return { mid, len, quat };
    });
  }, [edges, spherePositions, up]);

  return (
    <group position={position}>
      {/* Central Entry Pavilion */}
      <mesh castShadow receiveShadow position={[0, 1.35, 3.2]}>
        <boxGeometry args={[8.2, 2.7, 4.6]} />
        <meshStandardMaterial color="#8d939c" roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.15, 5.55]}>
        <boxGeometry args={[2.1, 2.3, 0.18]} />
        <meshStandardMaterial color="#4c515a" roughness={0.5} />
      </mesh>

      {/* 3 Support Bipod Legs */}
      {[-4.8, 4.8].map((lx, i) => (
        <mesh key={i} castShadow position={[lx * 0.9, 3.6, -1.6]} rotation={[0.18, 0, lx > 0 ? 0.16 : -0.16]}>
          <boxGeometry args={[0.95, 7.6, 0.95]} />
          <meshStandardMaterial color="#dce4ee" roughness={0.35} metalness={0.45} />
        </mesh>
      ))}

      {/* Connecting Tubes */}
      {tubes.map((t, i) => (
        <mesh key={i} position={t.mid} quaternion={t.quat} castShadow>
          <cylinderGeometry args={[0.38, 0.38, t.len, 12]} />
          <meshStandardMaterial color="#d2dbe6" metalness={0.85} roughness={0.22} />
        </mesh>
      ))}

      {/* 9 Chrome Reflective Spheres */}
      {spherePositions.map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <sphereGeometry args={[1.95, 28, 28]} />
          <meshStandardMaterial
            color="#eef5fc"
            metalness={0.94}
            roughness={0.08}
            envMapIntensity={1.45}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Giant 3D Pastel-Pink "GET IN TOUCH" Standing Letters
 * Built procedurally from clean bevelled boxes so zero external font JSON files are required.
 */
const GetInTouchLetters: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const letters = 'GET IN TOUCH'.split('');
  const renderGlyph = (ch: string) => {
    const color = '#e4a7bf';
    switch (ch) {
      case 'G':
        return (
          <group>
            <mesh position={[-0.45, 0, 0]}><boxGeometry args={[0.35, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0.8, 0]}><boxGeometry args={[1.2, 0.35, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.8, 0]}><boxGeometry args={[1.2, 0.35, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.42, -0.32, 0]}><boxGeometry args={[0.35, 0.85, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.2, 0.05, 0]}><boxGeometry args={[0.6, 0.3, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'E':
        return (
          <group>
            <mesh position={[-0.42, 0, 0]}><boxGeometry args={[0.35, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.05, 0.8, 0]}><boxGeometry args={[1.1, 0.32, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0, 0]}><boxGeometry args={[0.95, 0.3, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.05, -0.8, 0]}><boxGeometry args={[1.1, 0.32, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'T':
        return (
          <group>
            <mesh position={[0, 0.8, 0]}><boxGeometry args={[1.25, 0.34, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.05, 0]}><boxGeometry args={[0.38, 1.8, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'I':
        return (
          <mesh><boxGeometry args={[0.4, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
        );
      case 'N':
        return (
          <group>
            <mesh position={[-0.42, 0, 0]}><boxGeometry args={[0.34, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.42, 0, 0]}><boxGeometry args={[0.34, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0, 0]} rotation={[0, 0, -0.42]}><boxGeometry args={[0.32, 1.95, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'O':
        return (
          <group>
            <mesh position={[-0.44, 0, 0]}><boxGeometry args={[0.34, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.44, 0, 0]}><boxGeometry args={[0.34, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0.8, 0]}><boxGeometry args={[1.2, 0.34, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.8, 0]}><boxGeometry args={[1.2, 0.34, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'U':
        return (
          <group>
            <mesh position={[-0.44, 0.1, 0]}><boxGeometry args={[0.34, 1.75, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.44, 0.1, 0]}><boxGeometry args={[0.34, 1.75, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.8, 0]}><boxGeometry args={[1.22, 0.34, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'C':
        return (
          <group>
            <mesh position={[-0.44, 0, 0]}><boxGeometry args={[0.34, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.04, 0.8, 0]}><boxGeometry args={[1.15, 0.34, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.04, -0.8, 0]}><boxGeometry args={[1.15, 0.34, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'H':
        return (
          <group>
            <mesh position={[-0.44, 0, 0]}><boxGeometry args={[0.34, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.44, 0, 0]}><boxGeometry args={[0.34, 1.9, 0.45]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0, 0]}><boxGeometry args={[1.1, 0.34, 0.45]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      default:
        return null;
    }
  };

  return (
    <group position={position}>
      {letters.map((ch, idx) => (
        <group key={idx} position={[(idx - (letters.length - 1) / 2) * 1.55, 0.95, 0]}>
          {renderGlyph(ch)}
        </group>
      ))}
    </group>
  );
};

const BelgianGableBuilding: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  height?: number;
}> = ({ position, rotation = [0, 0, 0], color = '#9ab8d0', height = 7.4 }) => (
  <group position={position} rotation={rotation}>
    <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
      <boxGeometry args={[4.4, height, 4.4]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
    {/* Stepped Flemish gable */}
    <mesh castShadow position={[0, height + 0.7, 0]}>
      <boxGeometry args={[2.8, 1.4, 4.2]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
    <mesh castShadow position={[0, height + 1.65, 0]}>
      <boxGeometry args={[1.4, 0.85, 4.0]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
    {/* Windows */}
    {[height * 0.32, height * 0.65].map((wy, r) =>
      [-1.1, 0, 1.1].map((wx, c) => (
        <mesh key={`${r}-${c}`} position={[wx, wy, 2.24]}>
          <boxGeometry args={[0.62, 1.15, 0.06]} />
          <meshStandardMaterial color="#67839b" />
        </mesh>
      ))
    )}
  </group>
);

const LowPolyParkedCar: React.FC<{ position: [number, number, number]; color?: string }> = ({
  position,
  color = '#87a8bf'
}) => (
  <group position={position} rotation={[0, -Math.PI / 2, 0]}>
    <mesh castShadow position={[0, 0.45, 0]}>
      <boxGeometry args={[1.8, 0.65, 3.6]} />
      <meshStandardMaterial color={color} roughness={0.55} />
    </mesh>
    <mesh castShadow position={[0, 0.98, -0.2]}>
      <boxGeometry args={[1.55, 0.55, 1.9]} />
      <meshStandardMaterial color="#b4cedf" roughness={0.4} />
    </mesh>
    {[
      [-0.85, 0.25, 1.1],
      [0.85, 0.25, 1.1],
      [-0.85, 0.25, -1.1],
      [0.85, 0.25, -1.1]
    ].map(([wx, wy, wz], i) => (
      <mesh key={i} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.2, 12]} />
        <meshStandardMaterial color="#2a2d33" />
      </mesh>
    ))}
  </group>
);

export const BrusselsContactZone: React.FC<{ smoothProgress: number }> = ({ smoothProgress }) => {
  const isContactZone = smoothProgress > 0.84;

  return (
    <group>
      {/* Procedural Sky Reflection Map for Chrome Atomium */}
      {isContactZone && (
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.2} color="#3a9ce6" scale={[30, 14, 1]} position={[0, 16, 0]} rotation={[Math.PI / 2, 0, 0]} />
          <Lightformer form="circle" intensity={3.5} color="#ffffff" scale={10} position={[-12, 10, -10]} />
          <Lightformer form="circle" intensity={3.0} color="#ffffff" scale={12} position={[12, 9, -8]} />
          <Lightformer form="rect" intensity={1.1} color="#dce9f5" scale={[40, 20, 1]} position={[0, -6, 0]} rotation={[-Math.PI / 2, 0, 0]} />
        </Environment>
      )}

      {/* Bright Daytime Plaza Ground */}
      <mesh receiveShadow position={[0, -0.05, -268]}>
        <boxGeometry args={[92, 0.1, 66]} />
        <meshStandardMaterial color="#e8eef4" roughness={0.9} />
      </mesh>
      {/* Sunlit White Pedestrian Walkway */}
      <mesh receiveShadow position={[0, 0.01, -252]}>
        <planeGeometry args={[10.5, 28]} />
        <meshStandardMaterial color="#ffffff" emissive="#e9f4ff" emissiveIntensity={0.25} roughness={0.85} />
      </mesh>

      {/* Chrome Atomium Centerpiece */}
      <ChromeAtomium position={[0, 0, -278]} />

      {/* Giant 3D Pink GET IN TOUCH Letters */}
      <GetInTouchLetters position={[0, 0.05, -273]} />

      {/* Pastel-Blue Belgian Stepped-Gable Buildings */}
      <BelgianGableBuilding position={[-15.5, 0, -268]} rotation={[0, 0.45, 0]} color="#9abbd5" height={8.0} />
      <BelgianGableBuilding position={[-19.5, 0, -274]} rotation={[0, 0.2, 0]} color="#88aac7" height={7.2} />
      <BelgianGableBuilding position={[-12.5, 0, -280]} rotation={[0, 0.15, 0]} color="#a9c5dc" height={7.6} />

      <BelgianGableBuilding position={[15.5, 0, -268]} rotation={[0, -0.45, 0]} color="#9abbd5" height={8.0} />
      <BelgianGableBuilding position={[19.5, 0, -274]} rotation={[0, -0.2, 0]} color="#89abc7" height={7.4} />
      <BelgianGableBuilding position={[12.5, 0, -280]} rotation={[0, -0.15, 0]} color="#a8c4db" height={7.8} />

      {/* Plaza Trees, Pink Cafe Umbrellas & Low-Poly Parked Car */}
      {[-8.5, -5.8, 5.8, 8.5].map((tx, i) => (
        <group key={i} position={[tx, 0, -267]}>
          <mesh castShadow position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.07, 0.1, 1.8, 7]} />
            <meshStandardMaterial color="#7d7276" />
          </mesh>
          <mesh castShadow position={[0, 2.0, 0]}>
            <dodecahedronGeometry args={[0.78, 1]} />
            <meshStandardMaterial color="#9ec182" flatShading />
          </mesh>
        </group>
      ))}

      {/* Pink Cafe Umbrellas */}
      {[
        [-8.2, -265.2],
        [-6.6, -265.2],
        [6.6, -265.2],
        [8.2, -265.2]
      ].map(([ux, uz], i) => (
        <group key={i} position={[ux, 0, uz]}>
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 1.5, 6]} />
            <meshStandardMaterial color="#d2c3cd" />
          </mesh>
          <mesh position={[0, 1.45, 0]}>
            <coneGeometry args={[0.8, 0.36, 8]} />
            <meshStandardMaterial color="#e6a1bc" />
          </mesh>
        </group>
      ))}

      {/* Parked Car on the right foreground */}
      <LowPolyParkedCar position={[7.4, 0.04, -257.5]} color="#8ba8be" />
    </group>
  );
};
