import * as THREE from 'three';

//sets up out textures! THREE is really powerful oh man
function createShapeMaterial(hue, style) {
  const color = new THREE.Color().setHSL(hue / 360, 1.0, 0.5);

  switch (style) {
    case 'flat':
      return new THREE.MeshBasicMaterial({ color });
    case 'shiny':
      return new THREE.MeshPhongMaterial({ color, shininess: 100, specular: 0xffffff });
    case 'glow': {
      const glowColor = color.clone().multiplyScalar(3.5);
      return new THREE.MeshBasicMaterial({ color: glowColor, toneMapped: false });
    }
    case 'wireframe':
      return new THREE.MeshBasicMaterial({ color, wireframe: true });
    case 'wireframe-glow': {
      const glowColor = color.clone().multiplyScalar(4.0);
      return new THREE.MeshBasicMaterial({ color: glowColor, wireframe: true, toneMapped: false });
    }
    default:
      return new THREE.MeshStandardMaterial({ color });
  }
}

export function addCube(scene, options ={}) {
  //new stuff now that we have textures
  const hue = options.hue ?? 240;
  const style = options.style ?? 'shiny';
 
  

  //CUBE TIME TEST 
  //----------------------------------------------------------------------//

  // 1. Geometry (width, height, depth)
  const geometry = new THREE.BoxGeometry(1, 1, 1);

  // 2. Material (MeshBasicMaterial doesn't need lights to be visible)
  //const material = new THREE.MeshBasicMaterial({ color: 0x0000ff });
  //NEW MATERIAL cause were adding lights standard material vs basic material
  const material = createShapeMaterial(hue, style);

  // 3. Mesh (combines shape + skin)
  const cube = new THREE.Mesh(geometry, material);

  cube.rotation.x = 0.5;
  cube.rotation.y = 0.5;

  cube.position.x = (Math.random() - 0.5) * 1.5;
  cube.position.y = (Math.random() - 0.5) * 1.5;



  // Put it in the scene (defaults to position 0, 0, 0)
  cube.userData.movable = true;
  cube.userData.type = 'shape'; //for the master array
  cube.userData.hue = hue;
  cube.userData.style = style;

  scene.add(cube);
  return cube;
}
//new thing to update it when changes are made
export function updateShape(mesh, {hue, style }) {
  if (hue !== undefined) mesh.userData.hue = hue;
  if (style !== undefined) mesh.userData.style = style;

  mesh.material.dispose(); //cleans old material from GPU memor - thanks Geminin i wouldnt have thought of that
  mesh.material = createShapeMaterial(mesh.userData.hue, mesh.userData.style);
}