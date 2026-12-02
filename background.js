import * as THREE from 'three';
import { render } from './setup.js';

export function addBackground(scene, renderer, camera) {
  const textureLoader = new THREE.TextureLoader();
  const skyTexture = textureLoader.load('Backgrounds/BG_SKY.png', () => {
    render(); // <-- Uses composer.render() so the background shows immediately!
  });

  skyTexture.magFilter = THREE.NearestFilter;
  skyTexture.colorSpace = THREE.SRGBColorSpace;

  const bgGeometry = new THREE.PlaneGeometry(17, 22);
  const bgMaterial = new THREE.MeshBasicMaterial({ map: skyTexture });
  const bgPlane = new THREE.Mesh(bgGeometry, bgMaterial);

  bgPlane.position.z = -5;
  scene.add(bgPlane);
}