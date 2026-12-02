import * as THREE from 'three';

export function addImagePlane(scene, renderer, camera, options = {}){
    const textureLoader = new THREE.TextureLoader();
    const src = options.src ?? 'Images/IMG_GLORB.png';

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.MeshBasicMaterial({
        alphaTest: 0.5,
        side: THREE.DoubleSide,
    });

    const imagePlane = new THREE.Mesh(geometry, material);
    imagePlane.position.x = (Math.random() - 0.5) * 1.5;
    imagePlane.position.y = (Math.random() - 0.5) * 1.5;
    imagePlane.position.z = 0.5;
    

    const pngTexture = textureLoader.load(src, (texture) => {
        //match to the image
        const aspect = texture.image.width / texture.image.height;
        imagePlane.scale.set(aspect, 1, 1);
        renderer.render(scene, camera);
    });

    pngTexture.magFilter = THREE.NearestFilter; //lowresit
    material.map = pngTexture;


    imagePlane.userData.movable = true;
    imagePlane.userData.type = 'image';
    scene.add(imagePlane);

    return imagePlane;
}