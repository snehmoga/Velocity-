import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';

function roundedBox(w, h, d, radius, material, segments = 4) {
  const shape = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + w - radius, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + radius);
  shape.lineTo(x + w, y + h - radius);
  shape.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  shape.lineTo(x + radius, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: d, bevelEnabled: true, bevelSegments: segments,
    steps: 1, bevelSize: radius * 0.42, bevelThickness: radius * 0.42, curveSegments: 8
  });
  geometry.center();
  return new THREE.Mesh(geometry, material);
}

function makeCar(color) {
  const car = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.72, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.12
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x17232d, metalness: 0.25, roughness: 0.12, transmission: 0.12,
    transparent: true, opacity: 0.94
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x11151a, roughness: 0.75 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x9ba3aa, metalness: 0.85, roughness: 0.22 });
  const lamp = new THREE.MeshStandardMaterial({ color: 0xeaf6ff, emissive: 0xc8eaff, emissiveIntensity: 1.8 });
  const tail = new THREE.MeshStandardMaterial({ color: 0x8f1720, emissive: 0x5c0610, emissiveIntensity: 0.9 });

  const body = roundedBox(4.35, 0.66, 1.72, 0.23, paint);
  body.position.y = 0.72;
  car.add(body);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.76, 1.42), glass);
  cabin.position.set(-0.05, 1.27, 0);
  cabin.scale.set(1, 0.88, 1);
  car.add(cabin);

  const roof = roundedBox(1.35, 0.12, 1.4, 0.08, paint);
  roof.position.set(-0.08, 1.68, 0);
  car.add(roof);
  for (const z of [-0.66, 0.66]) {
    const pillar1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.7, 0.1), paint);
    pillar1.position.set(-0.91, 1.28, z);
    pillar1.rotation.z = -0.28;
    car.add(pillar1);
    const pillar2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.7, 0.1), paint);
    pillar2.position.set(0.78, 1.28, z);
    pillar2.rotation.z = 0.24;
    car.add(pillar2);
  }

  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.78), dark);
  grille.position.set(2.18, 0.63, 0);
  car.add(grille);
  for (const z of [-0.59, 0.59]) {
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.34), lamp);
    head.position.set(2.13, 0.91, z);
    car.add(head);
    const rear = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.36), tail);
    rear.position.set(-2.13, 0.91, z);
    car.add(rear);
  }

  const wheels = [];
  for (const x of [-1.38, 1.38]) {
    for (const z of [-0.91, 0.91]) {
      const wheel = new THREE.Group();
      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.48, 0.25, 40),
        new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.82 })
      );
      tire.rotation.x = Math.PI / 2;
      wheel.add(tire);
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.29, 0.29, 0.265, 32),
        trim
      );
      rim.rotation.x = Math.PI / 2;
      wheel.add(rim);
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.105, 0.105, 0.28, 24),
        dark
      );
      hub.rotation.x = Math.PI / 2;
      wheel.add(hub);
      wheel.position.set(x, 0.5, z);
      car.add(wheel);
      wheels.push(wheel);
    }
  }
  car.userData.wheels = wheels;
  return car;
}

export default function CarScene({ color = '#d9dde2', onReady }) {
  const mountRef = useRef(null);
  const apiRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080a0e');
    scene.fog = new THREE.Fog('#080a0e', 10, 24);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(6.6, 3.4, 7.2);
    camera.lookAt(0, 0.7, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xdce8f7, 0x18202b, 1.65));
    const key = new THREE.DirectionalLight(0xe8f0ff, 3.4);
    key.position.set(4, 8, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6f9dce, 3.0);
    rim.position.set(-5, 4, -4);
    scene.add(rim);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0x10151d, roughness: 0.82 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    scene.add(floor);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(2.8, 64),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.scale.set(1.5, 0.52, 1);
    shadow.position.y = 0.005;
    scene.add(shadow);

    const car = makeCar(color);
    car.position.y = 0.04;
    scene.add(car);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
      camera.position.x = w < 650 ? 7.8 : 6.6;
      camera.position.y = w < 650 ? 3.6 : 3.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (event) => {
      const rect = mount.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.35;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.12;
    };
    mount.addEventListener('pointermove', onPointer);

    let frame;
    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      car.rotation.y += (pointerX - car.rotation.y) * 0.025;
      car.rotation.x += (-pointerY - car.rotation.x) * 0.025;
      car.position.y = 0.04 + Math.sin(t * 1.2) * 0.025;
      car.userData.wheels.forEach(w => { w.rotation.z = t * 0.03; });
      renderer.render(scene, camera);
    };
    animate();

    apiRef.current = {
      setColor: (nextColor) => {
        const next = new THREE.Color(nextColor);
        car.traverse(obj => {
          if (obj.isMesh && obj.material?.clearcoat !== undefined) obj.material.color.copy(next);
        });
      },
      spin: () => gsap.to(car.rotation, { y: car.rotation.y + Math.PI * 2, duration: 1.5, ease: 'power2.inOut' }),
      reset: () => gsap.to(car.rotation, { x: 0, y: 0, duration: 0.8, ease: 'power3.out' })
    };
    onReady?.(apiRef.current);

    const intro = gsap.from(car.position, { y: -0.8, duration: 1.25, ease: 'power3.out' });
    gsap.from(camera.position, { z: 10, duration: 1.5, ease: 'power3.out' });

    return () => {
      cancelAnimationFrame(frame);
      intro.kill();
      observer.disconnect();
      mount.removeEventListener('pointermove', onPointer);
      renderer.dispose();
      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => m.dispose());
        }
      });
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    apiRef.current?.setColor(color);
  }, [color]);

  return <div className="scene" ref={mountRef} aria-label="Interactive 3D car model" />;
}