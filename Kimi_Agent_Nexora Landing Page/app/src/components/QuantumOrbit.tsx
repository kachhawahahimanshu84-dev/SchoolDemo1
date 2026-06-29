import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function getPointsOnSphere(numPoints: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < numPoints; i++) {
    const y = 1 - (i / (numPoints - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return points;
}

interface QuantumOrbitProps {
  scrollVelocityRef: React.MutableRefObject<number>;
  activeColor?: string;
}

export default function QuantumOrbit({ scrollVelocityRef }: QuantumOrbitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const size = 7;
    const aspect = container.clientWidth / container.clientHeight;
    const camera = new THREE.OrthographicCamera(
      -size * aspect,
      size * aspect,
      size,
      -size,
      0.1,
      100
    );
    camera.position.set(-10, 6, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    const spherePoints = getPointsOnSphere(300, 3);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.06,
    });

    const lineConfigs = [
      { scale: [2.1, 1.5, 2.1], rotZ: 0 },
      { scale: [1.8, 1.4, 1.8], rotZ: Math.PI / 3 },
      { scale: [1.5, 1.2, 1.5], rotZ: Math.PI / 4 },
    ];

    lineConfigs.forEach((cfg) => {
      const geometry = new THREE.BufferGeometry().setFromPoints(spherePoints);
      const line = new THREE.Line(geometry, lineMaterial);
      line.rotation.z = cfg.rotZ;
      line.scale.set(cfg.scale[0], cfg.scale[1], cfg.scale[2]);
      orbGroup.add(line);
    });

    // Ray line for burst
    const rayLinePositions = new Float32Array(300 * 3);
    const rayLineGeometry = new THREE.BufferGeometry();
    rayLineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(rayLinePositions, 3)
    );
    const rayLineMaterial = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0,
    });
    const rayLineMesh = new THREE.Line(rayLineGeometry, rayLineMaterial);
    rayLineMesh.visible = false;
    scene.add(rayLineMesh);

    // State
    const mouseRay = {
      pos: new THREE.Vector3(),
      prevPos: new THREE.Vector3(),
      speed: 0,
      raycaster: new THREE.Raycaster(),
    };
    const rayLine = {
      visible: false,
      numPoints: 0,
      angle: 0,
      targetPos: new THREE.Vector3(),
      currentPos: new THREE.Vector3(),
    };
    const burstState = {
      isActive: false,
      progress: 0,
    };

    const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRay.prevPos.copy(mouseRay.pos);
      const pointer = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      mouseRay.raycaster.setFromCamera(pointer, camera);
      mouseRay.raycaster.ray.intersectPlane(planeZ, mouseRay.pos);
      mouseRay.speed = mouseRay.pos.distanceTo(mouseRay.prevPos);
    };

    const onClick = () => {
      burstState.isActive = true;
      burstState.progress = 0;
      rayLine.numPoints = 0;
      rayLine.visible = true;
      rayLineMaterial.opacity = 1;
      rayLine.angle = Math.random() * Math.PI * 2;
      rayLine.targetPos.copy(mouseRay.pos);
      orbGroup.position.set(0, 0, 0);
      orbGroup.scale.set(1, 1, 1);
      orbGroup.rotation.set(0, 0, 0);
      rayLineMesh.visible = true;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('click', onClick);

    const clock = new THREE.Clock();

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const time = clock.getElapsedTime() * 1000;

      // Spin from scroll velocity
      const sv = scrollVelocityRef.current;
      const targetRotX = time * 0.0001 + sv * 3;
      const targetRotY = time * 0.0001 + sv * 3;
      orbGroup.rotation.x += (targetRotX - orbGroup.rotation.x) * 0.05;
      orbGroup.rotation.y += (targetRotY - orbGroup.rotation.y) * 0.05;

      // Burst update
      if (burstState.isActive) {
        burstState.progress += 0.02;
        if (rayLine.numPoints < 300) {
          const idx = rayLine.numPoints;
          const offset = idx * 3;
          rayLinePositions[offset] = rayLine.targetPos.x;
          rayLinePositions[offset + 1] = rayLine.targetPos.y;
          rayLinePositions[offset + 2] = rayLine.targetPos.z;
          rayLine.numPoints++;
        }
        rayLine.currentPos.lerp(rayLine.targetPos, 0.1);
        orbGroup.position.x = Math.cos(rayLine.angle) * 5;
        orbGroup.position.z = Math.sin(rayLine.angle) * 5;
        const s = 1 + Math.pow(burstState.progress, 2) * 60;
        orbGroup.scale.set(s, s, s);
        rayLineMaterial.opacity = Math.max(0, 1 - Math.pow(burstState.progress, 0.6));
        if (burstState.progress >= 1) {
          burstState.isActive = false;
          rayLineMesh.visible = false;
        }
        rayLineGeometry.attributes.position.needsUpdate = true;
        rayLineGeometry.setDrawRange(0, rayLine.numPoints);
      }

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      const a = w / h;
      camera.left = -size * a;
      camera.right = size * a;
      camera.top = size;
      camera.bottom = -size;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('click', onClick);
      renderer.dispose();
      rayLineGeometry.dispose();
      rayLineMaterial.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollVelocityRef]);

  return <div ref={containerRef} className="absolute inset-0 z-0" />;
}
