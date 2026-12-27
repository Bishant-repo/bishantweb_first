import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  Download,
  FlaskConical,
  FolderKanban,
  Globe2,
  Layers,
  MapPin,
  MoveHorizontal,
  Network,
  Pause,
  Play,
  Terminal,
  Waves,
  Workflow,
} from 'lucide-react';
import { CloudscapeCanvas } from './CloudscapeCanvas';
import { HERO_CONTENT, ORBIT_NODES, SITE_CONFIG, type OrbitNode } from '../data/portfolioData';

interface HeroSectionProps {
  onDownloadCv: () => void;
}

const NODE_ICONS: Record<string, typeof Cloud> = {
  'cloud-computing': Cloud,
  aws: Globe2,
  'it-infrastructure': Cpu,
  virtualization: Layers,
  networking: Network,
  linux: Terminal,
  devops: Workflow,
  'tech-management': Briefcase,
  'project-coordination': FolderKanban,
  'research-innovation': FlaskConical,
};

const BASE_ORBIT_ANGLES = ORBIT_NODES.map((_, i) => (i / ORBIT_NODES.length) * 360 - 150);

export function HeroSection({ onDownloadCv }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [selectedNode, setSelectedNode] = useState<OrbitNode>(ORBIT_NODES[0]);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [orbitAngle, setOrbitAngle] = useState<number>(0);
  const [autoOrbit, setAutoOrbit] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [pulseCount, setPulseCount] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  const dragStartRef = useRef<{ x: number; startAngle: number } | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 20, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 20, mass: 0.6 });

  const portraitShiftX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const portraitShiftY = useTransform(smoothY, [-1, 1], [-9, 9]);
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-5.5, 5.5]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [4, -4]);

  const haloShiftX = useTransform(smoothX, [-1, 1], [18, -18]);
  const haloShiftY = useTransform(smoothY, [-1, 1], [12, -12]);

  const wispShiftX = useTransform(smoothX, [-1, 1], [-26, 26]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const scrollLiftY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.42]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!autoOrbit || isDragging || hoveredNodeId || prefersReducedMotion) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      setOrbitAngle((prev) => (prev + dt * 5.0) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoOrbit, isDragging, hoveredNodeId, prefersReducedMotion]);

  const activeNode = ORBIT_NODES.find((n) => n.id === hoveredNodeId) || selectedNode;
  const activeNodeIdx = ORBIT_NODES.findIndex((n) => n.id === activeNode.id);

  const triggerCloudPulse = () => {
    setPulseCount((c) => c + 1);
    window.dispatchEvent(new CustomEvent('cloudscape:pulse'));
  };

  const spinOrbitBy = (degrees: number) => {
    setOrbitAngle((prev) => prev + degrees);
    window.dispatchEvent(new CustomEvent('cloudscape:spin', { detail: { delta: degrees * 1.4 } }));
  };

  const handleStagePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));
    }

    if (dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      setOrbitAngle(dragStartRef.current.startAngle + dx * 0.28);
      window.dispatchEvent(new CustomEvent('cloudscape:spin', { detail: { delta: dx * 0.08 } }));
    }
  };

  const handleStagePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, startAngle: orbitAngle };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleStagePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      setIsDragging(false);
      dragStartRef.current = null;
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    }
  };

  const handleStagePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    if (dragStartRef.current) {
      setIsDragging(false);
      dragStartRef.current = null;
    }
  };

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const getNodePosition = (index: number) => {
    const deg = BASE_ORBIT_ANGLES[index] + orbitAngle;
    const rad = (deg * Math.PI) / 180;
    const isOuter = index % 2 === 0;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);
    const rx = isOuter ? 45.0 : 39.5;
    const ry = isOuter ? 44.5 : 39.0;
    const x = 50 + cosA * rx;
    const bottomClearance = sinA > 0.5 ? (sinA - 0.5) * 6 : 0;
    const y = 48.5 + sinA * ry + bottomClearance;
    const depth = (sinA + 1) / 2;
    const isBehindPortrait = sinA < -0.28 && Math.abs(cosA) < 0.65;
    return { x, y, depth, isBehindPortrait };
  };

  const activeCoords = getNodePosition(activeNodeIdx >= 0 ? activeNodeIdx : 0);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="cloudscape-hero-bg relative flex min-h-screen flex-col justify-center overflow-hidden pt-22 pb-16 sm:pt-26 lg:pt-26 lg:pb-20"
    >
      {/* 3D Interactive Charcoal & Gold Cloudscape Background */}
      <CloudscapeCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-medium tracking-[0.28em] text-[#D1B26F] uppercase sm:text-[12.5px]">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="font-editorial mt-3.5 text-5xl font-semibold tracking-[-0.015em] text-[#F5F5F5] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
            {HERO_CONTENT.heading}
          </h1>

          <div className="mx-auto mt-4 h-px w-16 bg-[#D1B26F]/70" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B5B5BD] sm:text-base">
            {HERO_CONTENT.description}
          </p>
        </motion.div>

        {/* SIGNATURE INTERACTIVE STAGE: Large Rim-Lit Cutout Portrait + Draggable 3D Orbit */}
        <motion.div
          style={{ opacity: orbitOpacity }}
          className="relative mx-auto mt-4 flex w-full max-w-6xl flex-col items-center lg:mt-3"
        >
          <div
            ref={stageRef}
            onPointerMove={handleStagePointerMove}
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            onPointerLeave={handleStagePointerLeave}
            style={{ perspective: 1200 }}
            className={`relative flex w-full select-none items-center justify-center pt-4 pb-2 lg:min-h-[620px] xl:min-h-[650px] ${
              isDragging ? 'cursor-grabbing' : 'lg:cursor-grab'
            }`}
          >
            {/* Dynamic SVG Orbital Tracks + Fine Brushed-Gold Connection Arc (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 620"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            >
              <defs>
                <linearGradient id="orbitStrokeGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D1B26F" stopOpacity="0.34" />
                  <stop offset="50%" stopColor="#4A4A4F" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#D1B26F" stopOpacity="0.32" />
                </linearGradient>
                <linearGradient id="activeBeamGold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D1B26F" stopOpacity="0.16" />
                  <stop offset="50%" stopColor="#D1B26F" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#DFC58A" stopOpacity="0.92" />
                </linearGradient>
              </defs>

              <motion.ellipse
                cx="500"
                cy="310"
                rx="375"
                ry="220"
                fill="none"
                stroke="url(#orbitStrokeGold)"
                strokeWidth="1.1"
                strokeDasharray="5 9"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
              <motion.ellipse
                cx="500"
                cy="310"
                rx="438"
                ry="258"
                fill="none"
                stroke="url(#orbitStrokeGold)"
                strokeWidth="0.9"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.15, ease: 'easeOut' }}
              />

              <line
                x1="500"
                y1="295"
                x2={activeCoords.x * 10}
                y2={activeCoords.y * 6.2}
                stroke="url(#activeBeamGold)"
                strokeWidth="1.4"
                strokeDasharray="4 5"
              />
              <circle
                cx={activeCoords.x * 10}
                cy={activeCoords.y * 6.2}
                r="5.5"
                fill="#D1B26F"
                fillOpacity="0.35"
              />
            </svg>

            {/* Warm Champagne-Gold Studio Rim-Light Halo behind Bishant */}
            <motion.div
              aria-hidden="true"
              style={{ x: haloShiftX, y: haloShiftY }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(245,240,228,0.22)_0%,rgba(209,178,111,0.16)_38%,rgba(74,74,79,0.08)_66%,rgba(28,28,30,0)_100%)] blur-2xl sm:h-[470px] sm:w-[470px] lg:h-[560px] lg:w-[560px]" />

              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 rounded-full border border-dashed border-[#D1B26F]/30"
              />
              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-16 rounded-full border border-[#4A4A4F]/55"
              />

              {/* Interactive Pulse Rings */}
              <AnimatePresence>
                {pulseCount > 0 && (
                  <motion.div
                    key={`pulse-a-${pulseCount}`}
                    initial={{ scale: 0.48, opacity: 0.72 }}
                    animate={{ scale: 1.55, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-4 rounded-full border border-[#D1B26F]/75 bg-[#D1B26F]/8"
                  />
                )}
                {pulseCount > 0 && (
                  <motion.div
                    key={`pulse-b-${pulseCount}`}
                    initial={{ scale: 0.42, opacity: 0.55 }}
                    animate={{ scale: 1.85, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 rounded-full border border-[#F5F5F5]/35"
                  />
                )}
              </AnimatePresence>
            </motion.div>

            {/* LARGE BACKGROUND-FREE REAL CUTOUT PORTRAIT OF BISHANT */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 34 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                y: scrollLiftY,
                scale: scrollScale,
              }}
              className="relative z-20 flex flex-col items-center"
            >
              <motion.div
                style={{
                  x: portraitShiftX,
                  y: portraitShiftY,
                  rotateX: prefersReducedMotion ? 0 : portraitRotateX,
                  rotateY: prefersReducedMotion ? 0 : portraitRotateY,
                  transformStyle: 'preserve-3d',
                }}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.018 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.992 }}
                onClick={triggerCloudPulse}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerCloudPulse();
                  }
                }}
                aria-label="Bishant Prasad Bidari portrait — click or press Enter to trigger pulse"
                className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-none"
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative flex justify-center"
                >
                  <picture>
                    <source srcSet={SITE_CONFIG.portraits.heroCutout} type="image/webp" />
                    <img
                      src={SITE_CONFIG.portraits.heroCutoutFallback}
                      alt="Bishant Prasad Bidari — Technology Professional, Entrepreneur, and Researcher"
                      fetchPriority="high"
                      draggable={false}
                      className="pointer-events-none h-[420px] w-auto max-w-[92vw] object-contain drop-shadow-[0_0_28px_rgba(209,178,111,0.2)] transition-[filter] duration-500 group-hover:drop-shadow-[0_0_38px_rgba(209,178,111,0.3)] sm:h-[510px] lg:h-[590px] xl:h-[630px]"
                    />
                  </picture>
                </motion.div>

                {/* Foreground Charcoal Mist Veil */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: wispShiftX }}
                  className="pointer-events-none absolute -bottom-3 left-1/2 h-28 w-[350px] -translate-x-1/2 rounded-full bg-gradient-to-t from-[#1C1C1E] via-[#1C1C1E]/92 to-transparent blur-xl sm:w-[440px] lg:w-[510px]"
                />

                {/* Compact Floating Charcoal & Gold Identity Plate */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="glass-panel relative z-30 -mt-10 flex items-center gap-3.5 rounded-full px-5 py-2.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:-translate-y-0.5 sm:-mt-12"
                >
                  <div className="text-left">
                    <p className="font-display text-sm font-semibold tracking-tight text-[#F5F5F5] sm:text-[15px]">
                      {SITE_CONFIG.fullName}
                    </p>
                    <p className="text-[11px] font-medium text-[#A8A8B0]">
                      Cloud Infrastructure · Digital Innovation
                    </p>
                  </div>
                  <span className="h-6 w-px bg-[#4A4A4F]" />
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-[#D1B26F]/45 bg-[#D1B26F]/12 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#D1B26F]">
                    NCP-MCI 7
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Desktop Live Orbiting Interactive Nodes (Home Page keeps clean functional orbit icons) */}
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              {ORBIT_NODES.map((node, index) => {
                const { x, y, depth, isBehindPortrait } = getNodePosition(index);
                const Icon = NODE_ICONS[node.id] || Cloud;
                const isActive = activeNode.id === node.id;
                const depthScale = isActive ? 1.06 : isBehindPortrait ? 0.88 : 0.94 + depth * 0.08;
                const nodeZ = isActive ? 45 : isBehindPortrait ? 14 : Math.round(28 + depth * 10);

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    id={`orbit-node-${node.id}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: isActive ? 1 : isBehindPortrait ? 0.56 : 0.9 + depth * 0.1,
                      scale: depthScale,
                    }}
                    transition={{
                      opacity: { duration: 0.35 },
                      scale: { type: 'spring', stiffness: 260, damping: 22 },
                    }}
                    onMouseEnter={() => {
                      setHoveredNodeId(node.id);
                      setSelectedNode(node);
                    }}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onClick={() => {
                      setSelectedNode(node);
                      triggerCloudPulse();
                    }}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      zIndex: nodeZ,
                    }}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl px-3.5 py-2 text-left transition-colors duration-200 ${
                      isActive
                        ? 'border border-[#D1B26F]/80 bg-[#2E2E32]/95 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)]'
                        : 'glass-panel-subtle hover:border-[#D1B26F]/55 hover:bg-[#2E2E32]/92'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 whitespace-nowrap">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-[#D1B26F] text-[#1C1C1E]'
                            : 'bg-[#1C1C1E] text-[#D1B26F]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="font-display text-xs font-semibold text-[#F5F5F5]">
                          {node.label}
                        </p>
                        <p className="text-[10px] font-medium text-[#A8A8B0]">
                          {node.shortTag}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Gesture Controls Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <div className="glass-panel-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#B5B5BD]">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#D1B26F]" />
              <span className="hidden sm:inline">Drag orbit to spin · Move cursor for 3D depth · Click portrait for pulse</span>
              <span className="sm:hidden">Tap portrait for pulse · Select a node below</span>
            </div>

            <div className="hidden items-center gap-1 lg:inline-flex">
              <button
                type="button"
                id="orbit-rotate-left-btn"
                onClick={() => spinOrbitBy(-36)}
                aria-label="Rotate technology orbit counter-clockwise"
                className="glass-panel-subtle inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#F5F5F5] transition-colors hover:border-[#D1B26F]/60 hover:text-[#D1B26F]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                id="orbit-autoplay-toggle"
                onClick={() => setAutoOrbit((prev) => !prev)}
                aria-label={autoOrbit ? 'Pause ambient orbit rotation' : 'Resume ambient orbit rotation'}
                className="glass-panel-subtle inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-[11px] font-medium text-[#F5F5F5] transition-colors hover:border-[#D1B26F]/60 hover:text-[#D1B26F]"
              >
                {autoOrbit ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{autoOrbit ? 'Orbiting' : 'Paused'}</span>
              </button>
              <button
                type="button"
                id="orbit-rotate-right-btn"
                onClick={() => spinOrbitBy(36)}
                aria-label="Rotate technology orbit clockwise"
                className="glass-panel-subtle inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#F5F5F5] transition-colors hover:border-[#D1B26F]/60 hover:text-[#D1B26F]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              id="hero-cloud-pulse-btn"
              onClick={triggerCloudPulse}
              className="glass-panel-subtle inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[11px] font-medium text-[#D1B26F] transition-colors hover:border-[#D1B26F]/70 hover:bg-[#2E2E32]"
            >
              <Waves className="h-3.5 w-3.5" />
              <span>Pulse</span>
            </button>
          </div>

          {/* Mobile & Tablet Technology Orbit Selector */}
          <div className="mt-5 w-full lg:hidden">
            <p className="mb-2.5 text-center text-[11px] font-medium tracking-[0.2em] text-[#A8A8B0] uppercase">
              Interactive Technology Orbit
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {ORBIT_NODES.map((node) => {
                const Icon = NODE_ICONS[node.id] || Cloud;
                const isActive = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setSelectedNode(node);
                      triggerCloudPulse();
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#D1B26F] text-[#1C1C1E]'
                        : 'border border-[#4A4A4F] bg-[#2E2E32]/80 text-[#F5F5F5] hover:border-[#D1B26F]/60'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Orbit Detail Card */}
          <div className="mt-5 w-full max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="glass-panel rounded-2xl px-5 py-4 sm:px-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold tracking-wider text-[#D1B26F] uppercase">
                        {activeNode.category}
                      </span>
                      <span className="text-xs text-[#4A4A4F]">/</span>
                      <h2 className="font-display text-sm font-semibold text-[#F5F5F5] sm:text-base">
                        {activeNode.label}
                      </h2>
                      <span className="text-xs text-[#4A4A4F]">·</span>
                      <span className="text-xs font-medium text-[#D1B26F]/90">
                        {activeNode.experienceNote}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#B5B5BD]">
                      {activeNode.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection(activeNode.targetSection)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[#D1B26F]/45 bg-[#1C1C1E]/60 px-3.5 py-2 text-xs font-medium text-[#D1B26F] transition-colors hover:bg-[#D1B26F] hover:text-[#1C1C1E] sm:self-center"
                  >
                    <span>{activeNode.targetLabel}</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Primary & Secondary CTAs + Location Availability */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="mt-8 flex flex-col items-center text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              id="hero-explore-work-btn"
              onClick={() => scrollToSection(HERO_CONTENT.primaryCta.href)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D1B26F] px-7 py-3.5 text-sm font-semibold text-[#1C1C1E] transition-all hover:-translate-y-0.5 hover:bg-[#DFC58A]"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              id="hero-download-cv-btn"
              onClick={onDownloadCv}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#4A4A4F] bg-[#2E2E32]/85 px-7 py-3.5 text-sm font-semibold text-[#F5F5F5] transition-all hover:-translate-y-0.5 hover:border-[#D1B26F]/70 hover:text-[#D1B26F]"
            >
              <Download className="h-4 w-4 text-[#D1B26F]" />
              <span>{HERO_CONTENT.secondaryCta.label}</span>
            </button>
          </div>

          <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#A8A8B0] sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-[#D1B26F]" />
            <span>{HERO_CONTENT.locationNote}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
