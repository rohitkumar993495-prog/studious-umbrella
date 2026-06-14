import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Setup scene, camera, renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB); // Sky blue
scene.fog = new THREE.Fog(0x87CEEB, 20, 100);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 15);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 2, 0);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(10, 20, 10);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
scene.add(dirLight);

// Environment (Ground)
const groundGeometry = new THREE.PlaneGeometry(100, 100);
const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x3b7e32 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Some simple trees
function createTree(x, z) {
  const treeGroup = new THREE.Group();

  // Trunk
  const trunkGeo = new THREE.CylinderGeometry(0.2, 0.3, 1.5);
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x8b5a2b });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = 0.75;
  trunk.castShadow = true;
  treeGroup.add(trunk);

  // Leaves
  const leavesGeo = new THREE.ConeGeometry(1, 2.5, 8);
  const leavesMat = new THREE.MeshLambertMaterial({ color: 0x228b22 });
  const leaves = new THREE.Mesh(leavesGeo, leavesMat);
  leaves.position.y = 2.25;
  leaves.castShadow = true;
  treeGroup.add(leaves);

  treeGroup.position.set(x, 0, z);
  scene.add(treeGroup);
}

for(let i=0; i<20; i++) {
    const x = (Math.random() - 0.5) * 80;
    const z = (Math.random() - 0.5) * 80;
    if (Math.abs(x) > 5 || Math.abs(z) > 5) { // Leave space in middle for dinosaur
        createTree(x, z);
    }
}


// Create a primitive Dinosaur
const dinoGroup = new THREE.Group();

const dinoMaterial = new THREE.MeshLambertMaterial({ color: 0x4B5320 }); // Dark green/brown

// Body
const bodyGeo = new THREE.BoxGeometry(2, 1.5, 4);
const body = new THREE.Mesh(bodyGeo, dinoMaterial);
body.position.y = 2.5;
body.castShadow = true;
dinoGroup.add(body);

// Neck
const neckGeo = new THREE.BoxGeometry(0.8, 2, 0.8);
const neck = new THREE.Mesh(neckGeo, dinoMaterial);
neck.position.set(0, 3.5, 1.5);
neck.rotation.x = Math.PI / 6;
neck.castShadow = true;
dinoGroup.add(neck);

// Head
const headGeo = new THREE.BoxGeometry(1.2, 1, 1.5);
const head = new THREE.Mesh(headGeo, dinoMaterial);
head.position.set(0, 4.5, 2.2);
head.castShadow = true;
dinoGroup.add(head);

// Tail
const tailGeo = new THREE.BoxGeometry(0.6, 0.6, 3);
const tail = new THREE.Mesh(tailGeo, dinoMaterial);
tail.position.set(0, 2.5, -2.5);
tail.rotation.x = -Math.PI / 8;
tail.castShadow = true;
dinoGroup.add(tail);

// Legs
const legGeo = new THREE.BoxGeometry(0.6, 1.5, 0.6);
const legs = [];

const fl = new THREE.Mesh(legGeo, dinoMaterial); fl.position.set(0.8, 0.75, 1); dinoGroup.add(fl);
const fr = new THREE.Mesh(legGeo, dinoMaterial); fr.position.set(-0.8, 0.75, 1); dinoGroup.add(fr);
const bl = new THREE.Mesh(legGeo, dinoMaterial); bl.position.set(0.8, 0.75, -1); dinoGroup.add(bl);
const br = new THREE.Mesh(legGeo, dinoMaterial); br.position.set(-0.8, 0.75, -1); dinoGroup.add(br);
legs.push(fl, fr, bl, br);
legs.forEach(leg => leg.castShadow = true);

scene.add(dinoGroup);

// Animation Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  // Simple walking animation
  const walkSpeed = time * 5;
  fl.position.y = 0.75 + Math.abs(Math.sin(walkSpeed)) * 0.3;
  br.position.y = 0.75 + Math.abs(Math.sin(walkSpeed)) * 0.3;

  fr.position.y = 0.75 + Math.abs(Math.sin(walkSpeed + Math.PI)) * 0.3;
  bl.position.y = 0.75 + Math.abs(Math.sin(walkSpeed + Math.PI)) * 0.3;

  // Move dinosaur slightly
  dinoGroup.position.z = Math.sin(time * 0.5) * 2;

  controls.update();
  renderer.render(scene, camera);
}

// Window resize handling
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
