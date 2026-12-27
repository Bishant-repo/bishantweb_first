import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createMoonlitCloudTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(186, 230, 253, 0.24)');
    grad.addColorStop(0.36, 'rgba(56, 189, 248, 0.13)');
    grad.addColorStop(0.68, 'rgba(14, 116, 144, 0.05)');
    grad.addColorStop(1, 'rgba(5, 9, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function CloudscapeCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setWebglReady(false);
      return;
    }

    const isMobile = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    // Nocturnal rim-lighting for smoked glass orbs
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.55);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0x7dd3fc, 1.45);
    keyLight.position.set(6, 10, 10);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.0);
    rimLight.position.set(-8, -4, 6);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Multi-layer moonlit stratosphere clouds
    const cloudTexture = createMoonlitCloudTexture();
    const cloudCount = isMobile ? 14 : 24;
    const clouds: { sprite: THREE.Sprite; speed: number; baseY: number; amp: number; phase: number }[] = [];

    for (let i = 0; i < cloudCount; i++) {
      const mat = new THREE.SpriteMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0.28 + Math.random() * 0.26,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      const layer = i % 3;
      const spreadX = layer === 0 ? 22 : layer === 1 ? 18 : 14;
      const z = layer === 0 ? -9 - Math.random() * 4 : layer === 1 ? -4 - Math.random() * 3 : 0.5 + Math.random() * 2;
      const scale = layer === 0 ? 9 + Math.random() * 4 : layer === 1 ? 6 + Math.random() * 3 : 3.6 + Math.random() * 2;
      const y = (Math.random() - 0.5) * 9.5;
      sprite.position.set((Math.random() - 0.5) * spreadX, y, z);
      sprite.scale.set(scale * 1.5, scale * 0.9, 1);
      rootGroup.add(sprite);
      clouds.push({
        sprite,
        speed: (layer === 0 ? 0.14 : layer === 1 ? 0.22 : 0.32) * (i % 2 === 0 ? 1 : -1),
        baseY: y,
        amp: 0.25 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 2. Floating obsidian smoked-glass spheres catching glacier sky specular reflections
    const sphereGeo = new THREE.SphereGeometry(1, 24, 24);
    const sphereCount = isMobile ? 8 : 15;
    const spheres: {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      baseScale: number;
      speed: number;
      phase: number;
    }[] = [];

    for (let i = 0; i < sphereCount; i++) {
      const mat = new THREE.MeshPhysicalMaterial({
        color: i % 3 === 0 ? 0x0f2744 : i % 3 === 1 ? 0x11314d : 0x0b1f38,
        emissive: i % 2 === 0 ? 0x0369a1 : 0x0e7490,
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.58 + Math.random() * 0.22,
        roughness: 0.12,
        metalness: 0.28,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      const angle = (i / sphereCount) * Math.PI * 2 + Math.random() * 0.35;
      const radius = 4.6 + Math.random() * 4.6;
      const x = Math.cos(angle) * radius * 1.28;
      const y = Math.sin(angle) * radius * 0.74;
      const z = -2.5 + Math.random() * 3.8;
      const r = 0.16 + Math.random() * 0.34;
      mesh.scale.setScalar(r);
      mesh.position.set(x, y, z);
      rootGroup.add(mesh);
      spheres.push({
        mesh,
        basePos: new THREE.Vector3(x, y, z),
        baseScale: r,
        speed: 0.4 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 3. Luminous sky-cyan network constellation
    const nodeCount = isMobile ? 26 : 52;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3.1 + Math.random() * 7.0;
      nodePositions[i * 3] = Math.cos(angle) * radius * 1.32;
      nodePositions[i * 3 + 1] = Math.sin(angle) * radius * 0.82;
      nodePositions[i * 3 + 2] = -3.5 + Math.random() * 5;
      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.0052,
        y: (Math.random() - 0.5) * 0.0042,
        z: (Math.random() - 0.5) * 0.003,
      });
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: isMobile ? 0.085 : 0.095,
      transparent: true,
      opacity: 0.72,
    });
    const pointCloud = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(pointCloud);

    const maxLinks = nodeCount * 4;
    const linePositions = new Float32Array(maxLinks * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2,
    });
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(networkLines);

    // 4. Precision orbital rings
    const createOrbitalRing = (rx: number, ry: number, tiltX: number, tiltY: number, color: number, opacity: number) => {
      const curve = new THREE.EllipseCurve(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
      const pts = curve.getPoints(108).map((p) => new THREE.Vector3(p.x, p.y, 0));
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      const loop = new THREE.LineLoop(geo, mat);
      loop.rotation.set(tiltX, tiltY, 0);
      return loop;
    };

    const ringA = createOrbitalRing(5.1, 3.8, 0.28, -0.22, 0x38bdf8, 0.24);
    const ringB = createOrbitalRing(6.8, 5.0, -0.24, 0.18, 0x22d3ee, 0.16);
    rootGroup.add(ringA);
    rootGroup.add(ringB);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let scrollFactor = 0;
    let pulseEnergy = 0;
    let orbitSpinOffset = 0;
    let targetOrbitSpin = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 600), 1.2);
    };

    const onCloudPulse = () => {
      pulseEnergy = 1.0;
    };

    const onOrbitSpin = (e: Event) => {
      const custom = e as CustomEvent<{ delta: number }>;
      if (custom.detail && typeof custom.detail.delta === 'number') {
        targetOrbitSpin += custom.detail.delta * 0.004;
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('cloudscape:pulse', onCloudPulse);
    window.addEventListener('cloudscape:spin', onOrbitSpin);
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouseX += (targetMouseX - currentMouseX) * 0.045;
      currentMouseY += (targetMouseY - currentMouseY) * 0.045;
      orbitSpinOffset += (targetOrbitSpin - orbitSpinOffset) * 0.08;
      pulseEnergy *= 0.965;
      if (pulseEnergy < 0.002) pulseEnergy = 0;

      rootGroup.rotation.y = currentMouseX * 0.095 + orbitSpinOffset * 0.35;
      rootGroup.rotation.x = -currentMouseY * 0.06;
      camera.position.y = -scrollFactor * 1.4;
      camera.position.z = 14 + scrollFactor * 2.2 - pulseEnergy * 0.55;

      const cloudBoost = 1 + pulseEnergy * 2.6;
      for (const c of clouds) {
        c.sprite.position.x += c.speed * 0.012 * cloudBoost;
        if (c.sprite.position.x > 13) c.sprite.position.x = -13;
        if (c.sprite.position.x < -13) c.sprite.position.x = 13;
        c.sprite.position.y = c.baseY + Math.sin(t * 0.35 + c.phase) * c.amp;
      }

      for (const s of spheres) {
        const radialScale = 1 + pulseEnergy * 0.14;
        s.mesh.position.y = s.basePos.y * radialScale + Math.sin(t * s.speed + s.phase) * 0.28;
        s.mesh.position.x = s.basePos.x * radialScale + Math.cos(t * s.speed * 0.7 + s.phase) * 0.16;
        s.mesh.scale.setScalar(s.baseScale * (1 + pulseEnergy * 0.18));
      }

      ringA.rotation.z = t * 0.045 + orbitSpinOffset;
      ringB.rotation.z = -t * 0.032 - orbitSpinOffset * 0.7;
      (ringA.material as THREE.LineBasicMaterial).opacity = 0.22 + pulseEnergy * 0.38;
      (ringB.material as THREE.LineBasicMaterial).opacity = 0.16 + pulseEnergy * 0.3;

      const velBoost = 1 + pulseEnergy * 3.0;
      const posArr = pointsGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < nodeCount; i++) {
        posArr[i * 3] += nodeVelocities[i].x * velBoost;
        posArr[i * 3 + 1] += nodeVelocities[i].y * velBoost;
        posArr[i * 3 + 2] += nodeVelocities[i].z * velBoost;

        if (Math.abs(posArr[i * 3]) > 10.5) nodeVelocities[i].x *= -1;
        if (Math.abs(posArr[i * 3 + 1]) > 6.2) nodeVelocities[i].y *= -1;
        if (posArr[i * 3 + 2] > 2.2 || posArr[i * 3 + 2] < -4.2) nodeVelocities[i].z *= -1;
      }
      pointsGeo.attributes.position.needsUpdate = true;

      let segIndex = 0;
      const thresholdSq = (3.25 + pulseEnergy * 0.6) ** 2;
      for (let i = 0; i < nodeCount && segIndex < maxLinks; i++) {
        const ix = posArr[i * 3];
        const iy = posArr[i * 3 + 1];
        const iz = posArr[i * 3 + 2];
        for (let j = i + 1; j < nodeCount && segIndex < maxLinks; j++) {
          const dx = ix - posArr[j * 3];
          const dy = iy - posArr[j * 3 + 1];
          const dz = iz - posArr[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < thresholdSq) {
            const offset = segIndex * 6;
            linePositions[offset] = ix;
            linePositions[offset + 1] = iy;
            linePositions[offset + 2] = iz;
            linePositions[offset + 3] = posArr[j * 3];
            linePositions[offset + 4] = posArr[j * 3 + 1];
            linePositions[offset + 5] = posArr[j * 3 + 2];
            segIndex++;
          }
        }
      }
      lineMat.opacity = 0.2 + pulseEnergy * 0.28;
      lineGeo.setDrawRange(0, segIndex * 2);
      lineGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('cloudscape:pulse', onCloudPulse);
      window.removeEventListener('cloudscape:spin', onOrbitSpin);
      window.removeEventListener('resize', onResize);
      cloudTexture.dispose();
      sphereGeo.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle nocturnal atmospheric cloud drifts */}
      <div className="animate-cloud-slow absolute -top-24 -left-24 h-[460px] w-[620px] rounded-full bg-sky-500/10 blur-3xl" />
      <div className="animate-cloud-reverse absolute top-1/4 -right-28 h-[420px] w-[560px] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="animate-cloud-slow absolute -bottom-24 left-1/4 h-[360px] w-[640px] rounded-full bg-sky-400/8 blur-3xl" />

      {/* Three.js 3D Midnight Cloudscape layer */}
      {webglReady && <div ref={mountRef} className="absolute inset-0 h-full w-full opacity-95" />}
    </div>
  );
}
