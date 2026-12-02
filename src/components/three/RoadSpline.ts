import * as THREE from 'three';

/**
 * Shared Catmull-Rom road spline for the scooter ride from Eiffel Tower (-42)
 * through Paris Cafe Square (-95) and Luxembourg Avenue (-148).
 */
export const SCOOTER_PATH_POINTS = [
  new THREE.Vector3(-2.6, 0.05, -42),
  new THREE.Vector3(-1.2, 0.05, -56),
  new THREE.Vector3(1.4, 0.05, -72),
  new THREE.Vector3(0.4, 0.05, -92),
  new THREE.Vector3(-1.8, 0.05, -112),
  new THREE.Vector3(-0.6, 0.05, -132),
  new THREE.Vector3(0.0, 0.05, -148)
];

export const scooterCurve = new THREE.CatmullRomCurve3(SCOOTER_PATH_POINTS, false, 'catmullrom', 0.5);

export interface CameraKeyframe {
  p: number;
  pos: THREE.Vector3;
  look: THREE.Vector3;
}

/**
 * Master camera choreography keyframes matching the reference journey:
 * 0.00      Home: Paris riverbank overlooking river, bridge, Eiffel Tower & standing character
 * 0.20      About: Facing Eiffel Tower base arches with character & parked scooter on right
 * 0.29-0.55 Scooter ride: Chase cam behind rider along winding pink road -> Skills avenue
 * 0.59      Monument Ascent: Looking up at Golden Victory Statue into clouds
 * 0.63-0.76 Cloud Gallery: Floating high above billowing pink/peach clouds
 * 0.78-0.86 Skydiving: Top-behind angle following free-falling character through white clouds
 * 0.90-1.00 Contact Plaza: Daytime blue sky facing Chrome Atomium & GET IN TOUCH plaza
 */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { p: 0.0, pos: new THREE.Vector3(3.1, 2.55, 4.2), look: new THREE.Vector3(-2.6, 3.6, -34) },
  { p: 0.09, pos: new THREE.Vector3(1.6, 2.75, -8.5), look: new THREE.Vector3(-3.0, 3.8, -44) },
  { p: 0.16, pos: new THREE.Vector3(-2.2, 2.35, -28.0), look: new THREE.Vector3(-4.2, 4.2, -52) },
  { p: 0.2, pos: new THREE.Vector3(-2.8, 2.2, -33.2), look: new THREE.Vector3(-4.5, 4.6, -54) },
  { p: 0.26, pos: new THREE.Vector3(-2.4, 2.1, -37.0), look: new THREE.Vector3(-3.0, 2.4, -52) },
  // Scooter ride keyframes aligned with scooterCurve
  { p: 0.31, pos: new THREE.Vector3(-1.5, 2.25, -49.5), look: new THREE.Vector3(0.4, 1.8, -64) },
  { p: 0.38, pos: new THREE.Vector3(1.0, 2.3, -64.5), look: new THREE.Vector3(1.1, 1.9, -82) },
  { p: 0.45, pos: new THREE.Vector3(0.6, 2.35, -86.0), look: new THREE.Vector3(-1.2, 2.1, -106) },
  { p: 0.52, pos: new THREE.Vector3(-1.5, 2.35, -112.0), look: new THREE.Vector3(-0.7, 2.4, -134) },
  { p: 0.56, pos: new THREE.Vector3(-0.5, 2.35, -134.0), look: new THREE.Vector3(0.0, 4.8, -153) },
  // Ascent past Golden Victory Statue
  { p: 0.6, pos: new THREE.Vector3(0.0, 11.5, -145.5), look: new THREE.Vector3(0.0, 19.5, -155) },
  // Cloud Project Gallery altitude
  { p: 0.65, pos: new THREE.Vector3(0.0, 31.0, -162.0), look: new THREE.Vector3(0.0, 30.2, -184) },
  { p: 0.76, pos: new THREE.Vector3(0.0, 31.0, -166.0), look: new THREE.Vector3(0.0, 30.0, -188) },
  // Skydiving free-fall
  { p: 0.8, pos: new THREE.Vector3(0.0, 29.0, -198.0), look: new THREE.Vector3(0.0, 20.5, -206) },
  { p: 0.85, pos: new THREE.Vector3(0.0, 17.0, -214.0), look: new THREE.Vector3(0.0, 9.5, -222) },
  // Landing into Brussels Atomium Contact Plaza
  { p: 0.91, pos: new THREE.Vector3(0.0, 4.4, -238.0), look: new THREE.Vector3(0.0, 7.6, -276) },
  { p: 0.96, pos: new THREE.Vector3(0.0, 3.2, -246.0), look: new THREE.Vector3(0.0, 8.2, -278) },
  { p: 1.0, pos: new THREE.Vector3(0.0, 3.2, -246.0), look: new THREE.Vector3(0.0, 8.2, -278) }
];

export function sampleCameraRig(
  progress: number,
  outPos: THREE.Vector3,
  outLook: THREE.Vector3
) {
  const p = Math.min(1, Math.max(0, progress));
  let i = 0;
  while (i < CAMERA_KEYFRAMES.length - 2 && p > CAMERA_KEYFRAMES[i + 1].p) {
    i++;
  }
  const a = CAMERA_KEYFRAMES[i];
  const b = CAMERA_KEYFRAMES[i + 1];
  const span = Math.max(0.0001, b.p - a.p);
  const t = THREE.MathUtils.smoothstep((p - a.p) / span, 0, 1);

  outPos.lerpVectors(a.pos, b.pos, t);
  outLook.lerpVectors(a.look, b.look, t);
}
