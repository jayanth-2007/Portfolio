import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function ThreeCore({ fallback }) {
  const container = useRef(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const host = container.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      setUnavailable(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;
    const system = new THREE.Group();
    scene.add(system);
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.8, 1),
      new THREE.MeshBasicMaterial({ color: 0xe2c27d, wireframe: true, transparent: true, opacity: 0.7 })
    );
    system.add(core);

    const positions = [];
    for (let i = 0; i < 120; i++) {
      const angle = i * 2.39996;
      const radius = 1.15 + (i % 5) * 0.32;
      positions.push(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.8, Math.sin(i * 1.7) * 0.8);
    }
    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    system.add(new THREE.Points(pointGeometry, new THREE.PointsMaterial({
      color: 0x78cbd0, size: 0.045, transparent: true, opacity: 0.85
    })));

    const spokes = [];
    for (let i = 0; i < 22; i++) {
      const angle = i * 2.39996;
      const radius = 1.15 + (i % 5) * 0.32;
      spokes.push(0, 0, 0, Math.cos(angle) * radius, Math.sin(angle) * radius * 0.8, Math.sin(i * 1.7) * 0.8);
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(spokes, 3));
    system.add(new THREE.LineSegments(lineGeometry, new THREE.LineBasicMaterial({
      color: 0x78cbd0, transparent: true, opacity: 0.22
    })));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    host.appendChild(renderer.domElement);
    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pointerX = 0;
    let pointerY = 0;
    let frame = 0;
    const move = event => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
    };
    const render = time => {
      if (!motion.matches) {
        system.rotation.y = Math.sin(time * 0.0004) * 0.3 + pointerX * 0.28;
        system.rotation.x = pointerY * 0.16;
        core.rotation.z = time * 0.00022;
      }
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    window.addEventListener('pointermove', move);
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', move);
      scene.traverse(object => {
        object.geometry?.dispose();
        if (object.material) object.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return unavailable ? fallback : <div ref={container} className="data-core" aria-label="Interactive animated data network" />;
}
