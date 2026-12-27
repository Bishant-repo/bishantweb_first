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
  Sparkles,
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

// Base angular spacing (in degrees) around the 3D elliptical orbit around Bishant's cutout portrait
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

  // 3D Spring Depth Parallax motion values driven by pointer/touch gestures across the stage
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

  // Gentle ambient orbital glide (pauses while hovering a node, dragging, or if reduced motion is active)
  useEffect(() => {
    if (!autoOrbit || isDragging || hoveredNodeId || prefersReducedMotion) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      setOrbitAngle((prev) => (prev + dt * 5.2) % 360);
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
    // Only initiate drag when grabbing the orbital stage background (not buttons/links)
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

  // Compute desktop 3D elliptical orbital node positions around Bishant's cutout portrait
  const getNodePosition = (index: number) => {
    const deg = BASE_ORBIT_ANGLES[index] + orbitAngle;
    const rad = (deg * Math.PI) / 180;
    const isOuter = index % 2 === 0;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);
    // Wide horizontal ellipse with gentle vertical clearance at top/bottom
    const rx = isOuter ? 45.0 : 39.5;
    const ry = isOuter ? 44.5 : 39.0;
    const x = 50 + cosA * rx;
    // Slight extra clearance at bottom center so nodes clear the lower suit & nameplate
    const bottomClearance = sinA > 0.5 ? (sinA - 0.5) * 6 : 0;
    const y = 48.5 + sinA * ry + bottomClearance;
    // True 3D depth cue: nodes in upper back arc (sinA < -0.25) glide smoothly behind Bishant's cutout!
    const depth = (sinA + 1) / 2; // 0 (back/top) .. 1 (front/bottom)
    const isBehindPortrait = sinA < -0.28 && Math.abs(cosA) < 0.65;
    return { x, y, depth, isBehindPortrait };
  };

  const activeCoords = getNodePosition(activeNodeIdx >= 0 ? activeNodeIdx : 0);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="cloudscape-hero-bg relative flex min-h-screen flex-col justify-center overflow-hidden pt-20 pb-16 sm:pt-24 lg:pt-24 lg:pb-20"
    >
      {/* 3D Interactive Cloudscape Background */}
      <CloudscapeCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-display text-xs font-semibold tracking-[0.26em] text-sky-700 uppercase sm:text-[13px]">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.45rem] lg:leading-[1.06]">
            {HERO_CONTENT.heading}
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
            {HERO_CONTENT.description}
          </p>
        </motion.div>

        {/* SIGNATURE INTERACTIVE STAGE: Large Background-Free Cutout Portrait + Draggable 3D Orbit */}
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
            {/* Dynamic SVG Orbital Tracks + Live Connection Beam to Active Node (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 620"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            >
              <defs>
                <linearGradient id="orbitStrokeMain" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.34" />
                  <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.34" />
                </linearGradient>
                <linearGradient id="activeBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="#0284C7" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {/* Outer & Inner Elliptical Orbital Tracks */}
              <motion.ellipse
                cx="500"
                cy="310"
                rx="375"
                ry="220"
                fill="none"
                stroke="url(#orbitStrokeMain)"
                strokeWidth="1.2"
                strokeDasharray="6 9"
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
                stroke="url(#orbitStrokeMain)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.4, delay: 0.15, ease: 'easeOut' }}
              />

              {/* Live glowing data arc connecting center portrait aura to active node */}
              <line
                x1="500"
                y1="295"
                x2={activeCoords.x * 10}
                y2={activeCoords.y * 6.2}
                stroke="url(#activeBeamGrad)"
                strokeWidth="1.6"
                strokeDasharray="4 5"
              />
              <circle
                cx={activeCoords.x * 10}
                cy={activeCoords.y * 6.2}
                r="6"
                fill="#0EA5E9"
                fillOpacity="0.22"
              />
            </svg>

            {/* Atmospheric Luminous Halo & Kinetic Cloud Pulse Rings behind Bishant */}
            <motion.div
              aria-hidden="true"
              style={{ x: haloShiftX, y: haloShiftY }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            >
              {/* Soft sunlit cloud core glow */}
              <div className="h-[370px] w-[370px] rounded-full bg-gradient-to-b from-white/95 via-sky-100/75 to-cyan-100/45 blur-3xl sm:h-[460px] sm:w-[460px] lg:h-[540px] lg:w-[540px]" />

              {/* Subtle counter-rotating halo arcs framing the silhouette */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 rounded-full border border-dashed border-sky-300/55"
              />
              <motion.div
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-16 rounded-full border border-cyan-300/40"
              />

              {/* Interactive Cloud Pulse Shockwave Rings */}
              <AnimatePresence>
                {pulseCount > 0 && (
                  <motion.div
                    key={`pulse-a-${pulseCount}`}
                    initial={{ scale: 0.48, opacity: 0.78 }}
                    animate={{ scale: 1.55, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-4 rounded-full border-2 border-sky-400/70 bg-sky-200/15"
                  />
                )}
                {pulseCount > 0 && (
                  <motion.div
                    key={`pulse-b-${pulseCount}`}
                    initial={{ scale: 0.42, opacity: 0.65 }}
                    animate={{ scale: 1.85, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 rounded-full border border-cyan-400/55"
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
                aria-label="Bishant Prasad Bidari portrait — click or press Enter to trigger Cloudscape pulse"
                className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-none"
              >
                {/* Gentle breathing float wrapper */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [0, -8, 0],
                        }
                  }
                  transition={{
                    duration: 6.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="relative flex justify-center"
                >
                  <picture>
                    <source srcSet={SITE_CONFIG.portraits.heroCutout} type="image/webp" />
                    <img
                      src={SITE_CONFIG.portraits.heroCutoutFallback}
                      alt="Bishant Prasad Bidari — Technology Professional, Entrepreneur, and Researcher"
                      fetchPriority="high"
                      draggable={false}
                      className="pointer-events-none h-[420px] w-auto max-w-[92vw] object-contain drop-shadow-[0_26px_42px_rgba(14,116,144,0.22)] transition-[filter] duration-500 group-hover:drop-shadow-[0_32px_52px_rgba(2,132,199,0.3)] sm:h-[510px] lg:h-[590px] xl:h-[630px]"
                    />
                  </picture>
                </motion.div>

                {/* Foreground Soft Cloud Mist Veil drifting gently across lower fade */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: wispShiftX }}
                  className="pointer-events-none absolute -bottom-3 left-1/2 h-24 w-[340px] -translate-x-1/2 rounded-full bg-gradient-to-t from-[#F8FBFF] via-[#EDF6FF]/85 to-transparent blur-xl sm:w-[430px] lg:w-[490px]"
                />

                {/* Compact Floating Glass Identity Plate */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="glass-panel relative z-30 -mt-10 flex items-center gap-3 rounded-full px-5 py-2.5 shadow-[0_14px_34px_-10px_rgba(2,132,199,0.25)] transition-transform duration-300 group-hover:-translate-y-0.5 sm:-mt-12"
                >
                  <div className="text-left">
                    <p className="font-display text-sm font-bold tracking-tight text-slate-900 sm:text-[15px]">
                      {SITE_CONFIG.fullName}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      Cloud Infrastructure · Digital Innovation
                    </p>
                  </div>
                  <span className="h-6 w-px bg-sky-100" />
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-sky-600 px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
                    NCP-MCI 7
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Desktop Live Orbiting Interactive Nodes (true 3D front/back occlusion around cutout!) */}
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              {ORBIT_NODES.map((node, index) => {
                const { x, y, depth, isBehindPortrait } = getNodePosition(index);
                const Icon = NODE_ICONS[node.id] || Cloud;
                const isActive = activeNode.id === node.id;
                const depthScale = isActive ? 1.07 : isBehindPortrait ? 0.88 : 0.94 + depth * 0.08;
                const nodeZ = isActive ? 45 : isBehindPortrait ? 14 : Math.round(28 + depth * 10);

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    id={`orbit-node-${node.id}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: isActive ? 1 : isBehindPortrait ? 0.68 : 0.88 + depth * 0.12,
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
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-2xl px-3.5 py-2 text-left transition-colors duration-200 ${
                      isActive
                        ? 'border border-sky-400/90 bg-white/96 shadow-[0_16px_36px_-10px_rgba(2,132,199,0.36)]'
                        : 'glass-panel-subtle hover:border-sky-300 hover:bg-white/95'
                    }`}
                  >
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-xl transition-colors ${
                          isActive ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-600'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="font-display text-xs font-semibold text-slate-900">
                          {node.label}
                        </p>
                        <p className="text-[10px] font-medium text-slate-500">
                          {node.shortTag}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interactive Gesture Controls Bar (Desktop + Mobile accessible controls) */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <div className="glass-panel-subtle inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-slate-600">
              <MoveHorizontal className="h-3.5 w-3.5 text-sky-600" />
              <span className="hidden sm:inline">Drag orbit to spin · Move cursor for 3D depth · Click portrait for pulse</span>
              <span className="sm:hidden">Tap portrait for pulse · Select a node below</span>
            </div>

            <div className="hidden items-center gap-1 lg:inline-flex">
              <button
                type="button"
                id="orbit-rotate-left-btn"
                onClick={() => spinOrbitBy(-36)}
                aria-label="Rotate technology orbit counter-clockwise"
                className="glass-panel-subtle inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-700 transition-colors hover:border-sky-300 hover:bg-white hover:text-sky-700"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                id="orbit-autoplay-toggle"
                onClick={() => setAutoOrbit((prev) => !prev)}
                aria-label={autoOrbit ? 'Pause ambient orbit rotation' : 'Resume ambient orbit rotation'}
                className="glass-panel-subtle inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-[11px] font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:bg-white hover:text-sky-700"
              >
                {autoOrbit ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{autoOrbit ? 'Orbiting' : 'Paused'}</span>
              </button>
              <button
                type="button"
                id="orbit-rotate-right-btn"
                onClick={() => spinOrbitBy(36)}
                aria-label="Rotate technology orbit clockwise"
                className="glass-panel-subtle inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-700 transition-colors hover:border-sky-300 hover:bg-white hover:text-sky-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              id="hero-cloud-pulse-btn"
              onClick={triggerCloudPulse}
              className="glass-panel-subtle inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold text-sky-700 transition-colors hover:border-sky-300 hover:bg-white"
            >
              <Waves className="h-3.5 w-3.5" />
              <span>Cloud Pulse</span>
            </button>
          </div>

          {/* Mobile & Tablet Swipeable / Tappable Technology Orbit Selector */}
          <div className="mt-5 w-full lg:hidden">
            <p className="mb-2.5 text-center text-xs font-semibold tracking-wider text-slate-500 uppercase">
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
                        ? 'bg-sky-600 text-white shadow-sm shadow-sky-500/25'
                        : 'border border-sky-100 bg-white/85 text-slate-700 hover:border-sky-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Glassmorphism Orbit Detail Card */}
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
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
                        <Sparkles className="h-3 w-3" />
                        {activeNode.category}
                      </span>
                      <h2 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                        {activeNode.label}
                      </h2>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-medium text-sky-700">
                        {activeNode.experienceNote}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {activeNode.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection(activeNode.targetSection)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-sky-200 bg-white px-3.5 py-2 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-50 sm:self-center"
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
          className="mt-7 flex flex-col items-center text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              id="hero-explore-work-btn"
              onClick={() => scrollToSection(HERO_CONTENT.primaryCta.href)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(2,132,199,0.5)] transition-all hover:-translate-y-0.5 hover:bg-sky-700"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              id="hero-download-cv-btn"
              onClick={onDownloadCv}
              className="glass-panel inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white"
            >
              <Download className="h-4 w-4 text-sky-600" />
              <span>{HERO_CONTENT.secondaryCta.label}</span>
            </button>
          </div>

          <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm">
            <MapPin className="h-3.5 w-3.5 text-sky-600" />
            <span>{HERO_CONTENT.locationNote}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
