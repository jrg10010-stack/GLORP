import { scene, camera, renderer, render } from './setup.js';
import { addLights } from './lights.js';
import { addBackground } from './background.js';
import { setupControls } from './controls.js';
import { createManager } from './manager.js';

import { updateShape } from './shapes.js'; // <-- NEW import

// 2. GRAB HTML PANEL ELEMENTS
const panel = document.getElementById('selection-panel');
const panelTitle = document.getElementById('panel-title');
const shapeControls = document.getElementById('shape-controls');
const colorSlider = document.getElementById('shape-color-slider');

// 3. SELECTION CALLBACK (runs whenever an item is selected or deselected)
function handleSelectionChange(selectedObject) {
  if (!selectedObject) {
    panel.style.display = 'none';
    return;
  }

  panel.style.display = 'block';
  const type = selectedObject.userData.type || 'item';
  panelTitle.textContent = `Edit ${type.toUpperCase()}`;

  if (type === 'shape') {
    shapeControls.style.display = 'block';
    colorSlider.value = selectedObject.userData.hue ?? 240;
  } else {
    shapeControls.style.display = 'none';
  }
}

// Run each piece to build the scene
addLights(scene);
addBackground(scene, renderer, camera);

const controls = setupControls(scene, camera, renderer, handleSelectionChange);
const manager = createManager(scene, renderer, camera, controls, handleSelectionChange);

// 3. Connect HTML buttons
document.getElementById('btn-add-cube').addEventListener('click', () => {
  manager.spawnCube();
});

document.getElementById('btn-add-text').addEventListener('click', () => {
  manager.spawnText();
});

document.getElementById('btn-add-image').addEventListener('click', () => {
  manager.spawnImage();
});

document.getElementById('btn-delete').addEventListener('click', () => {
  manager.deleteSelected();
});

document.getElementById('btn-export').addEventListener('click', () => {
  // 1. Temporarily hide gizmo arrows if an object is selected
  const selectedObject = controls.object;
  if (selectedObject) controls.detach();

  // 2. Render a clean frame without the arrows
  render();

  // 3. Convert canvas to PNG and trigger download
  const dataURL = renderer.domElement.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = 'y2k-poster.png';
  link.href = dataURL;
  link.click();

  // 4. Re-attach the gizmo arrows so you can keep editing
  if (selectedObject) {
    controls.attach(selectedObject);
    render();
  }
});

// Connect popup panel controls (Color slider + 5 style buttons)
colorSlider.addEventListener('input', (e) => {
  const selected = controls.object;
  if (selected && selected.userData.type === 'shape') {
    updateShape(selected, { hue: Number(e.target.value) });
    render();
  }
});

document.querySelectorAll('#shape-style-buttons button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = controls.object;
    if (selected && selected.userData.type === 'shape') {
      updateShape(selected, { style: btn.dataset.style });
      render();
    }
  });
});

// Draw the scene
render();