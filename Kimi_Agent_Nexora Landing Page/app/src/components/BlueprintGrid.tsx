import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
uniform float uTime;
varying vec2 vUv;
attribute vec3 basePosition;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

void main() {
  vec3 displaced = position;
  float noiseFreq = 0.4;
  float noiseAmp = 1.2;
  float n = snoise(vec3(basePosition.x * noiseFreq, basePosition.z * noiseFreq, uTime * 0.08));
  displaced.y += n * noiseAmp;
  vec4 modelViewPosition = modelViewMatrix * vec4(displaced, 1.0);
  gl_Position = projectionMatrix * modelViewPosition;
  vUv = uv;
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec3 uColor;
uniform vec3 uIntersectionColor;
varying vec2 vUv;

float gridLine(float coord, float width, float feather) {
  float p = coord / width;
  float f = fract(p);
  float line = smoothstep(0.0, feather, f) * smoothstep(1.0, 1.0 - feather, f);
  return pow(line, 0.6);
}

float intersectionDot(vec2 uv, float spacing, float size) {
  vec2 gridUv = fract(uv / spacing);
  float dist = distance(gridUv, vec2(0.5));
  return 1.0 - smoothstep(size * 0.5, size * 0.5 + 0.1, dist);
}

void main() {
  float gridScale = 22.0;
  vec2 gridUv = vUv * gridScale;
  gridUv += uTime * 0.015;

  float lineWidth = 0.03;
  float hLine = gridLine(gridUv.x, lineWidth, 0.04);
  float vLine = gridLine(gridUv.y, lineWidth, 0.04);
  float grid = max(hLine, vLine);
  grid *= 0.9;

  float dotMask = intersectionDot(gridUv, 1.0, 0.14);
  dotMask *= (0.6 + 0.4 * sin(uTime * 0.8));
  float intersection = dotMask * 0.6;

  vec3 finalColor = mix(uColor, uIntersectionColor, intersection);
  float alpha = grid + intersection;
  float viewFade = smoothstep(0.0, 0.3, vUv.y);
  alpha *= viewFade;
  finalColor *= smoothstep(0.0, 0.15, alpha);

  gl_FragColor = vec4(finalColor, alpha * 0.95);
}
`;

export default function BlueprintGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 8, 8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const geometry = new THREE.PlaneGeometry(20, 20, 64, 64);
    const positions = geometry.attributes.position;
    const basePositions = new Float32Array(positions.count * 3);
    for (let i = 0; i < positions.count * 3; i++) {
      basePositions[i] = positions.array[i];
    }
    geometry.setAttribute('basePosition', new THREE.BufferAttribute(basePositions, 3));

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#b0c4de') },
        uIntersectionColor: { value: new THREE.Color('#00f0ff') },
      },
      wireframe: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      transparent: true,
    });

    const gridGroup = new THREE.Group();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    gridGroup.add(mesh);
    scene.add(gridGroup);

    // Drag interaction
    let isDragging = false;
    let previousMouse = { x: 0, y: 0 };
    let rotation = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      previousMouse = { x: e.clientX, y: e.clientY };
      container.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMouse.x;
      const deltaY = e.clientY - previousMouse.y;
      rotation.y += deltaX * 0.005;
      rotation.x += deltaY * 0.005;
      rotation.x = Math.max(-0.5, Math.min(0.5, rotation.x));
      previousMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.style.cursor = 'grab';

    const clock = new THREE.Clock();

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      material.uniforms.uTime.value = elapsed;

      // Smooth rotation
      gridGroup.rotation.y += (rotation.y - gridGroup.rotation.y) * 0.05;
      gridGroup.rotation.x += (rotation.x - gridGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0"
      style={{ touchAction: 'none' }}
    />
  );
}
