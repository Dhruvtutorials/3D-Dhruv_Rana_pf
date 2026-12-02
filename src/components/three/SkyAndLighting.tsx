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
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShadow;
  uniform vec3 uSunDir;
  uniform float uCloudAlpha;
  uniform float uTime;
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
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.06;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldPosition);
    float h = clamp(dir.y, -0.25, 1.0);

    vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.04, 0.24, h));
    col = mix(col, uTopColor, smoothstep(0.2, 0.82, h));

    // Dramatic sunset/daytime sun bloom
    vec3 sDir = normalize(uSunDir);
    float sunDot = max(dot(dir, sDir), 0.0);
    col += uSunColor * pow(sunDot, 5.0) * 0.42;
    col += vec3(1.0, 0.94, 0.82) * pow(sunDot, 36.0) * 0.72;
    col += vec3(1.0, 0.99, 0.94) * smoothstep(0.994, 0.999, sunDot) * 0.95;

    // Volumetric-looking layered sky clouds
    if (h > 0.0) {
      vec2 uv = dir.xz / (h + 0.24) * 1.15 + vec2(uTime * 0.008, uTime * 0.004);
      float c1 = fbm(uv);
      float c2 = fbm(uv * 1.9 + vec2(3.1, -1.7));
      float density = smoothstep(0.42, 0.78, c1 * 0.7 + c2 * 0.35);
      float horizonFade = smoothstep(0.0, 0.14, h) * (1.0 - smoothstep(0.65, 0.98, h) * 0.35);
      vec3 cloudShade = mix(uCloudShadow, uCloudLit, smoothstep(0.35, 0.8, c2 + sunDot * 0.45));
      col = mix(col, cloudShade, density * horizonFade * uCloudAlpha);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SkyAndLighting: React.FC<SkyAndLightingProps> = ({ smoothProgress }) => {
  const skyRef = useRef<THREE.Mesh>(null);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const bounceLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);

  const uniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color('#47425d') },
      uMidColor: { value: new THREE.Color('#c97d7d') },
      uHorizonColor: { value: new THREE.Color('#ffe0a8') },
      uSunColor: { value: new THREE.Color('#ffd48c') },
      uCloudLit: { value: new THREE.Color('#ffdfc4') },
      uCloudShadow: { value: new THREE.Color('#8e6478') },
      uSunDir: { value: new THREE.Vector3(-0.55, 0.2, -0.82) },
      uCloudAlpha: { value: 0.72 },
      uTime: { value: 0 }
    }),
    []
  );

  // Palette checkpoints matching reference screenshots
  const cSunsetTop = useMemo(() => new THREE.Color('#47425e'), []);
  const cSunsetMid = useMemo(() => new THREE.Color('#cc7f7c'), []);
  const cSunsetHor = useMemo(() => new THREE.Color('#ffe0a8'), []);
  const cSunsetCloudLit = useMemo(() => new THREE.Color('#ffe1c4'), []);
  const cSunsetCloudShd = useMemo(() => new THREE.Color('#7f596f'), []);

  const cLuxTop = useMemo(() => new THREE.Color('#5a516f'), []);
  const cLuxMid = useMemo(() => new THREE.Color('#de8f7b'), []);
  const cLuxHor = useMemo(() => new THREE.Color('#ffcf9e'), []);
  const cLuxCloudLit = useMemo(() => new THREE.Color('#ffd3b6'), []);
  const cLuxCloudShd = useMemo(() => new THREE.Color('#926270'), []);

  const cCloudTop = useMemo(() => new THREE.Color('#eabcc4'), []);
  const cCloudMid = useMemo(() => new THREE.Color('#f7dad8'), []);
  const cCloudHor = useMemo(() => new THREE.Color('#fff1ee'), []);
  const cCloudLit2 = useMemo(() => new THREE.Color('#ffffff'), []);
  const cCloudShd2 = useMemo(() => new THREE.Color('#e0b3ba'), []);

  const cDayTop = useMemo(() => new THREE.Color('#2784cf'), []);
  const cDayMid = useMemo(() => new THREE.Color('#6dc2f0'), []);
  const cDayHor = useMemo(() => new THREE.Color('#d7effc'), []);
  const cDayCloudLit = useMemo(() => new THREE.Color('#ffffff'), []);
  const cDayCloudShd = useMemo(() => new THREE.Color('#bdddf0'), []);

  const fogColor = useMemo(() => new THREE.Color('#d2938e'), []);
  const sunSunset = useMemo(() => new THREE.Vector3(-0.55, 0.2, -0.82), []);
  const sunDay = useMemo(() => new THREE.Vector3(0.42, 0.55, -0.72), []);

  useFrame(({ camera, scene, clock }) => {
    uniforms.uTime.value = clock.getElapsedTime();
    if (skyRef.current) {
      skyRef.current.position.copy(camera.position);
    }

    const p = smoothProgress;

    if (p < 0.4) {
      uniforms.uTopColor.value.copy(cSunsetTop);
      uniforms.uMidColor.value.copy(cSunsetMid);
      uniforms.uHorizonColor.value.copy(cSunsetHor);
      uniforms.uCloudLit.value.copy(cSunsetCloudLit);
      uniforms.uCloudShadow.value.copy(cSunsetCloudShd);
      uniforms.uSunDir.value.copy(sunSunset);
      uniforms.uCloudAlpha.value = 0.72;
      fogColor.set('#cf9290');
    } else if (p < 0.62) {
      const t = (p - 0.4) / 0.22;
      uniforms.uTopColor.value.lerpColors(cSunsetTop, cLuxTop, t);
      uniforms.uMidColor.value.lerpColors(cSunsetMid, cLuxMid, t);
      uniforms.uHorizonColor.value.lerpColors(cSunsetHor, cLuxHor, t);
      uniforms.uCloudLit.value.lerpColors(cSunsetCloudLit, cLuxCloudLit, t);
      uniforms.uCloudShadow.value.lerpColors(cSunsetCloudShd, cLuxCloudShd, t);
      uniforms.uSunDir.value.copy(sunSunset);
      uniforms.uCloudAlpha.value = 0.74;
      fogColor.lerpColors(new THREE.Color('#cf9290'), new THREE.Color('#dc9b82'), t);
    } else if (p < 0.85) {
      const t = THREE.MathUtils.clamp((p - 0.62) / 0.16, 0, 1);
      uniforms.uTopColor.value.lerpColors(cLuxTop, cCloudTop, t);
      uniforms.uMidColor.value.lerpColors(cLuxMid, cCloudMid, t);
      uniforms.uHorizonColor.value.lerpColors(cLuxHor, cCloudHor, t);
      uniforms.uCloudLit.value.lerpColors(cLuxCloudLit, cCloudLit2, t);
      uniforms.uCloudShadow.value.lerpColors(cLuxCloudShd, cCloudShd2, t);
      uniforms.uSunDir.value.lerpVectors(sunSunset, sunDay, t * 0.4);
      uniforms.uCloudAlpha.value = 0.82;
      fogColor.lerpColors(new THREE.Color('#e2b1b2'), new THREE.Color('#f7efef'), t);
    } else {
      const t = THREE.MathUtils.clamp((p - 0.85) / 0.08, 0, 1);
      uniforms.uTopColor.value.lerpColors(cCloudTop, cDayTop, t);
      uniforms.uMidColor.value.lerpColors(cCloudMid, cDayMid, t);
      uniforms.uHorizonColor.value.lerpColors(cCloudHor, cDayHor, t);
      uniforms.uCloudLit.value.lerpColors(cCloudLit2, cDayCloudLit, t);
      uniforms.uCloudShadow.value.lerpColors(cCloudShd2, cDayCloudShd, t);
      uniforms.uSunDir.value.lerpVectors(sunSunset, sunDay, 0.4 + t * 0.6);
      uniforms.uCloudAlpha.value = THREE.MathUtils.lerp(0.82, 0.9, t);
      fogColor.lerpColors(new THREE.Color('#f7efef'), new THREE.Color('#cde8f9'), t);
    }

    if (scene.fog && scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(fogColor);
      scene.fog.density = p > 0.77 && p < 0.87 ? 0.015 : p >= 0.87 ? 0.005 : 0.0068;
    }

    if (dirLightRef.current) {
      const isDay = p > 0.85;
      dirLightRef.current.color.set(isDay ? '#fffdf7' : '#ffd2b0');
      dirLightRef.current.intensity = isDay ? 2.15 : 1.75;
    }

    if (bounceLightRef.current) {
      const isDay = p > 0.85;
      bounceLightRef.current.color.set(isDay ? '#b8defa' : '#d28fa3');
      bounceLightRef.current.intensity = isDay ? 0.65 : 0.55;
    }

    if (hemiLightRef.current) {
      const isDay = p > 0.85;
      hemiLightRef.current.color.set(isDay ? '#b2dfff' : '#ffd8cb');
      hemiLightRef.current.groundColor.set(isDay ? '#9eb8cd' : '#7b5569');
      hemiLightRef.current.intensity = isDay ? 1.2 : 1.0;
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#cf9290', 0.0068]} />

      <hemisphereLight ref={hemiLightRef} args={['#ffd8cb', '#7b5569', 1.0]} />

      <directionalLight
        ref={dirLightRef}
        position={[-28, 34, -20]}
        intensity={1.75}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={280}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={48}
        shadow-camera-bottom={-48}
        shadow-bias={-0.0004}
      />

      {/* Soft warm fill bounce from right so facades match pastel reference */}
      <directionalLight ref={bounceLightRef} position={[22, 16, 12]} intensity={0.55} />

      <mesh ref={skyRef} scale={[500, 500, 500]} frustumCulled={false}>
        <sphereGeometry args={[1, 36, 26]} />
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
