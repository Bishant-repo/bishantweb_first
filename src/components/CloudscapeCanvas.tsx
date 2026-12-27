import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createCharcoalMistTexture(): THREE.CanvasTexture {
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
    grad.addColorStop(0, 'rgba(209, 178, 111, 0.14)');
    grad.addColorStop(0.38, 'rgba(130, 126, 118, 0.09)');
    grad.addColorStop(0.7, 'rgba(74, 74, 79, 0.04)');
    grad.addColorStop(1, 'rgba(28, 28, 30, 0)');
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

    // Warm champagne-gold & alabaster studio lighting
    const ambientLight = new THREE.AmbientLight(0xd4d4d8, 0.48);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0xf5f0e1, 1.25);
    keyLight.position.set(6, 10, 10);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xd1b26f, 0.95);
    rimLight.position.set(-8, -4, 6);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Subtle warm charcoal-gold atmospheric clouds
    const cloudTexture = createCharcoalMistTexture();
    const cloudCount = isMobile ? 12 : 20;
    const clouds: { sprite: THREE.Sprite; speed: number; baseY: number; amp: number; phase: number }[] = [];

    for (let i = 0; i < cloudCount; i++) {
      const mat = new THREE.SpriteMaterial({
        map: cloudTexture,
        transparent: true,
        opacity: 0.22 + Math.random() * 0.22,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      const layer = i % 3;
      const spreadX = layer === 0 ? 22 : layer === 1 ? 18 : 14;
      const z = layer === 0 ? -9 - Math.random() * 4 : layer === 1 ? -4 - Math.random() * 3 : 0.5 + Math.random() * 2;
      const scale = layer === 0 ? 9 + Math.random() * 4 : layer === 1 ? 6 + Math.random() * 3 : 3.5 + Math.random() * 2;
      const y = (Math.random() - 0.5) * 9.5;
      sprite.position.set((Math.random() - 0.5) * spreadX, y, z);
      sprite.scale.set(scale * 1.5, scale * 0.9, 1);
      rootGroup.add(sprite);
      clouds.push({
        sprite,
        speed: (layer === 0 ? 0.12 : layer === 1 ? 0.19 : 0.28) * (i % 2 === 0 ? 1 : -1),
        baseY: y,
        amp: 0.24 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 2. Matte graphite & brushed-gold metallic orbs
    const sphereGeo = new THREE.SphereGeometry(1, 24, 24);
    const sphereCount = isMobile ? 7 : 13;
    const spheres: {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      baseScale: number;
      speed: number;
      phase: number;
    }[] = [];

    for (let i = 0; i < sphereCount; i++) {
      const isGoldAccent = i % 4 === 0;
      const mat = new THREE.MeshPhysicalMaterial({
        color: isGoldAccent ? 0x8f7744 : 0x2e2e32,
        emissive: isGoldAccent ? 0xd1b26f : 0x3a3a40,
        emissiveIntensity: isGoldAccent ? 0.18 : 0.08,
        transparent: true,
        opacity: isGoldAccent ? 0.52 : 0.62,
        roughness: isGoldAccent ? 0.24 : 0.3,
        metalness: isGoldAccent ? 0.72 : 0.35,
        clearcoat: 0.7,
      });
      const mesh = new THREE.Mesh(sphereGeo, mat);
      const angle = (i / sphereCount) * Math.PI * 2 + Math.random() * 0.35;
      const radius = 4.6 + Math.random() * 4.6;
      const x = Math.cos(angle) * radius * 1.28;
      const y = Math.sin(angle) * radius * 0.74;
      const z = -2.5 + Math.random() * 3.8;
      const r = 0.14 + Math.random() * 0.3;
      mesh.scale.setScalar(r);
      mesh.position.set(x, y, z);
      rootGroup.add(mesh);
      spheres.push({
        mesh,
        basePos: new THREE.Vector3(x, y, z),
        baseScale: r,
        speed: 0.36 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 3. Fine brushed-gold & warm alabaster network constellation
    const nodeCount = isMobile ? 22 : 42;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3.2 + Math.random() * 6.8;
      nodePositions[i * 3] = Math.cos(angle) * radius * 1.32;
      nodePositions[i * 3 + 1] = Math.sin(angle) * radius * 0.82;
      nodePositions[i * 3 + 2] = -3.5 + Math.random() * 5;
      nodeVelocities.push({
        x: (Math.random() - 0.5) * 0.0045,
        y: (Math.random() - 0.5) * 0.0038,
        z: (Math.random() - 0.5) * 0.0028,
      });
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0xd1b26f,
      size: isMobile ? 0.075 : 0.085,
      transparent: true,
      opacity: 0.58,
    });
    const pointCloud = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(pointCloud);

    const maxLinks = nodeCount * 4;
    const linePositions = new Float32Array(maxLinks * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xd1b26f,
      transparent: true,
      opacity: 0.14,
    });
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(networkLines);

    // 4. Precision brushed-gold & pewter orbital arcs
    const createOrbitalRing = (rx: number, ry: number, tiltX: number, tiltY: number, color: number, opacity: number) => {
      const curve = new THREE.EllipseCurve(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
      const pts = curve.getPoints(108).map((p) => new THREE.Vector3(p.x, p.y, 0));
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      const loop = new THREE.LineLoop(geo, mat);
      loop.rotation.set(tiltX, tiltY, 0);
      return loop;
    };

    const ringA = createOrbitalRing(5.1, 3.8, 0.28, -0.22, 0xd1b26f, 0.22);
    const ringB = createOrbitalRing(6.8, 5.0, -0.24, 0.18, 0x7c7c85, 0.16);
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

      rootGroup.rotation.y = currentMouseX * 0.09 + orbitSpinOffset * 0.35;
      rootGroup.rotation.x = -currentMouseY * 0.055;
      camera.position.y = -scrollFactor * 1.4;
      camera.position.z = 14 + scrollFactor * 2.2 - pulseEnergy * 0.55;

      const cloudBoost = 1 + pulseEnergy * 2.4;
      for (const c of clouds) {
        c.sprite.position.x += c.speed * 0.012 * cloudBoost;
        if (c.sprite.position.x > 13) c.sprite.position.x = -13;
        if (c.sprite.position.x < -13) c.sprite.position.x = 13;
        c.sprite.position.y = c.baseY + Math.sin(t * 0.35 + c.phase) * c.amp;
      }

      for (const s of spheres) {
        const radialScale = 1 + pulseEnergy * 0.14;
        s.mesh.position.y = s.basePos.y * radialScale + Math.sin(t * s.speed + s.phase) * 0.26;
        s.mesh.position.x = s.basePos.x * radialScale + Math.cos(t * s.speed * 0.7 + s.phase) * 0.15;
        s.mesh.scale.setScalar(s.baseScale * (1 + pulseEnergy * 0.18));
      }

      ringA.rotation.z = t * 0.04 + orbitSpinOffset;
      ringB.rotation.z = -t * 0.03 - orbitSpinOffset * 0.7;
      (ringA.material as THREE.LineBasicMaterial).opacity = 0.2 + pulseEnergy * 0.35;
      (ringB.material as THREE.LineBasicMaterial).opacity = 0.14 + pulseEnergy * 0.25;

      const velBoost = 1 + pulseEnergy * 2.8;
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
      lineMat.opacity = 0.14 + pulseEnergy * 0.24;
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
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-cloud-slow absolute -top-24 -left-24 h-[460px] w-[620px] rounded-full bg-[#2E2E32]/45 blur-3xl" />
      <div className="animate-cloud-reverse absolute top-1/4 -right-28 h-[420px] w-[560px] rounded-full bg-[#D1B26F]/[0.05] blur-3xl" />
      <div className="animate-cloud-slow absolute -bottom-24 left-1/4 h-[360px] w-[640px] rounded-full bg-[#2E2E32]/35 blur-3xl" />

      {webglReady && <div ref={mountRef} className="absolute inset-0 h-full w-full opacity-90" />}
    </div>
  );
}
