import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scooterCurve } from './RoadSpline';
import { HaussmannBuilding } from './ParisZone';

function createSoftCloudTexture(tint = '#ffffff', shadow = '#ebb9bb') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const blobs = [
    [128, 128, 78, 0.72],
    [82, 138, 58, 0.65],
    [174, 138, 56, 0.65],
    [110, 96, 52, 0.7],
    [152, 102, 48, 0.68],
    [128, 152, 62, 0.5]
  ];

  blobs.forEach(([cx, cy, r, alpha]) => {
    const grad = ctx.createRadialGradient(cx, cy - r * 0.18, r * 0.1, cx, cy, r);
    grad.addColorStop(0, tint);
    grad.addColorStop(0.58, shadow);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const PORTAL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTAL_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - vec2(0.5, 0.35);
    float dist = length(centered);
    float ripple = sin(dist * 24.0 - uTime * 3.6) * 0.5 + 0.5;
    float shimmer = sin(vUv.x * 16.0 + uTime * 2.2) * cos(vUv.y * 14.0 - uTime * 1.9);

    vec3 goldCol = vec3(1.0, 0.86, 0.55);
    vec3 roseCol = vec3(0.96, 0.62, 0.72);
    vec3 col = mix(roseCol, goldCol, clamp(ripple * 0.7 + shimmer * 0.3, 0.0, 1.0));

    float edgeFade = smoothstep(0.62, 0.12, dist);
    float alpha = edgeFade * (0.28 + ripple * 0.25);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * 3D Floating & Rotating Golden 5-Pointed Stars around the Paris-Luxembourg Portal ("star vala").
 */
const FloatingGoldenStars: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  const starGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const outerR = 0.38;
    const innerR = 0.17;
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03
    });
    geo.center();
    return geo;
  }, []);

  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const angle = (i / 34) * Math.PI * 2;
        const radius = 2.0 + (i % 5) * 0.95;
        return {
          x: Math.cos(angle) * radius * 1.15 - 0.5,
          y: 1.5 + (i % 6) * 0.85,
          z: -99.5 - (i % 9) * 1.9,
          scale: 0.48 + (i % 4) * 0.26,
          speed: 0.8 + (i % 5) * 0.28,
          phase: i * 0.75
        };
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, idx) => {
      const st = stars[idx];
      if (!st) return;
      child.rotation.y = t * st.speed + st.phase;
      child.rotation.z = Math.sin(t * 1.4 + st.phase) * 0.25;
      child.position.y = st.y + Math.sin(t * 2.1 + st.phase) * 0.35;
    });
  });

  return (
    <group ref={groupRef}>
      {stars.map((s, i) => (
        <mesh
          key={i}
          geometry={starGeo}
          position={[s.x, s.y, s.z]}
          scale={s.scale}
        >
          <meshStandardMaterial
            color="#ffe06b"
            emissive="#ffba42"
            emissiveIntensity={0.85}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Giant Stone Adolphe Bridge & Shimmering Portal marking entry into Luxembourg.
 */
const AdolphePortalBridge: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const portalMatRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame(({ clock }) => {
    if (portalMatRef.current) {
      portalMatRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <group position={position}>
      {/* Upper road deck & parapet */}
      <mesh castShadow receiveShadow position={[0, 8.8, 0]}>
        <boxGeometry args={[34, 1.3, 4.6]} />
        <meshStandardMaterial color="#d9a18e" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0, 9.7, 2.05]}>
        <boxGeometry args={[34, 0.7, 0.4]} />
        <meshStandardMaterial color="#e5b39f" roughness={0.82} />
      </mesh>
      {/* Massive Left & Right Stone Abutments */}
      {[-11.5, 11.5].map((ax, i) => (
        <mesh key={i} castShadow receiveShadow position={[ax, 4.3, 0]}>
          <boxGeometry args={[6.4, 8.6, 4.8]} />
          <meshStandardMaterial color="#cf9584" roughness={0.86} />
        </mesh>
      ))}
      {/* Sweeping Twin Center Arch */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <torusGeometry args={[7.4, 1.05, 8, 28, Math.PI]} />
        <meshStandardMaterial color="#d89d8a" roughness={0.84} />
      </mesh>
      <mesh position={[0, 1.4, 1.35]} castShadow>
        <torusGeometry args={[7.1, 0.55, 8, 28, Math.PI]} />
        <meshStandardMaterial color="#e3aa96" roughness={0.82} />
      </mesh>

      {/* Shimmering Portal Curtain inside the arch */}
      <mesh position={[0, 4.1, 0]}>
        <circleGeometry args={[6.6, 36]} />
        <shaderMaterial
          ref={portalMatRef}
          vertexShader={PORTAL_VERT}
          fragmentShader={PORTAL_FRAG}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

const PineTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1
}) => (
  <group position={position} scale={scale}>
    <mesh castShadow position={[0, 0.9, 0]}>
      <cylinderGeometry args={[0.14, 0.2, 1.8, 7]} />
      <meshStandardMaterial color="#7d5c50" roughness={0.9} />
    </mesh>
    {[1.8, 2.7, 3.6, 4.35].map((cy, idx) => (
      <mesh key={idx} castShadow position={[0, cy, 0]}>
        <coneGeometry args={[1.3 - idx * 0.24, 1.4, 7]} />
        <meshStandardMaterial
          color={idx % 2 === 0 ? '#8da167' : '#9eb375'}
          roughness={0.88}
          flatShading
        />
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

const GoldenVictoryMonument: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh castShadow receiveShadow position={[0, 0.7, 0]}>
      <boxGeometry args={[4.4, 1.4, 4.4]} />
      <meshStandardMaterial color="#cfa08c" roughness={0.85} />
    </mesh>
    <mesh castShadow receiveShadow position={[0, 8.2, 0]}>
      <cylinderGeometry args={[0.72, 1.65, 13.8, 4]} />
      <meshStandardMaterial color="#d9a690" roughness={0.8} />
    </mesh>
    <group position={[0, 15.2, 0]}>
      <mesh castShadow position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.32, 0.68, 2.3, 12]} />
        <meshStandardMaterial color="#e7bc52" metalness={0.82} roughness={0.22} />
      </mesh>
      <mesh castShadow position={[0, 2.55, 0]} scale={[1.15, 1.0, 0.8]}>
        <capsuleGeometry args={[0.25, 0.45, 6, 10]} />
        <meshStandardMaterial color="#ecc156" metalness={0.84} roughness={0.2} />
      </mesh>
      <mesh castShadow position={[0, 3.28, 0]}>
        <sphereGeometry args={[0.3, 14, 14]} />
        <meshStandardMaterial color="#efc65b" metalness={0.84} roughness={0.22} />
      </mesh>
      <mesh position={[-0.48, 3.85, 0]} rotation={[0, 0, -0.34]}>
        <capsuleGeometry args={[0.085, 1.18, 6, 10]} />
        <meshStandardMaterial color="#ecc055" metalness={0.84} roughness={0.22} />
      </mesh>
      <mesh position={[0.48, 3.85, 0]} rotation={[0, 0, 0.34]}>
        <capsuleGeometry args={[0.085, 1.18, 6, 10]} />
        <meshStandardMaterial color="#ecc055" metalness={0.84} roughness={0.22} />
      </mesh>
      <mesh position={[0, 4.6, 0]}>
        <torusGeometry args={[0.6, 0.13, 8, 24]} />
        <meshStandardMaterial
          color="#ffe073"
          emissive="#ffc446"
          emissiveIntensity={0.65}
          metalness={0.9}
          roughness={0.16}
        />
      </mesh>
    </group>
  </group>
);

export const LuxembourgAndClouds: React.FC<{ smoothProgress: number }> = ({
  smoothProgress
}) => {
  const streaksRef = useRef<THREE.Group>(null);
  const rideStreaksRef = useRef<THREE.Group>(null);

  const peachCloudTex = useMemo(() => createSoftCloudTexture('#fff0eb', '#ebb4b2'), []);
  const whiteCloudTex = useMemo(() => createSoftCloudTexture('#ffffff', '#d8dbe2'), []);

  const { roadGeo, leftEdgeGeo, rightEdgeGeo } = useMemo(() => {
    const samples = 88;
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

  const peachClouds = useMemo<[number, number, number, number][]>(
    () => [
      [-16, 25.5, -172, 16],
      [-6, 25.0, -174, 18],
      [5, 25.4, -173, 17],
      [16, 25.8, -175, 16],
      [-12, 26.8, -182, 20],
      [0, 26.2, -183, 21],
      [12, 26.6, -184, 19],
      [-18, 28.0, -193, 22],
      [0, 27.6, -195, 23],
      [17, 28.0, -194, 21],
      [-8, 27.2, -169, 11],
      [1, 27.0, -170, 12],
      [9, 27.3, -169, 11]
    ],
    []
  );

  const skydiveClouds = useMemo<[number, number, number, number][]>(
    () => [
      [-9, 24, -204, 17],
      [8, 22, -206, 18],
      [-11, 17, -214, 19],
      [9, 14, -217, 17],
      [-8, 9, -224, 16],
      [8, 8, -226, 16],
      [-4, 19, -211, 14],
      [5, 11, -220, 14]
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (streaksRef.current) {
      streaksRef.current.children.forEach((child, idx) => {
        child.position.y = ((t * 22 + idx * 3.1) % 24) - 10;
      });
    }
    if (rideStreaksRef.current) {
      rideStreaksRef.current.children.forEach((child, idx) => {
        child.position.z = -52 - ((t * 28 + idx * 9) % 85);
      });
    }
  });

  const isSkydiving = smoothProgress > 0.76 && smoothProgress < 0.89;
  const isRiding = smoothProgress > 0.28 && smoothProgress < 0.58;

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

      {/* Speed streaks during scooter ride */}
      {isRiding && (
        <group ref={rideStreaksRef}>
          {[
            [-3.8, 1.5],
            [3.8, 1.8],
            [-4.6, 3.2],
            [4.5, 3.0],
            [-2.6, 4.1],
            [2.6, 4.2]
          ].map(([sx, sy], i) => (
            <mesh key={i} position={[sx, sy, -60]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 3.2, 6]} />
              <meshBasicMaterial color="#ffe9e2" transparent opacity={0.35} />
            </mesh>
          ))}
        </group>
      )}

      {/* Adolphe Bridge + Shimmering Portal + Floating 3D Golden Stars */}
      <AdolphePortalBridge position={[0, 0, -103]} />
      <FloatingGoldenStars />

      {/* Luxembourg Golden Avenue Ground */}
      <mesh receiveShadow position={[0, -0.05, -133]}>
        <boxGeometry args={[92, 0.1, 66]} />
        <meshStandardMaterial color="#cf8a74" roughness={0.92} />
      </mesh>

      {/* Dense Luxembourg Avenue Buildings */}
      <HaussmannBuilding position={[-11, 0, -112]} rotation={[0, Math.PI / 2, 0]} width={7.4} height={9.0} color="#df937b" />
      <HaussmannBuilding position={[-11, 0, -120]} rotation={[0, Math.PI / 2, 0]} width={7.4} height={9.6} color="#d68974" />
      <HaussmannBuilding position={[-11, 0, -128]} rotation={[0, Math.PI / 2, 0]} width={7.4} height={8.8} color="#e29880" />
      <HaussmannBuilding position={[-11, 0, -136]} rotation={[0, Math.PI / 2, 0]} width={7.4} height={9.2} color="#db9179" />
      <HaussmannBuilding position={[11, 0, -112]} rotation={[0, -Math.PI / 2, 0]} width={7.4} height={9.4} color="#dc8d76" />
      <HaussmannBuilding position={[11, 0, -120]} rotation={[0, -Math.PI / 2, 0]} width={7.4} height={9.0} color="#e49b81" />
      <HaussmannBuilding position={[11, 0, -128]} rotation={[0, -Math.PI / 2, 0]} width={7.4} height={9.8} color="#d98973" />
      <HaussmannBuilding position={[11, 0, -136]} rotation={[0, -Math.PI / 2, 0]} width={7.4} height={8.9} color="#df937a" />

      <PineTree position={[-5.2, 0, -124]} scale={1.15} />
      <PineTree position={[-4.5, 0, -138]} scale={1.25} />
      <PineTree position={[5.6, 0, -142]} scale={1.1} />
      <WindTurbine position={[-17, 0, -146]} />
      <WindTurbine position={[-25, 0, -158]} />

      {/* Notre-Dame Twin Spires */}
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

      {/* Golden Victory Monument */}
      <GoldenVictoryMonument position={[0, 0, -154]} />

      {/* Billowing Painterly Pink & Peach Clouds */}
      {peachClouds.map(([x, y, z, s], i) => (
        <sprite key={i} position={[x, y, z]} scale={[s * 1.45, s, 1]}>
          <spriteMaterial map={peachCloudTex} transparent opacity={0.92} depthWrite={false} />
        </sprite>
      ))}

      {/* Skydive White/Gray Clouds */}
      {skydiveClouds.map(([x, y, z, s], i) => (
        <sprite key={i} position={[x, y, z]} scale={[s * 1.35, s, 1]}>
          <spriteMaterial map={whiteCloudTex} transparent opacity={0.92} depthWrite={false} />
        </sprite>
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
            [2.8, -4, 3],
            [-4.1, 3, 1],
            [4.1, -3, 1]
          ].map(([sx, sy, sz], i) => (
            <mesh key={i} position={[sx, sy, sz]}>
              <cylinderGeometry args={[0.024, 0.024, 5.2, 6]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.62} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
