import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

const loader = new FontLoader();

export function addText(scene, renderer, camera, options = {}, onCreated){
    const message = options.message ?? 'GLORB';
    const color = options.color ?? 0x00ff00;
    

    loader.load('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/fonts/helvetiker_bold.typeface.json', (font) => {

        const textGeometry = new TextGeometry(message, {
            font: font,
            size: 1,
            depth: 0.3,
            curveSegments: 4,
        });
        textGeometry.center();

        const textMaterial = new THREE.MeshStandardMaterial({ color: color });
        const textMesh = new THREE.Mesh(textGeometry, textMaterial);

        textMesh.position.x = (Math.random() - 0.5) * 1.5;
        textMesh.position.y = (Math.random() - 0.5) * 1.5;

        textMesh.userData.movable = true;
        textMesh.userData.type = 'text'; //for the master array
        scene.add(textMesh);


        if (onCreated) onCreated(textMesh);
        renderer.render(scene, camera);
    });

}