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
    vec2 uv = vUv * vec2(26.0, 16.0);
    float n1 = noise(uv + vec2(uTime * 0.22, uTime * 0.12));
    float n2 = noise(uv * 2.5 - vec2(uTime * 0.16, uTime * 0.28));
    float wave = (n1 + n2) * 0.5;

    // Reference deep teal-blue river reflecting sunset pink/gold patches
    vec3 deepWater = vec3(0.11, 0.31, 0.51);
    vec3 midWater = vec3(0.22, 0.47, 0.68);
    vec3 sunsetPatch = vec3(0.92, 0.72, 0.68);

    vec3 col = mix(deepWater, midWater, smoothstep(0.25, 0.72, wave));
    float shimmer = smoothstep(0.62, 0.88, wave);
    col = mix(col, sunsetPatch, shimmer * 0.52);

    gl_FragColor = vec4(col, 0.98);
  }
`;

/**
 * Rich matte-pastel Parisian Haussmann building with balcony cornices,
 * arched window recesses, roof dormers, and warm chimneys.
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
  width = 5.8,
  height = 8.8,
  depth = 5.4,
  color = '#cf9693',
  roofColor = '#b47c7e'
}) => {
  const windowRows = [height * 0.34, height * 0.58, height * 0.8];
  const windowCols = [-width * 0.29, 0, width * 0.29];

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      {/* Stone balcony band */}
      <mesh position={[0, height * 0.46, depth / 2 + 0.08]}>
        <boxGeometry args={[width + 0.12, 0.18, 0.22]} />
        <meshStandardMaterial color="#e0b5b0" roughness={0.84} />
      </mesh>
      {/* Upper cornice trim */}
      <mesh position={[0, height + 0.09, 0]}>
        <boxGeometry args={[width + 0.26, 0.24, depth + 0.26]} />
        <meshStandardMaterial color="#e0b5b0" roughness={0.84} />
      </mesh>
      {/* Mansard pitched roof */}
      <mesh castShadow receiveShadow position={[0, height + 1.2, 0]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[width * 0.44, width * 0.73, 2.3, 4]} />
        <meshStandardMaterial color={roofColor} roughness={0.85} />
      </mesh>
      {/* Roof dormer windows */}
      {[-width * 0.24, 0, width * 0.24].map((dx, i) => (
        <mesh key={i} castShadow position={[dx, height + 0.92, depth * 0.35]}>
          <boxGeometry args={[0.78, 0.96, 0.65]} />
          <meshStandardMaterial color={color} roughness={0.84} />
        </mesh>
      ))}
      {/* Chimneys */}
      <mesh castShadow position={[width * 0.22, height + 2.25, -depth * 0.12]}>
        <boxGeometry args={[0.58, 1.5, 0.58]} />
        <meshStandardMaterial color={color} roughness={0.88} />
      </mesh>
      {/* Recessed windows + sill */}
      {windowRows.map((wy, rIdx) =>
        windowCols.map((wx, cIdx) => (
          <group key={`${rIdx}-${cIdx}`} position={[wx, wy, depth / 2 + 0.03]}>
            <mesh>
              <boxGeometry args={[0.8, 1.32, 0.08]} />
              <meshStandardMaterial color="#835258" roughness={0.82} />
            </mesh>
            <mesh position={[0, -0.7, 0.05]}>
              <boxGeometry args={[0.94, 0.1, 0.12]} />
              <meshStandardMaterial color="#e0b5af" roughness={0.8} />
            </mesh>
          </group>
        ))
      )}
      {/* Ground floor shopfront & awning */}
      <mesh position={[0, 1.05, depth / 2 + 0.03]}>
        <boxGeometry args={[1.45, 2.1, 0.08]} />
        <meshStandardMaterial color="#7b4d53" roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, 2.2, depth / 2 + 0.45]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[width * 0.92, 0.14, 0.94]} />
        <meshStandardMaterial color={roofColor} roughness={0.82} />
      </mesh>
    </group>
  );
};

/**
 * Multi-cluster leafy low-poly tree matching step_12_shot_2.png
 */
export const LowPolyTree: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  const leafClusters = useMemo<[number, number, number, number, string][]>(
    () => [
      [0, 2.75, 0, 0.72, '#a7b87d'],
      [-0.5, 2.45, 0.25, 0.55, '#95a76d'],
      [0.52, 2.48, -0.18, 0.56, '#bac88d'],
      [0.18, 3.18, 0.24, 0.5, '#c1ce95'],
      [-0.25, 2.95, -0.35, 0.48, '#8d9f66'],
      [0.35, 2.25, 0.42, 0.46, '#a0b278']
    ],
    []
  );

  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.075, 0.13, 2.4, 7]} />
        <meshStandardMaterial color="#a69ba0" roughness={0.88} />
      </mesh>
      {leafClusters.map(([x, y, z, r, col], idx) => (
        <mesh key={idx} castShadow position={[x, y, z]} rotation={[idx, idx * 0.7, 0]}>
          <icosahedronGeometry args={[r, 0]} />
          <meshStandardMaterial color={col} roughness={0.88} flatShading />
        </mesh>
      ))}
    </group>
  );
};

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
    <mesh castShadow position={[0, 0.4, 0]}>
      <boxGeometry args={[0.56, 0.8, 0.56]} />
      <meshStandardMaterial color="#d4b5b4" roughness={0.8} />
    </mesh>
    <mesh castShadow position={[0, 1.65, 0]}>
      <cylinderGeometry args={[0.09, 0.17, 1.95, 8]} />
      <meshStandardMaterial color="#bca1a5" roughness={0.72} />
    </mesh>
    <mesh position={[0, 2.85, 0]}>
      <cylinderGeometry args={[0.35, 0.2, 0.54, 4]} />
      <meshStandardMaterial color="#fff1d8" emissive="#ffc798" emissiveIntensity={0.65} />
    </mesh>
    <mesh castShadow position={[0, 3.22, 0]}>
      <coneGeometry args={[0.44, 0.28, 4]} />
      <meshStandardMaterial color="#9c7e86" />
    </mesh>
  </group>
);

const GirderBeam: React.FC<{
  a: [number, number, number];
  b: [number, number, number];
  thickness?: number;
  color?: string;
}> = ({ a, b, thickness = 0.22, color = '#ab7374' }) => {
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
      <boxGeometry args={[thickness, len, thickness]} />
      <meshStandardMaterial color={color} roughness={0.76} />
    </mesh>
  );
};

/**
 * Curved parabolic Eiffel Tower with genuine monumental box-girder lattice legs
 * and sweeping arches matching step_6_media_0.png & step_10_media_0.png.
 */
export const EiffelTower: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const ironColor = '#a77072';
  const deckColor = '#8f5a60';

  const struts = useMemo(() => {
    const list: { a: [number, number, number]; b: [number, number, number]; t: number }[] = [];
    const signs: [number, number][] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1]
    ];

    // Parabolic radius profile y in [0..32]
    const radiusAt = (y: number) => {
      const f = y / 32;
      return 5.6 * Math.pow(1 - f, 1.55) + 0.45;
    };

    const yLevels = [0, 2.6, 5.4, 8.2, 11.4, 14.6, 17.8, 22.0, 26.8, 31.8];

    for (let s = 0; s < yLevels.length - 1; s++) {
      const y0 = yLevels[s];
      const y1 = yLevels[s + 1];
      const r0 = radiusAt(y0);
      const r1 = radiusAt(y1);
      const legThick = s < 3 ? 0.56 : s < 6 ? 0.38 : 0.26;
      const braceThick = s < 3 ? 0.16 : 0.12;

      for (let c = 0; c < 4; c++) {
        const [sx, sz] = signs[c];
        // Outer corner chord
        list.push({ a: [sx * r0, y0, sz * r0], b: [sx * r1, y1, sz * r1], t: legThick });

        // Inner leg chord on lower wide tiers so legs look like real Eiffel trusses
        if (s < 5) {
          const ir0 = r0 - (s < 3 ? 1.15 : 0.72);
          const ir1 = r1 - (s < 3 ? 1.05 : 0.65);
          list.push({ a: [sx * ir0, y0, sz * ir0], b: [sx * ir1, y1, sz * ir1], t: legThick * 0.72 });
          list.push({ a: [sx * r0, y0, sz * r0], b: [sx * ir1, y1, sz * ir1], t: braceThick });
          list.push({ a: [sx * ir0, y0, sz * ir0], b: [sx * r1, y1, sz * r1], t: braceThick });
        }

        // Cross-bracing across faces above base arch (s >= 2)
        const next = (c + 1) % 4;
        const [nx, nz] = signs[next];
        if (s >= 2) {
          list.push({ a: [sx * r0, y0, sz * r0], b: [nx * r1, y1, nz * r1], t: braceThick });
          list.push({ a: [nx * r0, y0, nz * r0], b: [sx * r1, y1, sz * r1], t: braceThick });
          list.push({ a: [sx * r1, y1, sz * r1], b: [nx * r1, y1, nz * r1], t: braceThick * 1.1 });
        }
      }
    }

    return list;
  }, []);

  return (
    <group position={position}>
      {[
        [-5.2, -5.2],
        [5.2, -5.2],
        [-5.2, 5.2],
        [5.2, 5.2]
      ].map(([px, pz], idx) => (
        <mesh key={idx} castShadow receiveShadow position={[px, 0.85, pz]}>
          <boxGeometry args={[2.25, 1.7, 2.25]} />
          <meshStandardMaterial color="#ca9392" roughness={0.84} />
        </mesh>
      ))}

      {/* Decorative Base Arches */}
      {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((rot, idx) => (
        <group key={idx} rotation={[0, rot, 0]}>
          <mesh position={[0, 3.85, 4.1]} rotation={[0.16, 0, 0]} castShadow>
            <torusGeometry args={[3.05, 0.28, 6, 22, Math.PI]} />
            <meshStandardMaterial color={ironColor} roughness={0.78} />
          </mesh>
        </group>
      ))}

      {struts.map((st, i) => (
        <GirderBeam key={i} a={st.a} b={st.b} thickness={st.t} color={ironColor} />
      ))}

      {/* 1st & 2nd Observation Decks with railings */}
      <mesh castShadow position={[0, 8.35, 0]}>
        <boxGeometry args={[7.4, 0.92, 7.4]} />
        <meshStandardMaterial color={deckColor} roughness={0.76} />
      </mesh>
      <mesh castShadow position={[0, 15.0, 0]}>
        <boxGeometry args={[4.4, 0.78, 4.4]} />
        <meshStandardMaterial color={deckColor} roughness={0.76} />
      </mesh>
      <mesh castShadow position={[0, 32.0, 0]}>
        <boxGeometry args={[1.35, 0.85, 1.35]} />
        <meshStandardMaterial color={deckColor} roughness={0.7} />
      </mesh>
      <mesh position={[0, 34.8, 0]}>
        <cylinderGeometry args={[0.05, 0.28, 5.2, 8]} />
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

const MultiArchBridge: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const pierXs = [-18, -12, -6, 0, 6, 12, 18];
  const archCenters = [-15, -9, -3, 3, 9, 15];

  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, 2.15, 0]}>
        <boxGeometry args={[48, 0.65, 4.4]} />
        <meshStandardMaterial color="#caa6af" roughness={0.85} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 2.7, 2.02]}>
        <boxGeometry args={[48, 0.55, 0.36]} />
        <meshStandardMaterial color="#dbc0c7" roughness={0.82} />
      </mesh>
      {pierXs.map((bx, i) => (
        <mesh key={i} castShadow receiveShadow position={[bx, 0.6, 0]}>
          <boxGeometry args={[1.3, 2.6, 4.2]} />
          <meshStandardMaterial color="#b9939e" roughness={0.88} />
        </mesh>
      ))}
      {archCenters.map((ax, i) => (
        <mesh key={i} position={[ax, 0.78, 0]} castShadow>
          <torusGeometry args={[2.35, 0.48, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#c49fa9" roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
};

export const ParisZone: React.FC = () => {
  const waterMatRef = useRef<THREE.ShaderMaterial>(null);
  const waterUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  const quaySegments = useMemo(() => {
    const items: { x: number; z: number; rotY: number }[] = [];
    for (let i = -9; i <= 9; i++) {
      const ang = i * 0.1;
      const x = Math.sin(ang) * 18.5;
      const z = -10.5 + Math.cos(ang) * 8.4;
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
        <planeGeometry args={[86, 36]} />
        <shaderMaterial
          ref={waterMatRef}
          vertexShader={WATER_VERT}
          fragmentShader={WATER_FRAG}
          uniforms={waterUniforms}
          transparent
        />
      </mesh>

      {/* Foreground Stone Embankment Promenade + subtle flagstone seam grooves */}
      <mesh receiveShadow position={[0, -0.15, 2.5]}>
        <boxGeometry args={[52, 0.5, 14]} />
        <meshStandardMaterial color="#c9a5ad" roughness={0.88} />
      </mesh>
      <mesh position={[1.4, 0.11, 1.2]} rotation={[0, 0.35, 0]}>
        <boxGeometry args={[4.2, 0.02, 0.08]} />
        <meshStandardMaterial color="#9e7f89" />
      </mesh>
      <mesh position={[-2.2, 0.11, 0.4]} rotation={[0, -0.25, 0]}>
        <boxGeometry args={[3.6, 0.02, 0.08]} />
        <meshStandardMaterial color="#9e7f89" />
      </mesh>

      {/* Curved Embankment Parapet Wall */}
      {quaySegments.map((seg, i) => (
        <group key={i} position={[seg.x, 0.52, seg.z]} rotation={[0, seg.rotY, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.3, 1.05, 0.65]} />
            <meshStandardMaterial color="#d2b4be" roughness={0.84} />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <boxGeometry args={[2.36, 0.12, 0.78]} />
            <meshStandardMaterial color="#dec4cd" roughness={0.8} />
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

      <MultiArchBridge position={[0, 0, -24]} />

      {/* Paris Avenue Ground Platform */}
      <mesh receiveShadow position={[0, -0.05, -65]}>
        <boxGeometry args={[92, 0.1, 76]} />
        <meshStandardMaterial color="#c98e92" roughness={0.92} />
      </mesh>

      <EiffelTower position={[-4.5, 0, -54]} />
      <FerrisWheel position={[6.6, 0, -64]} />

      <LowPolyTree position={[-8.8, 0, -45]} scale={1.0} />
      <LowPolyTree position={[8.6, 0, -46]} scale={0.95} />
      <LowPolyTree position={[-2.2, 0, -29.5]} scale={0.75} />
      <LowPolyTree position={[4.8, 0, -29.5]} scale={0.75} />

      {/* Continuous Parisian Skyline wrapping left, horizon & right (no gaps!) */}
      <HaussmannBuilding position={[-22, 0, -30]} rotation={[0, 0.35, 0]} width={7.2} height={9.4} color="#cb8e90" />
      <HaussmannBuilding position={[-17, 0, -37]} rotation={[0, 0.25, 0]} width={7.2} height={9.2} color="#cf9190" />
      <HaussmannBuilding position={[-16, 0, -45]} width={7.4} height={8.6} color="#d99f98" />
      <HaussmannBuilding position={[-16, 0, -54]} width={7.4} height={9.8} color="#c7898b" />
      <HaussmannBuilding position={[-16, 0, -63]} width={7.4} height={9.0} color="#d69894" />

      {/* Distant horizon row behind bridge & Eiffel */}
      <HaussmannBuilding position={[-22, 0, -42]} width={8} height={10.2} color="#c2878c" />
      <HaussmannBuilding position={[15, 0, -58]} width={7.5} height={9.6} color="#d39693" />
      <HaussmannBuilding position={[22, 0, -48]} rotation={[0, -0.2, 0]} width={8} height={10.0} color="#c68a8e" />

      <HaussmannBuilding position={[21, 0, -28]} rotation={[0, -0.4, 0]} width={7.4} height={9.2} color="#d29795" />
      <HaussmannBuilding position={[16, 0, -35]} rotation={[0, -0.2, 0]} width={7.2} height={8.8} color="#d69c96" />
      <HaussmannBuilding position={[16, 0, -44]} width={7.4} height={9.4} color="#c68a8e" />
      <HaussmannBuilding position={[16, 0, -53]} width={7.4} height={8.5} color="#dc9f97" />

      {/* Cafe Square & Street Corridor */}
      <HaussmannBuilding position={[-10.5, 0, -73]} rotation={[0, Math.PI / 2, 0]} width={7.4} height={9.2} color="#de9487" />
      <HaussmannBuilding position={[-10.5, 0, -81]} rotation={[0, Math.PI / 2, 0]} width={7.4} height={10.0} color="#e59d8d" />
      <HaussmannBuilding position={[-10.5, 0, -89]} rotation={[0, Math.PI / 2, 0]} width={7.4} height={9.5} color="#da9085" />
      <HaussmannBuilding position={[10.5, 0, -73]} rotation={[0, -Math.PI / 2, 0]} width={7.4} height={9.4} color="#df9689" />
      <HaussmannBuilding position={[10.5, 0, -81]} rotation={[0, -Math.PI / 2, 0]} width={7.4} height={9.8} color="#d78c82" />
      <HaussmannBuilding position={[10.5, 0, -89]} rotation={[0, -Math.PI / 2, 0]} width={7.4} height={9.2} color="#e19789" />

      {/* Arched Skyway Bridge with Black Silhouette Cat */}
      <group position={[0, 0, -95]}>
        <HaussmannBuilding position={[-6.8, 0, 0]} width={6.8} height={10.4} color="#e49b8c" />
        <HaussmannBuilding position={[7.6, 0, 0]} width={6.8} height={9.8} color="#de9488" />
        <mesh position={[0.4, 5.2, 0]} castShadow>
          <torusGeometry args={[3.4, 0.72, 8, 22, Math.PI]} />
          <meshStandardMaterial color="#dc9387" roughness={0.85} />
        </mesh>
        <group position={[0.5, 8.75, 0.15]} rotation={[0, 0.45, 0]}>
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
