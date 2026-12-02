import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SkyAndLightingProps {
  smoothProgress: number;
}

const SKY_VERTEX = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SKY_FRAGMENT = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uCloudAlpha;
  varying vec3 vWorldPosition;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldPosition);
    float h = clamp(dir.y, -0.2, 1.0);

    vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.02, 0.28, h));
    col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));

    // Soft sunset/daytime sun glow
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    col += uSunColor * pow(sunDot, 10.0) * 0.55;
    col += vec3(1.0, 0.96, 0.88) * pow(sunDot, 90.0) * 0.65;

    // Wispy clouds across upper hemisphere
    if (h > 0.01) {
      vec2 uv = dir.xz / (h + 0.35) * 1.4;
      float c = fbm(uv);
      float cloudMask = smoothstep(0.46, 0.82, c) * smoothstep(0.01, 0.18, h);
      vec3 cloudCol = mix(uMidColor * 1.08, vec3(1.0, 0.96, 0.95), 0.72);
      col = mix(col, cloudCol, cloudMask * uCloudAlpha);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SkyAndLighting: React.FC<SkyAndLightingProps> = ({ smoothProgress }) => {
  const skyRef = useRef<THREE.Mesh>(null);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);

  const uniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color('#5a516e') },
      uMidColor: { value: new THREE.Color('#c8827e') },
      uHorizonColor: { value: new THREE.Color('#ffd09b') },
      uSunColor: { value: new THREE.Color('#ffe0a3') },
      uSunDir: { value: new THREE.Vector3(-0.6, 0.25, -0.75) },
      uCloudAlpha: { value: 0.55 }
    }),
    []
  );

  // Reusable palette colors for smooth transitions
  const cSunsetTop = useMemo(() => new THREE.Color('#4f4a69'), []);
  const cSunsetMid = useMemo(() => new THREE.Color('#cb807c'), []);
  const cSunsetHor = useMemo(() => new THREE.Color('#ffd39e'), []);

  const cLuxTop = useMemo(() => new THREE.Color('#5f5878'), []);
  const cLuxMid = useMemo(() => new THREE.Color('#e2927d'), []);
  const cLuxHor = useMemo(() => new THREE.Color('#ffc99c'), []);

  const cCloudTop = useMemo(() => new THREE.Color('#e8b9c2'), []);
  const cCloudMid = useMemo(() => new THREE.Color('#f7d8dc'), []);
  const cCloudHor = useMemo(() => new THREE.Color('#fff2f0'), []);

  const cDayTop = useMemo(() => new THREE.Color('#2d86cf'), []);
  const cDayMid = useMemo(() => new THREE.Color('#6ec0ee'), []);
  const cDayHor = useMemo(() => new THREE.Color('#d6eefc'), []);

  const fogColor = useMemo(() => new THREE.Color('#d99a8c'), []);

  useFrame(({ camera, scene }) => {
    if (skyRef.current) {
      skyRef.current.position.copy(camera.position);
    }

    const p = smoothProgress;

    if (p < 0.4) {
      // Paris Sunset
      uniforms.uTopColor.value.copy(cSunsetTop);
      uniforms.uMidColor.value.copy(cSunsetMid);
      uniforms.uHorizonColor.value.copy(cSunsetHor);
      uniforms.uCloudAlpha.value = 0.55;
      fogColor.set('#cf9490');
    } else if (p < 0.62) {
      // Luxembourg golden avenue
      const t = (p - 0.4) / 0.22;
      uniforms.uTopColor.value.lerpColors(cSunsetTop, cLuxTop, t);
      uniforms.uMidColor.value.lerpColors(cSunsetMid, cLuxMid, t);
      uniforms.uHorizonColor.value.lerpColors(cSunsetHor, cLuxHor, t);
      uniforms.uCloudAlpha.value = 0.58;
      fogColor.set('#d89680');
    } else if (p < 0.85) {
      // Cloud Gallery & Skydive white/peach transition
      const t = THREE.MathUtils.clamp((p - 0.62) / 0.16, 0, 1);
      uniforms.uTopColor.value.lerpColors(cLuxTop, cCloudTop, t);
      uniforms.uMidColor.value.lerpColors(cLuxMid, cCloudMid, t);
      uniforms.uHorizonColor.value.lerpColors(cLuxHor, cCloudHor, t);
      uniforms.uCloudAlpha.value = 0.78;
      fogColor.lerpColors(new THREE.Color('#e3b1b3'), new THREE.Color('#f5ecee'), t);
    } else {
      // Brussels Daytime Blue Sky
      const t = THREE.MathUtils.clamp((p - 0.85) / 0.08, 0, 1);
      uniforms.uTopColor.value.lerpColors(cCloudTop, cDayTop, t);
      uniforms.uMidColor.value.lerpColors(cCloudMid, cDayMid, t);
      uniforms.uHorizonColor.value.lerpColors(cCloudHor, cDayHor, t);
      uniforms.uCloudAlpha.value = THREE.MathUtils.lerp(0.78, 0.88, t);
      fogColor.lerpColors(new THREE.Color('#f5ecee'), new THREE.Color('#cbe7f8'), t);
    }

    if (scene.fog && scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(fogColor);
      scene.fog.density = p > 0.77 && p < 0.87 ? 0.016 : p >= 0.87 ? 0.0055 : 0.0075;
    }

    if (dirLightRef.current) {
      const isDay = p > 0.85;
      dirLightRef.current.color.set(isDay ? '#fffdf5' : '#ffcfab');
      dirLightRef.current.intensity = isDay ? 2.1 : 1.75;
    }

    if (hemiLightRef.current) {
      const isDay = p > 0.85;
      hemiLightRef.current.color.set(isDay ? '#a3d8ff' : '#ffd1bf');
      hemiLightRef.current.groundColor.set(isDay ? '#8ea8bd' : '#6c495b');
      hemiLightRef.current.intensity = isDay ? 1.15 : 0.9;
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#cf9490', 0.0075]} />

      <hemisphereLight ref={hemiLightRef} args={['#ffd1bf', '#6c495b', 0.9]} />

      <directionalLight
        ref={dirLightRef}
        position={[-28, 36, -18]}
        intensity={1.75}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={280}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
        shadow-bias={-0.0005}
      />

      {/* Procedural GLSL Sky Dome */}
      <mesh ref={skyRef} scale={[480, 480, 480]} frustumCulled={false}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          vertexShader={SKY_VERTEX}
          fragmentShader={SKY_FRAGMENT}
          uniforms={uniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </>
  );
};
