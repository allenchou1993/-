import * as THREE from 'three';

export type AppState = 'CHAOS' | 'FORMED';

export interface OrnamentData {
  id: number;
  chaosPos: THREE.Vector3;
  targetPos: THREE.Vector3;
  color: THREE.Color;
  scale: number;
  speed: number; // For varying lerp speeds
  type: 'box' | 'ball' | 'light';
}

export interface FoliageData {
  positions: Float32Array; // Current positions for buffer
  chaosPositions: Float32Array;
  targetPositions: Float32Array;
  colors: Float32Array;
}
