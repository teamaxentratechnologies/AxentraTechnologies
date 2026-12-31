import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  LayoutGrid,
  MoveHorizontal,
} from 'lucide-react';
import {
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  DEMO_FILTER_GROUPS,
  DEMO_PROJECTS,
  DemoCategoryGroup,
  DemoProjectItem,
} from '../../data/demoProjects';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import { SpotlightCard } from '../motion/MotionPrimitives';
import { MagneticButton, Tilt3DCard } from '../motion/CinematicMotion';

interface DemoProjectsSectionProps {
  variant?: 'white' | 'alt';
  id?: string;
  showPortfolioCta?: boolean;
}

const DemoProjectCard: React.FC<{
  project: DemoProjectItem;
  index: number;
  cardSurface: string;
  reelMode?: boolean;
}> = ({ project, index, cardSurface, reelMode = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const cardInner = (
    <SpotlightCard className="rounded-[24px] h-full">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Live Demo"
        aria-label={`View live demo: ${project.name} (opens in a new tab)`}
        className={`group relative z-10 flex flex-col h-full rounded-[24px] border border-black/[0.08] hover:border-[#0071e3]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] shadow-[0_4px_20px_rgba(0,0,0,0.035)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden ${cardSurface}`}
      >
        {/* Real Website Screenshot Preview (16:10 matching 1200x750 captures) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1d1d1f]/5 border-b border-black/[0.06]">
          {!imgFailed ? (
            <img
              src={project.previewImage}
              alt={project.alt}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br ${project.accentGradient} flex flex-col items-center justify-center p-6 text-center`}
            >
              <Globe className="w-8 h-8 text-[#1d1d1f]/45 mb-2 stroke-[1.5]" aria-hidden="true" />
              <span className="text-[14px] font-medium text-[#1d1d1f]/75">{project.name}</span>
              <span className="text-[11.5px] text-[#6e6e73] mt-0.5">Axentra Demo Concept</span>
            </div>
          )}

          {/* Index watermark pill in top-left */}
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 rounded-full bg-black/55 backdrop-blur-md text-white/95 text-[11px] font-medium tabular-nums px-2.5 py-0.5"
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Subtle hover overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/48 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3.5"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 text-[#1d1d1f] text-[11.5px] font-medium px-3 py-1 shadow-sm">
              <span>Open Live Site</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Card Metadata & CTA */}
        <div className={`${reelMode ? 'p-4' : 'p-5 sm:p-6'} flex flex-col flex-1`}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] mb-1">
            <span className="font-medium text-[#0066cc]">{project.category}</span>
            <span className="text-[#6e6e73] font-medium tracking-[0.01em]">Demo Project</span>
          </div>

          <h3
            className={`${
              reelMode ? 'text-[17.5px] xl:text-[19px]' : 'text-[18.5px] sm:text-[19.5px]'
            } font-semibold tracking-[-0.02em] leading-[1.22] text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors`}
          >
            {project.name}
          </h3>

          <div className={`${reelMode ? 'pt-3' : 'pt-5'} mt-auto flex items-center justify-between gap-3`}>
            <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071e3] group-hover:bg-[#0077ed] text-white text-[12.5px] font-medium px-4 py-1.5 shadow-[0_2px_8px_rgba(0,113,227,0.18)] group-hover:shadow-[0_6px_16px_rgba(0,113,227,0.28)] transition-all duration-200 whitespace-nowrap">
              <span>View Live Demo</span>
              <ExternalLink
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </a>
    </SpotlightCard>
  );

  // Skip 3D tilt inside sliding horizontal reel to prevent transform shimmer & clipping
  if (reelMode) {
    return <div className="h-full">{cardInner}</div>;
  }

  return (
    <Tilt3DCard maxTilt={3.5} className="h-full">
      {cardInner}
    </Tilt3DCard>
  );
};

interface DemoProjectsReelProps {
  id: string;
  surfaceClass: string;
  cardSurface: string;
  showPortfolioCta: boolean;
  headerAndControls: React.ReactNode;
}

/**
 * Dedicated desktop pinned horizontal reel component so `useScroll({ target: reelSectionRef })`
 * ALWAYS mounts with a live DOM section reference, and includes vertical track padding
 * so hover lift & shadows never clip against the filmstrip viewport.
 */
const DemoProjectsReel: React.FC<DemoProjectsReelProps> = ({
  id,
  surfaceClass,
  cardSurface,
  showPortfolioCta,
  headerAndControls,
}) => {
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [maxScrollX, setMaxScrollX] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1440);

  const reelSectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const vw = viewportRef.current.clientWidth || 1440;
      const overflow = Math.max(0, trackRef.current.scrollWidth - vw);
      setViewportWidth(vw);
      setMaxScrollX(overflow);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: reelSectionRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 32,
    restDelta: 0.001,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxScrollX]);
  const progressScale = useTransform(smoothProgress, [0, 1], [1 / DEMO_PROJECTS.length, 1]);

  useEffect(() => {
    return smoothProgress.on('change', (latest) => {
      const idx = Math.min(
        DEMO_PROJECTS.length - 1,
        Math.max(0, Math.round(latest * (DEMO_PROJECTS.length - 1)))
      );
      setActiveReelIndex((prev) => (prev === idx ? prev : idx));
    });
  }, [smoothProgress]);

  const scrollToReelRatio = useCallback((ratio: number) => {
    const el = reelSectionRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetTop = el.getBoundingClientRect().top + window.scrollY + clamped * totalScrollable;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }, []);

  return (
    <section
      ref={reelSectionRef}
      id={id}
      className={`relative overflow-x-clip ${surfaceClass}`}
      style={{
        height: `${Math.max(250, Math.round(135 + (maxScrollX / Math.max(1, viewportWidth)) * 65))}vh`,
      }}
    >
      <div className="sticky top-12 h-[calc(100vh-3rem)] flex flex-col justify-center overflow-hidden py-3 xl:py-5">
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[860px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.07),transparent_70%)]"
        />

        <Container className="relative z-10 mb-2 xl:mb-4">{headerAndControls}</Container>

        {/* Horizontal Filmstrip Viewport — vertical padding keeps card hover lift & shadows unclipped */}
        <div ref={viewportRef} className="relative z-10 w-full overflow-hidden py-5 -my-2">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-5 px-8 xl:px-[max(2rem,calc((100vw-1120px)/2))] w-max will-change-transform"
          >
            {DEMO_PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className="w-[320px] xl:w-[375px] 2xl:w-[420px] shrink-0"
              >
                <DemoProjectCard
                  project={project}
                  index={idx}
                  cardSurface={cardSurface}
                  reelMode
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scrubber Bar + Quick Jump + Bottom Action */}
        <Container className="relative z-10 mt-2 xl:mt-4">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4 flex-1 max-w-md">
              <span className="text-[12.5px] font-semibold text-[#1d1d1f] tabular-nums shrink-0">
                {String(activeReelIndex + 1).padStart(2, '0')} / {String(DEMO_PROJECTS.length).padStart(2, '0')}
              </span>
              <div className="h-[2.5px] flex-1 rounded-full bg-black/[0.1] overflow-hidden">
                <motion.div
                  style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-gradient-to-r from-[#0071e3] to-[#2997ff]"
                />
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Previous demo project"
                  onClick={() =>
                    scrollToReelRatio(Math.max(0, activeReelIndex - 1) / (DEMO_PROJECTS.length - 1))
                  }
                  disabled={activeReelIndex === 0}
                  className="w-8 h-8 rounded-full border border-black/[0.1] bg-white hover:bg-[#e8e8ed] disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4 text-[#1d1d1f]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next demo project"
                  onClick={() =>
                    scrollToReelRatio(
                      Math.min(DEMO_PROJECTS.length - 1, activeReelIndex + 1) /
                        (DEMO_PROJECTS.length - 1)
                    )
                  }
                  disabled={activeReelIndex === DEMO_PROJECTS.length - 1}
                  className="w-8 h-8 rounded-full border border-black/[0.1] bg-white hover:bg-[#e8e8ed] disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4 text-[#1d1d1f]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              {showPortfolioCta && (
                <Button to="/portfolio" variant="link">
                  View Portfolio Page
                </Button>
              )}
              <MagneticButton>
                <Button to="/contact" variant="primary" showChevron data-cursor="Let’s Talk">
                  Request a Website Like These
                </Button>
              </MagneticButton>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export const DemoProjectsSection: React.FC<DemoProjectsSectionProps> = ({
  variant = 'alt',
  id = 'demo-projects',
  showPortfolioCta = false,
}) => {
  const prefersReduced = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<'All' | DemoCategoryGroup>('All');
  const [viewMode, setViewMode] = useState<'reel' | 'grid'>('reel');
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const filteredDemos = useMemo(() => {
    if (activeGroup === 'All') return DEMO_PROJECTS;
    return DEMO_PROJECTS.filter((d) => d.filterGroup === activeGroup);
  }, [activeGroup]);

  const useHorizontalReel =
    isDesktop && !prefersReduced && activeGroup === 'All' && viewMode === 'reel';

  const surfaceClass = variant === 'alt' ? 'bg-[#f5f5f7] text-[#1d1d1f]' : 'bg-white text-[#1d1d1f]';
  const cardSurface = variant === 'alt' ? 'bg-white' : 'bg-[#f5f5f7]';
  const inactiveTabBg = variant === 'alt' ? 'bg-white' : 'bg-[#f5f5f7]';

  const renderHeaderAndControls = (compact: boolean) => (
    <>
      {compact ? (
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <p className="text-[12px] font-medium tracking-[0.015em] text-[#6e6e73] mb-1.5">
            Interactive Website Concepts · Demo Showcase
          </p>
          <h2 className="text-[clamp(1.75rem,2.9vw,2.6rem)] leading-[1.08] tracking-[-0.025em] font-semibold text-[#1d1d1f]">
            Our Demo Projects
          </h2>
          <p className="mt-1.5 text-[14.5px] xl:text-[15.5px] leading-[1.45] text-[#6e6e73] max-w-2xl">
            Explore our creative website concepts, thoughtfully designed for different industries and business needs.
          </p>
        </div>
      ) : (
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Interactive Website Concepts · Demo Showcase"
            title="Our Demo Projects"
            subtitle="Explore our creative website concepts, thoughtfully designed for different industries and business needs."
          />
        </Reveal>
      )}

      {/* Filter Tabs + Desktop Reel/Grid Toggle */}
      <div className={compact ? 'mt-4' : 'mt-8'}>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-3">
          <LayoutGroup id={`demo-filter-${id}`}>
            <div
              role="tablist"
              aria-label="Filter demo projects by industry"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {DEMO_FILTER_GROUPS.map((group) => {
                const isActive = activeGroup === group;
                const count =
                  group === 'All'
                    ? DEMO_PROJECTS.length
                    : DEMO_PROJECTS.filter((d) => d.filterGroup === group).length;

                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGroup(group)}
                    className={`relative px-4 py-1.5 rounded-full text-[12.5px] xl:text-[13px] whitespace-nowrap transition-colors duration-200 border cursor-pointer ${
                      isActive
                        ? 'text-white border-[#1d1d1f]'
                        : `${inactiveTabBg} text-[#1d1d1f] border-black/[0.08] hover:bg-[#e8e8ed]`
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : `demo-tab-pill-${id}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#1d1d1f] shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {group}{' '}
                      <span className={isActive ? 'text-white/75' : 'text-[#6e6e73]'}>
                        ({count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {isDesktop && !prefersReduced && activeGroup === 'All' && (
            <div className="flex items-center rounded-full border border-black/[0.08] p-0.5 bg-white/90 shadow-xs shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('reel')}
                aria-pressed={viewMode === 'reel'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  viewMode === 'reel'
                    ? 'bg-[#0071e3] text-white'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                }`}
              >
                <MoveHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reel</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#0071e3] text-white'
                    : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );

  // Desktop Cinematic Pinned Horizontal Reel
  if (useHorizontalReel) {
    return (
      <DemoProjectsReel
        id={id}
        surfaceClass={surfaceClass}
        cardSurface={cardSurface}
        showPortfolioCta={showPortfolioCta}
        headerAndControls={renderHeaderAndControls(true)}
      />
    );
  }

  // Mobile, Tablet, Reduced-Motion, Filtered Category, or Grid View
  return (
    <Section variant={variant} id={id} className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.06),transparent_70%)]"
      />

      <Container className="relative z-10">
        {renderHeaderAndControls(false)}

        <RevealGroup
          key={`${activeGroup}-${viewMode}`}
          stagger={0.045}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredDemos.map((project, idx) => (
            <RevealItem key={project.id} direction="up" className="h-full">
              <DemoProjectCard
                project={project}
                index={idx}
                cardSurface={cardSurface}
              />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal direction="fade" delay={0.12} className="mt-12 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Button to="/contact" variant="primary" size="lg" showChevron>
                Request a Website Like These
              </Button>
            </MagneticButton>
            {showPortfolioCta && (
              <Button to="/portfolio" variant="link" size="lg">
                View Client Builds & Demos
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
};
