import React, { useMemo } from 'react';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { CafeUmbrellaSet, LowPolyTree } from './ParisZone';

function createSkyCloudEquirectTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Blue sky upper half -> bright plaza lower half
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#2276c2');
  grad.addColorStop(0.45, '#5bb5ea');
  grad.addColorStop(0.52, '#d9eefc');
  grad.addColorStop(0.55, '#c7d8e8');
  grad.addColorStop(1.0, '#eef5fb');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Fluffy white clouds reflected crisply in Atomium chrome spheres
  const clouds = [
    [70, 82, 42],
    [102, 76, 36],
    [130, 88, 30],
    [220, 74, 48],
    [256, 68, 52],
    [295, 78, 40],
    [385, 84, 46],
    [422, 76, 42],
    [458, 88, 34]
  ];
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  clouds.forEach(([x, y, r]) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const ChromeAtomium: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const spherePositions = useMemo<[number, number, number][]>(
    () => [
      [0, 10.6, 0],
      [0, 19.0, 0],
      [0, 2.8, 0],
      [-5.9, 14.4, 2.2],
      [5.9, 14.4, 2.2],
      [0, 14.4, -5.9],
      [-5.9, 7.0, -2.2],
      [5.9, 7.0, -2.2],
      [0, 7.0, 5.9]
    ],
    []
  );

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
        <boxGeometry args={[8.4, 2.7, 4.6]} />
        <meshStandardMaterial color="#878e97" roughness={0.62} />
      </mesh>
      <mesh position={[0, 1.15, 5.55]}>
        <boxGeometry args={[2.1, 2.3, 0.18]} />
        <meshStandardMaterial color="#494e58" roughness={0.5} />
      </mesh>

      {/* 3 Diagonal Support Bipods */}
      {[-5.0, 5.0].map((lx, i) => (
        <mesh
          key={i}
          castShadow
          position={[lx * 0.9, 3.6, -1.6]}
          rotation={[0.18, 0, lx > 0 ? 0.16 : -0.16]}
        >
          <boxGeometry args={[0.95, 7.6, 0.95]} />
          <meshStandardMaterial color="#dde6ef" roughness={0.32} metalness={0.5} />
        </mesh>
      ))}

      {/* Connecting Tubes */}
      {tubes.map((t, i) => (
        <mesh key={i} position={t.mid} quaternion={t.quat} castShadow>
          <cylinderGeometry args={[0.38, 0.38, t.len, 14]} />
          <meshStandardMaterial color="#d2dce8" metalness={0.88} roughness={0.2} envMapIntensity={1.2} />
        </mesh>
      ))}

      {/* 9 Chrome Reflective Spheres */}
      {spherePositions.map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <sphereGeometry args={[2.0, 32, 32]} />
          <meshStandardMaterial
            color="#f0f7ff"
            metalness={0.96}
            roughness={0.05}
            envMapIntensity={1.6}
          />
        </mesh>
      ))}
    </group>
  );
};

const GetInTouchLetters: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const letters = 'GET IN TOUCH'.split('');
  const renderGlyph = (ch: string) => {
    const color = '#e4a7bf';
    switch (ch) {
      case 'G':
        return (
          <group>
            <mesh position={[-0.45, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0.82, 0]}><boxGeometry args={[1.22, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.82, 0]}><boxGeometry args={[1.22, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.42, -0.32, 0]}><boxGeometry args={[0.36, 0.88, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.2, 0.05, 0]}><boxGeometry args={[0.62, 0.32, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'E':
        return (
          <group>
            <mesh position={[-0.42, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.05, 0.82, 0]}><boxGeometry args={[1.12, 0.34, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0, 0]}><boxGeometry args={[0.96, 0.32, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.05, -0.82, 0]}><boxGeometry args={[1.12, 0.34, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'T':
        return (
          <group>
            <mesh position={[0, 0.82, 0]}><boxGeometry args={[1.28, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.05, 0]}><boxGeometry args={[0.4, 1.85, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'I':
        return <mesh><boxGeometry args={[0.42, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>;
      case 'N':
        return (
          <group>
            <mesh position={[-0.42, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.42, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0, 0]} rotation={[0, 0, -0.42]}><boxGeometry args={[0.34, 2.0, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'O':
        return (
          <group>
            <mesh position={[-0.44, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.44, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0.82, 0]}><boxGeometry args={[1.22, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.82, 0]}><boxGeometry args={[1.22, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'U':
        return (
          <group>
            <mesh position={[-0.44, 0.1, 0]}><boxGeometry args={[0.36, 1.78, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.44, 0.1, 0]}><boxGeometry args={[0.36, 1.78, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, -0.82, 0]}><boxGeometry args={[1.24, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'C':
        return (
          <group>
            <mesh position={[-0.44, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.04, 0.82, 0]}><boxGeometry args={[1.18, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.04, -0.82, 0]}><boxGeometry args={[1.18, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      case 'H':
        return (
          <group>
            <mesh position={[-0.44, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0.44, 0, 0]}><boxGeometry args={[0.36, 1.95, 0.48]} /><meshStandardMaterial color={color} /></mesh>
            <mesh position={[0, 0, 0]}><boxGeometry args={[1.12, 0.36, 0.48]} /><meshStandardMaterial color={color} /></mesh>
          </group>
        );
      default:
        return null;
    }
  };

  return (
    <group position={position}>
      {letters.map((ch, idx) => (
        <group key={idx} position={[(idx - (letters.length - 1) / 2) * 1.62, 0.98, 0]}>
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
  hasSpire?: boolean;
}> = ({ position, rotation = [0, 0, 0], color = '#9ab8d0', height = 7.6, hasSpire = false }) => (
  <group position={position} rotation={rotation}>
    <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
      <boxGeometry args={[4.6, height, 4.4]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
    <mesh castShadow position={[0, height + 0.72, 0]}>
      <boxGeometry args={[2.9, 1.44, 4.2]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
    <mesh castShadow position={[0, height + 1.68, 0]}>
      <boxGeometry args={[1.5, 0.9, 4.0]} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
    {hasSpire && (
      <mesh position={[0, height + 3.2, 0]}>
        <coneGeometry args={[0.6, 2.4, 4]} />
        <meshStandardMaterial color="#7b99b5" roughness={0.78} />
      </mesh>
    )}
    {[height * 0.3, height * 0.56, height * 0.8].map((wy, r) =>
      [-1.18, 0, 1.18].map((wx, c) => (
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
  const skyEnvTex = useMemo(() => createSkyCloudEquirectTexture(), []);

  // Curved continuous Grand-Place ring of Belgian stepped-gable buildings
  const plazaBuildings = useMemo(() => {
    const colors = ['#98b9d3', '#87a8c5', '#a6c2da', '#8fb1cd'];
    const items: {
      pos: [number, number, number];
      rotY: number;
      color: string;
      height: number;
      hasSpire: boolean;
    }[] = [];
    for (let i = -6; i <= 6; i++) {
      if (Math.abs(i) <= 1) continue; // Keep center open behind Atomium
      const angle = i * 0.21;
      const radius = 21.5;
      const x = Math.sin(angle) * radius;
      const z = -265 - Math.cos(angle) * 18;
      items.push({
        pos: [x, 0, z],
        rotY: -angle,
        color: colors[Math.abs(i) % colors.length],
        height: 7.0 + (Math.abs(i) % 3) * 0.8,
        hasSpire: Math.abs(i) === 3 || Math.abs(i) === 5
      });
    }
    return items;
  }, []);

  return (
    <group>
      {isContactZone && <Environment map={skyEnvTex} />}

      {/* Bright Daytime Plaza Ground */}
      <mesh receiveShadow position={[0, -0.05, -268]}>
        <boxGeometry args={[96, 0.1, 68]} />
        <meshStandardMaterial color="#e8eef4" roughness={0.9} />
      </mesh>
      {/* Glowing Sunlit White Pedestrian Walkway */}
      <mesh receiveShadow position={[0, 0.01, -252]}>
        <planeGeometry args={[10.5, 30]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.42}
          roughness={0.85}
        />
      </mesh>

      <ChromeAtomium position={[0, 0, -278]} />
      <GetInTouchLetters position={[0, 0.05, -273]} />

      {/* Continuous Curved Grand-Place Belgian Facades */}
      {plazaBuildings.map((b, idx) => (
        <BelgianGableBuilding
          key={idx}
          position={b.pos}
          rotation={[0, b.rotY, 0]}
          color={b.color}
          height={b.height}
          hasSpire={b.hasSpire}
        />
      ))}

      {/* Foreground side buildings framing left & right edges */}
      <BelgianGableBuilding position={[-18.5, 0, -262]} rotation={[0, 0.85, 0]} color="#9bbbd5" height={7.8} />
      <BelgianGableBuilding position={[18.5, 0, -262]} rotation={[0, -0.85, 0]} color="#9bbbd5" height={7.8} />

      <LowPolyTree position={[-9.5, 0, -267]} scale={0.85} />
      <LowPolyTree position={[-6.2, 0, -267.5]} scale={0.8} />
      <LowPolyTree position={[6.2, 0, -267.5]} scale={0.8} />
      <LowPolyTree position={[9.5, 0, -267]} scale={0.85} />

      <CafeUmbrellaSet position={[-8.2, 0, -265.2]} />
      <CafeUmbrellaSet position={[-6.4, 0, -265.6]} />
      <CafeUmbrellaSet position={[6.4, 0, -265.6]} />
      <CafeUmbrellaSet position={[8.2, 0, -265.2]} />

      <LowPolyParkedCar position={[7.4, 0.04, -257.5]} color="#8ba8be" />
    </group>
  );
};
