import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Cloud,
  Cpu,
  Download,
  Globe2,
  Layers,
  MapPin,
  Network,
  Sparkles,
  Terminal,
  Workflow,
  Briefcase,
  FolderKanban,
  FlaskConical,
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

// Carefully tuned orbital node positions around the centered portrait on desktop (percentage coords)
const DESKTOP_ORBIT_COORDS: Record<string, { left: string; top: string }> = {
  'cloud-computing': { left: '10%', top: '14%' },
  aws: { left: '25%', top: '5%' },
  'it-infrastructure': { left: '75%', top: '5%' },
  virtualization: { left: '90%', top: '23%' },
  networking: { left: '92%', top: '50%' },
  linux: { left: '88%', top: '76%' },
  devops: { left: '74%', top: '94%' },
  'tech-management': { left: '24%', top: '94%' },
  'project-coordination': { left: '10%', top: '73%' },
  'research-innovation': { left: '7%', top: '44%' },
};

export function HeroSection({ onDownloadCv }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<OrbitNode>(ORBIT_NODES[0]);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

  const activeNode =
    ORBIT_NODES.find((n) => n.id === hoveredNodeId) || selectedNode;

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="cloudscape-hero-bg relative flex min-h-[96vh] flex-col justify-center overflow-hidden pt-22 pb-14 sm:pt-26 lg:pt-24 lg:pb-16"
    >
      {/* 3D Cloudscape Environment */}
      <CloudscapeCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top identity header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-display text-xs font-semibold tracking-[0.26em] text-sky-700 uppercase sm:text-[13px]">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="font-display mt-3 text-4xl font-extrabold tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {HERO_CONTENT.heading}
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[16.5px]">
            {HERO_CONTENT.description}
          </p>
        </motion.div>

        {/* SIGNATURE CENTERPIECE: Portrait + Interactive Technology Orbit */}
        <motion.div
          style={{ opacity: orbitOpacity }}
          className="relative mx-auto mt-6 flex w-full max-w-5xl flex-col items-center lg:mt-7"
        >
          {/* Desktop Orbital Stage */}
          <div className="relative flex w-full items-center justify-center py-4 lg:min-h-[480px]">
            {/* Concentric SVG orbital rings & connectivity accents (desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 500"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            >
              <defs>
                <linearGradient id="orbitStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.28" />
                  <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.28" />
                </linearGradient>
              </defs>
              <ellipse
                cx="500"
                cy="250"
                rx="325"
                ry="192"
                fill="none"
                stroke="url(#orbitStroke)"
                strokeWidth="1.2"
                strokeDasharray="6 8"
              />
              <ellipse
                cx="500"
                cy="250"
                rx="438"
                ry="230"
                fill="none"
                stroke="url(#orbitStroke)"
                strokeWidth="1"
              />
            </svg>

            {/* Centered Real Portrait of Bishant Prasad Bidari */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: portraitY, scale: portraitScale }}
              className="relative z-20 flex flex-col items-center"
            >
              {/* Luminous Cloud Halo behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-7 rounded-[44px] bg-gradient-to-b from-sky-200/55 via-white/80 to-cyan-100/50 blur-2xl"
              />

              {/* Architectural glass portrait frame */}
              <div className="relative rounded-[34px] border border-white/95 bg-white/78 p-2.5 shadow-[0_28px_70px_-20px_rgba(2,132,199,0.22),0_8px_24px_-8px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-3">
                <div className="relative h-[325px] w-[262px] overflow-hidden rounded-[26px] bg-sky-50 sm:h-[360px] sm:w-[285px] lg:h-[372px] lg:w-[292px]">
                  <img
                    src={SITE_CONFIG.portraits.hero}
                    alt="Bishant Prasad Bidari — Technology Professional, Entrepreneur, and Researcher"
                    className="h-full w-full object-cover object-[center_14%] transition-transform duration-700 hover:scale-[1.02]"
                    fetchPriority="high"
                  />
                  {/* Subtle atmospheric bottom blend for clean name caption */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent" />
                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <p className="font-display truncate text-sm font-bold tracking-tight sm:text-[15px]">
                        {SITE_CONFIG.fullName}
                      </p>
                      <p className="text-[11px] font-medium text-sky-100/95">
                        Cloud · Innovation · Leadership
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide backdrop-blur-md">
                      NCP-MCI 7
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Desktop Interactive Orbiting Nodes */}
            <div className="pointer-events-none absolute inset-0 z-30 hidden lg:block">
              {ORBIT_NODES.map((node, index) => {
                const coords = DESKTOP_ORBIT_COORDS[node.id];
                const Icon = NODE_ICONS[node.id] || Cloud;
                const isActive = activeNode.id === node.id;

                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    id={`orbit-node-${node.id}`}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay: 0.25 + index * 0.045 }}
                    onMouseEnter={() => {
                      setHoveredNodeId(node.id);
                      setSelectedNode(node);
                    }}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onClick={() => setSelectedNode(node)}
                    style={{ left: coords.left, top: coords.top }}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-2xl px-3.5 py-2 text-left transition-all duration-300 ${
                      isActive
                        ? 'z-40 scale-105 border border-sky-400/80 bg-white/95 shadow-[0_14px_34px_-10px_rgba(2,132,199,0.34)]'
                        : 'glass-panel-subtle hover:border-sky-300 hover:bg-white/90'
                    }`}
                  >
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? 'bg-sky-600 text-white'
                            : 'bg-sky-50 text-sky-600'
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

          {/* Mobile & Tablet Interactive Node Selector */}
          <div className="mt-5 w-full lg:hidden">
            <p className="mb-2.5 text-center text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Interactive Technology Orbit — Tap a Node
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {ORBIT_NODES.map((node) => {
                const Icon = NODE_ICONS[node.id] || Cloud;
                const isActive = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-sm shadow-sky-500/25'
                        : 'border border-sky-100 bg-white/80 text-slate-700 hover:border-sky-300'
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
          <div className="mt-5 w-full max-w-2xl lg:mt-4">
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
