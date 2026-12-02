import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const canvas = document.getElementById('canvas');

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);

const aspect = 8.5 / 11;
export const camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
camera.position.z = 5;

export const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  preserveDrawingBuffer: true
});
renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

// Post-processing Bloom
export const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(canvas.clientWidth, canvas.clientHeight),
  0.25,  // strength
  0.1,  // radius
  .2   // threshold (only things > 1.0 brightness glow!)
);
composer.addPass(bloomPass);

// Helper so any file can just call render()
export function render() {
  composer.render();
}