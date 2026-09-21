import * as THREE from 'three';
import './style.css';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
document.querySelector('#scene').appendChild(renderer.domElement);
camera.position.z = 10;
const system = new THREE.Group();
scene.add(system);
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.12, 2), new THREE.MeshBasicMaterial({ color: 0x7be0bf, wireframe: true, transparent: true, opacity: 0.48 }));
system.add(core);
const positions = [];
for (let index = 0; index < 120; index += 1) { const radius = 2.2 + Math.random() * 4; const angle = Math.random() * Math.PI * 2; positions.push(Math.cos(angle) * radius, Math.sin(angle) * radius, (Math.random() - 0.5) * 6); }
const pointGeometry = new THREE.BufferGeometry(); pointGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
system.add(new THREE.Points(pointGeometry, new THREE.PointsMaterial({ color: 0xa4e5c8, size: 0.027, transparent: true, opacity: 0.7 })));
const spokes = [];
for (let index = 0; index < 22; index += 1) { const angle = Math.random() * Math.PI * 2; const radius = 2 + Math.random() * 3; spokes.push(0, 0, 0, Math.cos(angle) * radius, Math.sin(angle) * radius, (Math.random() - 0.5) * 4); }
const lineGeometry = new THREE.BufferGeometry(); lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(spokes, 3));
system.add(new THREE.LineSegments(lineGeometry, new THREE.LineBasicMaterial({ color: 0x4f9c8b, transparent: true, opacity: 0.24 })));
let pointerX = 0, pointerY = 0;
addEventListener('pointermove', event => { pointerX = event.clientX / innerWidth - 0.5; pointerY = event.clientY / innerHeight - 0.5; });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
function render(time = 0) { if (!reducedMotion) { system.rotation.y = time * 0.0001 + pointerX * 0.28; system.rotation.x = pointerY * 0.16; core.rotation.x = time * 0.00022; } renderer.render(scene, camera); requestAnimationFrame(render); }
render();
const menu = document.querySelector('.menu'), header = document.querySelector('header');
menu.addEventListener('click', () => { const isOpen = header.classList.toggle('nav-open'); menu.setAttribute('aria-expanded', String(isOpen)); });
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => { header.classList.remove('nav-open'); menu.setAttribute('aria-expanded', 'false'); }));
const modal = document.querySelector('#project-modal');
const fraud = { index: 'PROJECT 01 / ML & FINANCIAL SECURITY', title: 'FRAUD DETECTION &<br><em>RISK ANALYSIS.</em>', body: '<p class="modal-lead">A fraud-risk workflow using the IEEE-CIS Fraud Detection Dataset, covering 590K+ transactions. The work addresses class imbalance and supports investigation with explainable modelling rather than unsupported real-time claims.</p><div class="modal-grid"><div><b>APPROACH</b><p>Feature engineering, RobustScaler, SMOTE, model comparison, and risk-tier analysis.</p><b>IMPLEMENTATION</b><p>LightGBM, XGBoost, Isolation Forest, ROC-AUC, PR-AUC, fraud recall, F1, and SHAP explainability are included in the project scope.</p><b>KEY LEARNING</b><p>Fraud evaluation needs more than accuracy: imbalanced data requires careful recall- and precision-aware analysis.</p></div><img src="/assets/fraud-models.png" alt="Fraud detection model comparison"></div>' };
document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => { document.querySelector('#modal-index').textContent = fraud.index; document.querySelector('#modal-title').innerHTML = fraud.title; document.querySelector('#modal-content').innerHTML = fraud.body; modal.showModal(); modal.querySelector('.close').focus(); }));
modal.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
