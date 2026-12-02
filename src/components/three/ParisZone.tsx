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
    vec2 uv = vUv * vec2(18.0, 12.0);
    float n1 = noise(uv + vec2(uTime * 0.25, uTime * 0.14));
    float n2 = noise(uv * 2.1 - vec2(uTime * 0.18, uTime * 0.3));
    float wave = (n1 + n2) * 0.5;

    vec3 deepWater = vec3(0.14, 0.34, 0.52);
    vec3 midWater = vec3(0.24, 0.48, 0.68);
    vec3 sunsetGlint = vec3(0.95, 0.72, 0.64);

    vec3 col = mix(deepWater, midWater, smoothstep(0.3, 0.75, wave));
    float shimmer = smoothstep(0.68, 0.88, wave);
    col = mix(col, sunsetGlint, shimmer * 0.42);

    gl_FragColor = vec4(col, 0.96);
  }
`;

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
  width = 5.4,
  height = 8.4,
  depth = 5.2,
  color = '#cf9693',
  roofColor = '#b77d7d'
}) => {
  const windowRows = [height * 0.3, height * 0.58, height * 0.82];
  const windowCols = [-width * 0.28, 0, width * 0.28];

  return (
    <group position={position} rotation={rotation}>
      {/* Main facade block */}
      <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      {/* Mansard pitched roof */}
      <mesh castShadow receiveShadow position={[0, height + 1.05, 0]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[width * 0.46, width * 0.72, 2.1, 4]} />
        <meshStandardMaterial color={roofColor} roughness={0.85} />
      </mesh>
      {/* Chimney */}
      <mesh castShadow position={[width * 0.24, height + 2.0, -depth * 0.14]}>
        <boxGeometry args={[0.55, 1.3, 0.55]} />
        <meshStandardMaterial color={color} roughness={0.88} />
      </mesh>
      {/* Recessed window accents on front face */}
      {windowRows.map((wy, rIdx) =>
        windowCols.map((wx, cIdx) => (
          <mesh key={`${rIdx}-${cIdx}`} position={[wx, wy, depth / 2 + 0.04]}>
            <boxGeometry args={[0.76, 1.25, 0.08]} />
            <meshStandardMaterial color="#8f5c60" roughness={0.8} />
          </mesh>
        ))
      )}
      {/* Ground floor awning */}
      <mesh castShadow position={[0, 1.65, depth / 2 + 0.42]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[width * 0.92, 0.12, 0.9]} />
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
      <cylinderGeometry args={[0.09, 0.14, 2.3, 7]} />
      <meshStandardMaterial color="#8b736c" roughness={0.9} />
    </mesh>
    <mesh castShadow position={[0, 2.55, 0]}>
      <dodecahedronGeometry args={[1.05, 1]} />
      <meshStandardMaterial color={foliageColor} roughness={0.88} flatShading />
    </mesh>
    <mesh castShadow position={[0.45, 2.25, 0.2]}>
      <dodecahedronGeometry args={[0.65, 1]} />
      <meshStandardMaterial color="#b7c288" roughness={0.88} flatShading />
    </mesh>
  </group>
);

export const CafeUmbrellaSet: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    {/* Umbrella pole */}
    <mesh castShadow position={[0, 0.95, 0]}>
      <cylinderGeometry args={[0.04, 0.04, 1.9, 8]} />
      <meshStandardMaterial color="#d8c3c8" />
    </mesh>
    {/* Pink umbrella canopy */}
    <mesh castShadow position={[0, 1.9, 0]}>
      <coneGeometry args={[1.05, 0.48, 8]} />
      <meshStandardMaterial color="#e698aa" roughness={0.7} />
    </mesh>
    {/* Table */}
    <mesh castShadow position={[0, 0.52, 0]}>
      <cylinderGeometry args={[0.45, 0.45, 0.06, 12]} />
      <meshStandardMaterial color="#f5e3ea" />
    </mesh>
    {/* 2 tiny chairs */}
    {[-0.65, 0.65].map((cx, i) => (
      <mesh key={i} castShadow position={[cx, 0.3, 0]}>
        <boxGeometry args={[0.26, 0.42, 0.26]} />
        <meshStandardMaterial color="#df8a9e" />
      </mesh>
    ))}
  </group>
);

const StreetLamp: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh castShadow position={[0, 0.35, 0]}>
      <boxGeometry args={[0.55, 0.7, 0.55]} />
      <meshStandardMaterial color="#d4b5b4" roughness={0.8} />
    </mesh>
    <mesh castShadow position={[0, 1.6, 0]}>
      <cylinderGeometry args={[0.1, 0.18, 2.0, 8]} />
      <meshStandardMaterial color="#bca1a5" roughness={0.72} />
    </mesh>
    <mesh position={[0, 2.8, 0]}>
      <cylinderGeometry args={[0.36, 0.2, 0.55, 4]} />
      <meshStandardMaterial color="#ffe4bd" emissive="#ffb988" emissiveIntensity={0.45} />
    </mesh>
    <mesh castShadow position={[0, 3.18, 0]}>
      <coneGeometry args={[0.44, 0.28, 4]} />
      <meshStandardMaterial color="#9c7e86" />
    </mesh>
  </group>
);

export const EiffelTower: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const legColor = '#b47d7d';
  const deckColor = '#9b676b';

  return (
    <group position={position}>
      {/* 4 Curved Main Legs */}
      {[
        [-3.4, -3.4, 0.24, -0.24],
        [3.4, -3.4, 0.24, 0.24],
        [-3.4, 3.4, -0.24, -0.24],
        [3.4, 3.4, -0.24, 0.24]
      ].map(([lx, lz, rx, rz], idx) => (
        <group key={idx} position={[lx, 0, lz]}>
          <mesh castShadow receiveShadow position={[0, 0.85, 0]}>
            <boxGeometry args={[2.3, 1.7, 2.3]} />
            <meshStandardMaterial color="#c99392" roughness={0.84} />
          </mesh>
          <mesh
            castShadow
            position={[-lx * 0.32, 6.2, -lz * 0.32]}
            rotation={[rx, 0, rz]}
          >
            <boxGeometry args={[1.35, 11.5, 1.35]} />
            <meshStandardMaterial color={legColor} roughness={0.78} />
          </mesh>
        </group>
      ))}

      {/* Lower Arch Cross-braces */}
      {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((rot, idx) => (
        <group key={idx} rotation={[0, rot, 0]}>
          <mesh position={[0, 4.9, 2.35]} rotation={[0.12, 0, 0]}>
            <torusGeometry args={[2.0, 0.16, 6, 16, Math.PI]} />
            <meshStandardMaterial color={legColor} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* 1st & 2nd Observation Decks */}
      <mesh castShadow position={[0, 7.6, 0]}>
        <boxGeometry args={[6.4, 0.9, 6.4]} />
        <meshStandardMaterial color={deckColor} roughness={0.78} />
      </mesh>
      <mesh castShadow position={[0, 13.8, 0]}>
        <boxGeometry args={[4.1, 0.8, 4.1]} />
        <meshStandardMaterial color={deckColor} roughness={0.78} />
      </mesh>

      {/* Mid tapered lattice shaft */}
      <mesh castShadow position={[0, 11.0, 0]}>
        <cylinderGeometry args={[1.7, 2.7, 6.2, 4]} />
        <meshStandardMaterial color={legColor} roughness={0.78} wireframe={false} />
      </mesh>

      {/* Upper tall slender tower */}
      <mesh castShadow position={[0, 23.0, 0]}>
        <cylinderGeometry args={[0.48, 1.55, 18.2, 4]} />
        <meshStandardMaterial color={legColor} roughness={0.75} />
      </mesh>

      {/* Top spire */}
      <mesh position={[0, 34.0, 0]}>
        <cylinderGeometry args={[0.06, 0.35, 4.5, 8]} />
        <meshStandardMaterial color="#d4a09e" roughness={0.6} />
      </mesh>
    </group>
  );
};

const FerrisWheel: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const wheelRef = useRef<THREE.Group>(null);
  const spokeAngles = useMemo(() => Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2), []);

  useFrame((_, delta) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group position={position}>
      {/* A-frame supports */}
      <mesh castShadow position={[-2.4, 4.5, 0]} rotation={[0, 0, -0.26]}>
        <cylinderGeometry args={[0.2, 0.28, 9.6, 8]} />
        <meshStandardMaterial color="#d6c5d1" roughness={0.7} />
      </mesh>
      <mesh castShadow position={[2.4, 4.5, 0]} rotation={[0, 0, 0.26]}>
        <cylinderGeometry args={[0.2, 0.28, 9.6, 8]} />
        <meshStandardMaterial color="#d6c5d1" roughness={0.7} />
      </mesh>
      {/* Ticket booth */}
      <mesh castShadow position={[0, 1.0, 0.2]}>
        <boxGeometry args={[3.4, 2.0, 2.0]} />
        <meshStandardMaterial color="#cc8a8b" roughness={0.82} />
      </mesh>

      {/* Rotating wheel */}
      <group ref={wheelRef} position={[0, 8.6, 0]}>
        <mesh>
          <torusGeometry args={[6.4, 0.16, 8, 36]} />
          <meshStandardMaterial color="#c89da4" roughness={0.65} />
        </mesh>
        <mesh>
          <torusGeometry args={[4.6, 0.1, 8, 32]} />
          <meshStandardMaterial color="#c89da4" roughness={0.65} />
        </mesh>
        {spokeAngles.map((ang, i) => (
          <group key={i} rotation={[0, 0, ang]}>
            <mesh position={[0, 3.2, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 6.4, 6]} />
              <meshStandardMaterial color="#e0bec5" />
            </mesh>
            <mesh position={[0, 6.4, 0]}>
              <boxGeometry args={[0.55, 0.72, 0.55]} />
              <meshStandardMaterial color="#f5e6ed" roughness={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

export const ParisZone: React.FC = () => {
  const waterMatRef = useRef<THREE.ShaderMaterial>(null);

  const waterUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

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
      <mesh receiveShadow position={[0, -0.15, 2.5]}>
        <boxGeometry args={[44, 0.5, 13]} />
        <meshStandardMaterial color="#c7a1a8" roughness={0.88} />
      </mesh>
      {/* Curved Embankment Parapet Wall Segments */}
      {[-10, -5, 0, 4.6, 9.2].map((px, i) => (
        <mesh
          key={i}
          castShadow
          receiveShadow
          position={[px, 0.55, -3.3 + Math.abs(px) * 0.14]}
          rotation={[0, -px * 0.035, 0]}
        >
          <boxGeometry args={[5.4, 1.05, 0.65]} />
          <meshStandardMaterial color="#cfb0ba" roughness={0.85} />
        </mesh>
      ))}
      <StreetLamp position={[4.1, 0.05, -2.0]} />
      <StreetLamp position={[-5.2, 0.05, -2.8]} />
      <StreetLamp position={[-11.0, 0.05, -1.2]} />

      {/* Multi-Arch Stone Bridge over the Seine */}
      <group position={[0, 0, -24]}>
        <mesh castShadow receiveShadow position={[0, 1.8, 0]}>
          <boxGeometry args={[46, 0.9, 4.6]} />
          <meshStandardMaterial color="#caa6af" roughness={0.85} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, 2.55, 2.1]}>
          <boxGeometry args={[46, 0.6, 0.4]} />
          <meshStandardMaterial color="#d8bbc3" roughness={0.82} />
        </mesh>
        {[-16, -9.5, -3.2, 3.2, 9.5, 16].map((bx, i) => (
          <mesh key={i} castShadow receiveShadow position={[bx, 0.45, 0]}>
            <boxGeometry args={[1.6, 2.7, 4.4]} />
            <meshStandardMaterial color="#b9939e" roughness={0.88} />
          </mesh>
        ))}
      </group>

      {/* Paris Avenue Ground Platform (z = -28 to -102) */}
      <mesh receiveShadow position={[0, -0.05, -65]}>
        <boxGeometry args={[84, 0.1, 76]} />
        <meshStandardMaterial color="#c98e92" roughness={0.92} />
      </mesh>

      {/* Iconic Landmarks: Eiffel Tower & Ferris Wheel */}
      <EiffelTower position={[-4.5, 0, -54]} />
      <FerrisWheel position={[6.5, 0, -64]} />

      {/* Haussmann Buildings framing Riverbank & Eiffel Square */}
      <HaussmannBuilding position={[-16, 0, -35]} width={7} height={9.2} color="#cf9190" />
      <HaussmannBuilding position={[-16, 0, -45]} width={7} height={8.5} color="#d99f98" />
      <HaussmannBuilding position={[-16, 0, -55]} width={7} height={9.6} color="#c7898b" />
      <HaussmannBuilding position={[15.5, 0, -34]} width={7} height={8.8} color="#d69c96" />
      <HaussmannBuilding position={[15.5, 0, -44]} width={7} height={9.4} color="#c68a8e" />
      <HaussmannBuilding position={[15.5, 0, -54]} width={7} height={8.4} color="#dc9f97" />

      {/* Cafe Square & Street Corridor (z = -70 to -98) */}
      <HaussmannBuilding position={[-10.5, 0, -76]} rotation={[0, Math.PI / 2, 0]} width={7.2} height={9.2} color="#de9487" />
      <HaussmannBuilding position={[-10.5, 0, -86]} rotation={[0, Math.PI / 2, 0]} width={7.2} height={10.2} color="#e59d8d" />
      <HaussmannBuilding position={[10.5, 0, -76]} rotation={[0, -Math.PI / 2, 0]} width={7.2} height={9.4} color="#df9689" />
      <HaussmannBuilding position={[10.5, 0, -86]} rotation={[0, -Math.PI / 2, 0]} width={7.2} height={9.8} color="#d78c82" />

      {/* Arched Skyway Bridge with Black Silhouette Cat perched on top (z = -95) */}
      <group position={[0, 0, -95]}>
        <HaussmannBuilding position={[-6.8, 0, 0]} width={6.8} height={10.4} color="#e49b8c" />
        <HaussmannBuilding position={[7.6, 0, 0]} width={6.8} height={9.8} color="#de9488" />
        {/* Archway spanning between buildings */}
        <mesh castShadow position={[0.4, 5.6, 0]}>
          <boxGeometry args={[7.2, 1.35, 1.4]} />
          <meshStandardMaterial color="#dc9387" roughness={0.85} />
        </mesh>
        {/* Perched black cat silhouette */}
        <group position={[0.5, 6.42, 0.2]} rotation={[0, 0.4, 0]}>
          <mesh>
            <boxGeometry args={[0.26, 0.34, 0.42]} />
            <meshStandardMaterial color="#2a2429" />
          </mesh>
          <mesh position={[0, 0.26, 0.14]}>
            <sphereGeometry args={[0.13, 10, 10]} />
            <meshStandardMaterial color="#2a2429" />
          </mesh>
          <mesh position={[0, 0.18, -0.3]} rotation={[0.8, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.42, 6]} />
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
