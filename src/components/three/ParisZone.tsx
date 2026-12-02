import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const WATER_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const WATER_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv * vec2(22.0, 14.0);
    float n1 = noise(uv + vec2(uTime * 0.22, uTime * 0.12));
    float n2 = noise(uv * 2.3 - vec2(uTime * 0.16, uTime * 0.28));
    float wave = (n1 + n2) * 0.5;

    vec3 deepWater = vec3(0.11, 0.31, 0.5);
    vec3 midWater = vec3(0.21, 0.45, 0.66);
    vec3 sunsetGlint = vec3(0.96, 0.74, 0.67);

    vec3 col = mix(deepWater, midWater, smoothstep(0.28, 0.75, wave));
    float shimmer = smoothstep(0.66, 0.88, wave);
    col = mix(col, sunsetGlint, shimmer * 0.45);

    gl_FragColor = vec4(col, 0.97);
  }
`;

/**
 * Detailed matte-pastel Parisian Haussmann building with dormer roof windows,
 * cornice ledge, recessed arched windows, and shopfront awning.
 */
export const HaussmannBuilding: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  depth?: number;
  color?: string;
  roofColor?: string;
}> = ({
  position,
  rotation = [0, 0, 0],
  width = 5.6,
  height = 8.6,
  depth = 5.2,
  color = '#cf9693',
  roofColor = '#b47c7e'
}) => {
  const windowRows = [height * 0.34, height * 0.58, height * 0.81];
  const windowCols = [-width * 0.28, 0, width * 0.28];

  return (
    <group position={position} rotation={rotation}>
      {/* Main facade block */}
      <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      {/* Cornice trim */}
      <mesh position={[0, height + 0.08, 0]}>
        <boxGeometry args={[width + 0.25, 0.22, depth + 0.25]} />
        <meshStandardMaterial color="#dfb0aa" roughness={0.85} />
      </mesh>
      {/* Mansard pitched roof */}
      <mesh castShadow receiveShadow position={[0, height + 1.15, 0]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[width * 0.44, width * 0.73, 2.2, 4]} />
        <meshStandardMaterial color={roofColor} roughness={0.85} />
      </mesh>
      {/* Roof dormer gables */}
      {[-width * 0.24, width * 0.24].map((dx, i) => (
        <mesh key={i} castShadow position={[dx, height + 0.9, depth * 0.36]}>
          <boxGeometry args={[0.85, 0.95, 0.65]} />
          <meshStandardMaterial color={color} roughness={0.84} />
        </mesh>
      ))}
      {/* Chimney */}
      <mesh castShadow position={[width * 0.22, height + 2.2, -depth * 0.12]}>
        <boxGeometry args={[0.58, 1.45, 0.58]} />
        <meshStandardMaterial color={color} roughness={0.88} />
      </mesh>
      {/* Recessed windows + sill */}
      {windowRows.map((wy, rIdx) =>
        windowCols.map((wx, cIdx) => (
          <group key={`${rIdx}-${cIdx}`} position={[wx, wy, depth / 2 + 0.03]}>
            <mesh>
              <boxGeometry args={[0.78, 1.28, 0.08]} />
              <meshStandardMaterial color="#87555b" roughness={0.82} />
            </mesh>
            <mesh position={[0, -0.68, 0.05]}>
              <boxGeometry args={[0.92, 0.1, 0.12]} />
              <meshStandardMaterial color="#e0b5af" roughness={0.8} />
            </mesh>
          </group>
        ))
      )}
      {/* Ground floor arched doorway & awning */}
      <mesh position={[0, 1.0, depth / 2 + 0.03]}>
        <boxGeometry args={[1.3, 2.0, 0.08]} />
        <meshStandardMaterial color="#7d4f55" roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 2.15, depth / 2 + 0.45]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[width * 0.92, 0.14, 0.92]} />
        <meshStandardMaterial color={roofColor} roughness={0.82} />
      </mesh>
    </group>
  );
};

export const LowPolyTree: React.FC<{
  position: [number, number, number];
  scale?: number;
  foliageColor?: string;
}> = ({ position, scale = 1, foliageColor = '#a3b37d' }) => (
  <group position={position} scale={scale}>
    <mesh castShadow position={[0, 1.15, 0]}>
      <cylinderGeometry args={[0.08, 0.13, 2.3, 7]} />
      <meshStandardMaterial color="#96848a" roughness={0.9} />
    </mesh>
    <mesh castShadow position={[0, 2.6, 0]}>
      <dodecahedronGeometry args={[1.05, 1]} />
      <meshStandardMaterial color={foliageColor} roughness={0.88} flatShading />
    </mesh>
    <mesh castShadow position={[0.42, 2.3, 0.22]}>
      <dodecahedronGeometry args={[0.68, 1]} />
      <meshStandardMaterial color="#b7c288" roughness={0.88} flatShading />
    </mesh>
    <mesh castShadow position={[-0.38, 2.35, -0.18]}>
      <dodecahedronGeometry args={[0.62, 1]} />
      <meshStandardMaterial color="#95a66f" roughness={0.88} flatShading />
    </mesh>
  </group>
);

export const CafeUmbrellaSet: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const stripeTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#e38ca1' : '#f9edf1';
      ctx.fillRect(i * 16, 0, 16, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }, []);

  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 1.9, 8]} />
        <meshStandardMaterial color="#d8c3c8" />
      </mesh>
      <mesh castShadow position={[0, 1.9, 0]}>
        <coneGeometry args={[1.08, 0.48, 12]} />
        <meshStandardMaterial map={stripeTex} roughness={0.72} />
      </mesh>
      <mesh castShadow position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.06, 12]} />
        <meshStandardMaterial color="#f5e3ea" />
      </mesh>
      {[-0.62, 0.62].map((cx, i) => (
        <mesh key={i} castShadow position={[cx, 0.28, 0]}>
          <boxGeometry args={[0.25, 0.42, 0.25]} />
          <meshStandardMaterial color="#df8a9e" />
        </mesh>
      ))}
    </group>
  );
};

const StreetLamp: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh castShadow position={[0, 0.35, 0]}>
      <boxGeometry args={[0.52, 0.7, 0.52]} />
      <meshStandardMaterial color="#d4b5b4" roughness={0.8} />
    </mesh>
    <mesh castShadow position={[0, 1.55, 0]}>
      <cylinderGeometry args={[0.09, 0.16, 1.9, 8]} />
      <meshStandardMaterial color="#bca1a5" roughness={0.72} />
    </mesh>
    <mesh position={[0, 2.75, 0]}>
      <cylinderGeometry args={[0.34, 0.2, 0.52, 4]} />
      <meshStandardMaterial color="#ffe5c2" emissive="#ffb988" emissiveIntensity={0.45} />
    </mesh>
    <mesh castShadow position={[0, 3.12, 0]}>
      <coneGeometry args={[0.42, 0.26, 4]} />
      <meshStandardMaterial color="#9c7e86" />
    </mesh>
  </group>
);

/**
 * Helper beam between two 3D points for genuine open Eiffel Tower lattice trusses.
 */
const LatticeStrut: React.FC<{
  a: [number, number, number];
  b: [number, number, number];
  radius?: number;
  color?: string;
}> = ({ a, b, radius = 0.12, color = '#ab7374' }) => {
  const { pos, len, quat } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const mid = va.clone().add(vb).multiplyScalar(0.5);
    const dir = vb.clone().sub(va);
    const length = dir.length();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.normalize()
    );
    return { pos: mid, len: length, quat: quaternion };
  }, [a, b]);

  return (
    <mesh position={pos} quaternion={quat} castShadow>
      <cylinderGeometry args={[radius, radius, len, 6]} />
      <meshStandardMaterial color={color} roughness={0.76} />
    </mesh>
  );
};

/**
 * Open iron lattice Eiffel Tower — sky, sunset, and Ferris Wheel are visible right through the trusses!
 */
export const EiffelTower: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const ironColor = '#aa7274';
  const deckColor = '#935e63';

  // Build open corner leg curves from ground (r=5.2) -> deck1 (r=3.1) -> deck2 (r=1.85) -> top (r=0.45)
  const tiers = useMemo(
    () => [
      { y0: 0, y1: 7.8, r0: 5.2, r1: 3.1, segs: 3 },
      { y0: 8.4, y1: 15.6, r0: 2.95, r1: 1.8, segs: 3 },
      { y0: 16.2, y1: 31.5, r0: 1.65, r1: 0.46, segs: 5 }
    ],
    []
  );

  const struts = useMemo(() => {
    const list: { a: [number, number, number]; b: [number, number, number]; r: number }[] = [];
    const signs: [number, number][] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1]
    ];

    tiers.forEach((tier, tIdx) => {
      for (let s = 0; s < tier.segs; s++) {
        const f0 = s / tier.segs;
        const f1 = (s + 1) / tier.segs;
        const y0 = THREE.MathUtils.lerp(tier.y0, tier.y1, f0);
        const y1 = THREE.MathUtils.lerp(tier.y0, tier.y1, f1);
        const r0 = THREE.MathUtils.lerp(tier.r0, tier.r1, f0);
        const r1 = THREE.MathUtils.lerp(tier.r0, tier.r1, f1);

        // 4 corner chords
        for (let c = 0; c < 4; c++) {
          const [sx, sz] = signs[c];
          list.push({
            a: [sx * r0, y0, sz * r0],
            b: [sx * r1, y1, sz * r1],
            r: tIdx === 0 ? 0.28 : tIdx === 1 ? 0.2 : 0.14
          });

          // Horizontal ring & diagonal X-bracing on each face (skip lower base opening on seg 0-1 for arch!)
          const next = (c + 1) % 4;
          const [nx, nz] = signs[next];
          if (!(tIdx === 0 && s < 2)) {
            list.push({
              a: [sx * r0, y0, sz * r0],
              b: [nx * r1, y1, nz * r1],
              r: 0.085
            });
            list.push({
              a: [nx * r0, y0, nz * r0],
              b: [sx * r1, y1, sz * r1],
              r: 0.085
            });
          }
          if (!(tIdx === 0 && s === 0)) {
            list.push({
              a: [sx * r1, y1, sz * r1],
              b: [nx * r1, y1, nz * r1],
              r: 0.095
            });
          }
        }
      }
    });
    return list;
  }, [tiers]);

  return (
    <group position={position}>
      {/* 4 Stone Masonry Base Piers */}
      {[
        [-5.2, -5.2],
        [5.2, -5.2],
        [-5.2, 5.2],
        [5.2, 5.2]
      ].map(([px, pz], idx) => (
        <mesh key={idx} castShadow receiveShadow position={[px, 0.8, pz]}>
          <boxGeometry args={[2.1, 1.6, 2.1]} />
          <meshStandardMaterial color="#ca9392" roughness={0.84} />
        </mesh>
      ))}

      {/* Lower Open Base Arches on all 4 sides */}
      {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((rot, idx) => (
        <group key={idx} rotation={[0, rot, 0]}>
          <mesh position={[0, 3.8, 3.9]} rotation={[0.15, 0, 0]} castShadow>
            <torusGeometry args={[2.8, 0.24, 6, 20, Math.PI]} />
            <meshStandardMaterial color={ironColor} roughness={0.78} />
          </mesh>
        </group>
      ))}

      {/* Open Lattice Trusses */}
      {struts.map((st, i) => (
        <LatticeStrut key={i} a={st.a} b={st.b} radius={st.r} color={ironColor} />
      ))}

      {/* 1st & 2nd Observation Decks */}
      <mesh castShadow position={[0, 8.1, 0]}>
        <boxGeometry args={[6.8, 0.85, 6.8]} />
        <meshStandardMaterial color={deckColor} roughness={0.76} />
      </mesh>
      <mesh castShadow position={[0, 15.9, 0]}>
        <boxGeometry args={[4.1, 0.72, 4.1]} />
        <meshStandardMaterial color={deckColor} roughness={0.76} />
      </mesh>
      {/* Top Lantern & Spire */}
      <mesh castShadow position={[0, 32.0, 0]}>
        <boxGeometry args={[1.15, 0.75, 1.15]} />
        <meshStandardMaterial color={deckColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, 34.4, 0]}>
        <cylinderGeometry args={[0.05, 0.28, 4.5, 8]} />
        <meshStandardMaterial color="#d4a09e" roughness={0.6} />
      </mesh>
    </group>
  );
};

const FerrisWheel: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const wheelRef = useRef<THREE.Group>(null);
  const spokeAngles = useMemo(() => Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2), []);

  useFrame((_, delta) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group position={position}>
      <mesh castShadow position={[-2.4, 4.5, 0]} rotation={[0, 0, -0.26]}>
        <cylinderGeometry args={[0.2, 0.28, 9.6, 8]} />
        <meshStandardMaterial color="#d6c5d1" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[2.4, 4.5, 0]} rotation={[0, 0, 0.26]}>
        <cylinderGeometry args={[0.2, 0.28, 9.6, 8]} />
        <meshStandardMaterial color="#d6c5d1" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 1.0, 0.2]}>
        <boxGeometry args={[3.4, 2.0, 2.0]} />
        <meshStandardMaterial color="#cc8a8b" roughness={0.82} />
      </mesh>

      <group ref={wheelRef} position={[0, 8.6, 0]}>
        <mesh>
          <torusGeometry args={[6.4, 0.15, 8, 40]} />
          <meshStandardMaterial color="#c89da4" roughness={0.65} />
        </mesh>
        <mesh>
          <torusGeometry args={[4.6, 0.1, 8, 36]} />
          <meshStandardMaterial color="#c89da4" roughness={0.65} />
        </mesh>
        {spokeAngles.map((ang, i) => (
          <group key={i} rotation={[0, 0, ang]}>
            <mesh position={[0, 3.2, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 6.4, 6]} />
              <meshStandardMaterial color="#e0bec5" />
            </mesh>
            <mesh position={[0, 6.4, 0]}>
              <boxGeometry args={[0.52, 0.7, 0.52]} />
              <meshStandardMaterial color="#f5e6ed" roughness={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

/**
 * Multi-arch stone bridge spanning the Seine with real open semicircular arches.
 */
const MultiArchBridge: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const pierXs = [-16, -9.6, -3.2, 3.2, 9.6, 16];
  const archCenters = [-12.8, -6.4, 0, 6.4, 12.8];

  return (
    <group position={position}>
      {/* Upper road deck & parapet */}
      <mesh castShadow receiveShadow position={[0, 2.15, 0]}>
        <boxGeometry args={[44, 0.65, 4.4]} />
        <meshStandardMaterial color="#caa6af" roughness={0.85} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 2.7, 2.02]}>
        <boxGeometry args={[44, 0.55, 0.36]} />
        <meshStandardMaterial color="#dbc0c7" roughness={0.82} />
      </mesh>
      {/* Stone piers */}
      {pierXs.map((bx, i) => (
        <mesh key={i} castShadow receiveShadow position={[bx, 0.6, 0]}>
          <boxGeometry args={[1.4, 2.6, 4.2]} />
          <meshStandardMaterial color="#b9939e" roughness={0.88} />
        </mesh>
      ))}
      {/* Semicircular arch rings */}
      {archCenters.map((ax, i) => (
        <mesh key={i} position={[ax, 0.75, 0]} castShadow>
          <torusGeometry args={[2.5, 0.52, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#c49fa9" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
};

export const ParisZone: React.FC = () => {
  const waterMatRef = useRef<THREE.ShaderMaterial>(null);
  const waterUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  // Curved foreground embankment parapet blocks matching step_6_media_0.png
  const quaySegments = useMemo(() => {
    const items: { x: number; z: number; rotY: number }[] = [];
    for (let i = -8; i <= 8; i++) {
      const ang = i * 0.11;
      const x = Math.sin(ang) * 18;
      const z = -10.5 + Math.cos(ang) * 8.2;
      items.push({ x, z, rotY: ang });
    }
    return items;
  }, []);

  useFrame(({ clock }) => {
    if (waterMatRef.current) {
      waterMatRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <group>
      {/* Seine River */}
      <mesh position={[0, -0.35, -13]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[76, 36]} />
        <shaderMaterial
          ref={waterMatRef}
          vertexShader={WATER_VERT}
          fragmentShader={WATER_FRAG}
          uniforms={waterUniforms}
          transparent
        />
      </mesh>

      {/* Foreground Stone Embankment Promenade */}
      <mesh receiveShadow position={[0, -0.15, 2.4]}>
        <boxGeometry args={[46, 0.5, 13.5]} />
        <meshStandardMaterial color="#c9a5ad" roughness={0.88} />
      </mesh>
      {/* Curved Embankment Parapet Wall */}
      {quaySegments.map((seg, i) => (
        <group key={i} position={[seg.x, 0.52, seg.z]} rotation={[0, seg.rotY, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.4, 1.05, 0.65]} />
            <meshStandardMaterial color="#d2b4be" roughness={0.84} />
          </mesh>
          {i % 2 === 0 && (
            <mesh position={[0, -0.18, 0.36]}>
              <boxGeometry args={[0.9, 0.32, 0.12]} />
              <meshStandardMaterial color="#ba99a5" roughness={0.86} />
            </mesh>
          )}
        </group>
      ))}
      <StreetLamp position={[4.1, 0.05, -2.0]} />
      <StreetLamp position={[-5.2, 0.05, -2.8]} />
      <StreetLamp position={[-10.8, 0.05, -1.3]} />

      {/* Multi-Arch Stone Bridge */}
      <MultiArchBridge position={[0, 0, -24]} />

      {/* Paris Avenue Ground Platform (z = -28 to -102) */}
      <mesh receiveShadow position={[0, -0.05, -65]}>
        <boxGeometry args={[84, 0.1, 76]} />
        <meshStandardMaterial color="#c98e92" roughness={0.92} />
      </mesh>

      {/* Open-Lattice Eiffel Tower & Rotating Ferris Wheel */}
      <EiffelTower position={[-4.5, 0, -54]} />
      <FerrisWheel position={[6.6, 0, -64]} />

      {/* Trees flanking Eiffel Square & Riverbank */}
      <LowPolyTree position={[-8.8, 0, -45]} scale={1.0} />
      <LowPolyTree position={[8.6, 0, -46]} scale={0.95} />
      <LowPolyTree position={[-2.2, 0, -29.5]} scale={0.75} />
      <LowPolyTree position={[4.8, 0, -29.5]} scale={0.75} />

      {/* Haussmann Buildings framing Riverbank & Eiffel Square */}
      <HaussmannBuilding position={[-16.5, 0, -35]} width={7} height={9.2} color="#cf9190" />
      <HaussmannBuilding position={[-16.5, 0, -45]} width={7} height={8.5} color="#d99f98" />
      <HaussmannBuilding position={[-16.5, 0, -55]} width={7} height={9.6} color="#c7898b" />
      <HaussmannBuilding position={[16.0, 0, -34]} width={7} height={8.8} color="#d69c96" />
      <HaussmannBuilding position={[16.0, 0, -44]} width={7} height={9.4} color="#c68a8e" />
      <HaussmannBuilding position={[16.0, 0, -54]} width={7} height={8.4} color="#dc9f97" />

      {/* Cafe Square & Street Corridor (z = -70 to -98) */}
      <HaussmannBuilding position={[-10.5, 0, -76]} rotation={[0, Math.PI / 2, 0]} width={7.2} height={9.2} color="#de9487" />
      <HaussmannBuilding position={[-10.5, 0, -86]} rotation={[0, Math.PI / 2, 0]} width={7.2} height={10.2} color="#e59d8d" />
      <HaussmannBuilding position={[10.5, 0, -76]} rotation={[0, -Math.PI / 2, 0]} width={7.2} height={9.4} color="#df9689" />
      <HaussmannBuilding position={[10.5, 0, -86]} rotation={[0, -Math.PI / 2, 0]} width={7.2} height={9.8} color="#d78c82" />

      {/* Arched Skyway Bridge with Black Silhouette Cat perched on top (z = -95) */}
      <group position={[0, 0, -95]}>
        <HaussmannBuilding position={[-6.8, 0, 0]} width={6.8} height={10.4} color="#e49b8c" />
        <HaussmannBuilding position={[7.6, 0, 0]} width={6.8} height={9.8} color="#de9488" />
        <mesh position={[0.4, 5.2, 0]} castShadow>
          <torusGeometry args={[3.4, 0.7, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#dc9387" roughness={0.85} />
        </mesh>
        {/* Perched black cat silhouette */}
        <group position={[0.5, 8.72, 0.15]} rotation={[0, 0.45, 0]}>
          <mesh>
            <capsuleGeometry args={[0.13, 0.22, 6, 8]} />
            <meshStandardMaterial color="#2a2429" />
          </mesh>
          <mesh position={[0, 0.26, 0.12]}>
            <sphereGeometry args={[0.12, 10, 10]} />
            <meshStandardMaterial color="#2a2429" />
          </mesh>
          <mesh position={[0, 0.14, -0.26]} rotation={[0.9, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.4, 6]} />
            <meshStandardMaterial color="#2a2429" />
          </mesh>
        </group>
      </group>

      {/* Parisian Trees & Striped Cafe Umbrellas */}
      <LowPolyTree position={[-4.8, 0, -78]} />
      <LowPolyTree position={[4.8, 0, -78]} />
      <LowPolyTree position={[-5.2, 0, -88]} scale={1.1} />
      <LowPolyTree position={[5.6, 0, -89]} scale={1.05} />
      <CafeUmbrellaSet position={[4.4, 0, -83]} />
      <CafeUmbrellaSet position={[6.5, 0, -85]} />
      <CafeUmbrellaSet position={[5.2, 0, -91]} />
    </group>
  );
};
