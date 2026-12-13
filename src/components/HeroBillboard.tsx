import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Download,
  Info,
  MapPin,
  Play,
  Database,
  GraduationCap,
  ChartNoAxesCombined,
} from "lucide-react";

import { ORIGINALS, PORTFOLIO_OWNER } from "../data/portfolio";
import { PortraitStage } from "./PortraitStage";

interface HeroBillboardProps {
  activeProfile: {
    name: string;
  };
  onReplayIntro: () => void;
  onOpenResume: () => void;
  onJumpToScreenplay: () => void;
}

export function HeroBillboard({
  onReplayIntro,
  onOpenResume,
  onJumpToScreenplay,
}: HeroBillboardProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Cinematic parallax animations
  const portraitParallax = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const chip1Y = useTransform(scrollYProgress, [0, 1], [0, -25]);
  const chip2Y = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const chip3Y = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14"
    >
      {/* Cinematic Background Glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 62% 60% at 72% 46%, rgba(229,9,20,0.20) 0%, rgba(120,16,22,0.06) 44%, transparent 72%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">

        {/* LEFT SECTION */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:col-span-7"
        >
          {/* Brand */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm font-bold tracking-[0.12em] sm:text-base">
              <span className="text-[#E50914]">VINIT</span>{" "}
              <span className="text-white">QUANTIX</span>
            </span>

            <span className="h-3.5 w-px bg-white/15" />

            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-zinc-300 uppercase">
              PERSONAL PORTFOLIO
            </span>
          </div>

          {/* Main Name */}
          <h1 className="title-luminous mt-3 font-display text-[clamp(4.4rem,10.5vw,7.8rem)] leading-[0.86] tracking-[0.04em]">
            {PORTFOLIO_OWNER.firstName}
          </h1>

          <p className="mt-1 font-mono text-xs font-bold tracking-[0.44em] text-[#E50914] sm:text-sm">
            {PORTFOLIO_OWNER.seriesSubtitle}
          </p>

          {/* Profile Information */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-zinc-300">
            <span className="rounded border border-[#E50914]/50 bg-[#E50914]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#ff5660]">
              DATA ANALYST
            </span>

            <span className="font-mono text-[11px] text-zinc-300">
              B.Tech · 2023–2027
            </span>

            <span className="text-zinc-600">•</span>

            <span className="font-mono text-[11px]">
              {ORIGINALS.length} Projects
            </span>

            <span className="text-zinc-600">•</span>

            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-300">
              <MapPin className="h-3 w-3 text-[#E50914]" />
              {PORTFOLIO_OWNER.location}
            </span>
          </div>

          {/* Education / Role */}
          <p className="mt-3.5 font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase sm:text-[11px]">
            COMPUTER SCIENCE & ENGINEERING · AI & ML
          </p>

          {/* Introduction / Synopsis */}
          <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
            {PORTFOLIO_OWNER.synopsis}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReplayIntro}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3 text-xs font-bold tracking-[0.08em] text-black uppercase transition hover:bg-zinc-200 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-black text-black transition-transform group-hover:translate-x-0.5" />
              <span>Play Intro</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg border border-white/18 bg-white/[0.06] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-white uppercase backdrop-blur-md transition hover:border-white/40 hover:bg-white/[0.11]"
            >
              <Download className="h-3.5 w-3.5 text-zinc-200" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={onJumpToScreenplay}
              aria-label="Jump to The Screenplay"
              title="Jump to The Screenplay"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/[0.04] text-zinc-200 transition hover:border-white/45 hover:bg-white/10 hover:text-white"
            >
              <Info className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* RIGHT SECTION: PROFILE PHOTO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.85,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[430px]">
            <motion.div
              style={{
                y: portraitParallax,
                scale: portraitScale,
              }}
            >
              <PortraitStage variant="hero" />
            </motion.div>

            {/* CHIP 1: DATA ANALYTICS */}
            <motion.div
              style={{ y: chip1Y }}
              className="absolute bottom-14 left-0 z-30 rounded-xl border border-white/14 bg-[#101018]/90 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.8)] backdrop-blur-md sm:-left-6"
            >
              <div className="flex items-center gap-3">
                <ChartNoAxesCombined className="h-6 w-6 text-[#E50914]" />
                <div>
                  <div className="font-mono text-xs font-bold text-white">
                    DATA ANALYTICS
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                    INSIGHTS · REPORTS
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CHIP 2: DATABASE */}
            <motion.div
              style={{ y: chip2Y }}
              className="absolute top-12 right-0 z-30 rounded-xl border border-white/14 bg-[#101018]/90 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.8)] backdrop-blur-md sm:-right-3"
            >
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-amber-400" />
                <span className="font-mono text-xs font-bold text-white">
                  DATA & SQL
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                LEARNING & PROJECTS
              </p>
            </motion.div>

            {/* CHIP 3: EDUCATION */}
            <motion.div
              style={{ y: chip3Y }}
              className="absolute right-2 bottom-4 z-30 rounded-xl border border-white/14 bg-[#101018]/90 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.8)] backdrop-blur-md sm:right-0"
            >
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-sky-400" />
                <div>
                  <div className="font-mono text-xs font-bold text-white">
                    B.TECH CSE
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                    AI & ML · 2023–2027
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}