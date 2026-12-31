import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import architectureDarkImg from '../../assets/images/corp_architecture_dark_1795784562327.webp';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal, RevealGroup, RevealItem } from '../ui/Reveal';
import { ClipImageReveal, SpotlightCard } from '../motion/MotionPrimitives';

export interface ProcessStage {
  step: string;
  title: string;
  detail: string;
}

interface PinnedProcessStageProps {
  stages: ProcessStage[];
}

interface DesktopPinnedProcessProps extends PinnedProcessStageProps {
  darkImgErr: boolean;
  onError: () => void;
}

/**
 * Dedicated desktop pinned process component so `useScroll({ target: trackRef })`
 * ALWAYS mounts with a live DOM reference and measures exact vertical travel
 * via ResizeObserver so Stage 01 starts cleanly and Stage 07 ends cleanly.
 */
const DesktopPinnedProcess: React.FC<DesktopPinnedProcessProps> = ({
  stages,
  darkImgErr,
  onError,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxListY, setMaxListY] = useState(0);
  const trackRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !listRef.current) return;
      const overflow = Math.max(0, listRef.current.scrollHeight - viewportRef.current.clientHeight);
      setMaxListY(overflow);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (listRef.current) ro.observe(listRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [stages.length]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    return smooth.on('change', (latest) => {
      const idx = Math.min(stages.length - 1, Math.max(0, Math.round(latest * (stages.length - 1))));
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    });
  }, [smooth, stages.length]);

  const imageScale = useTransform(smooth, [0, 1], [1, 1.12]);
  const progressScale = useTransform(smooth, [0, 1], [1 / Math.max(1, stages.length), 1]);
  const listY = useTransform(smooth, [0, 1], [0, -maxListY]);

  return (
    <section
      ref={trackRef}
      className="relative bg-black text-white h-[225vh] overflow-x-clip"
    >
      <div className="sticky top-12 h-[calc(100vh-3rem)] flex items-center overflow-hidden">
        {/* Subtle ambient radial vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(41,151,255,0.12),transparent_65%)]"
        />

        <Container className="relative z-10 h-full flex items-center">
          <div className="grid grid-cols-12 gap-10 xl:gap-16 items-center w-full">
            {/* Left Pinned Narrative + Camera Visual */}
            <div className="col-span-5 space-y-6">
              <div className="space-y-3.5">
                <p className="text-[13px] font-medium text-[#2997ff] tracking-[0.02em]">
                  How We Deliver
                </p>
                <h2 className="text-[clamp(1.9rem,3vw,2.85rem)] font-semibold tracking-[-0.025em] leading-[1.1] text-white">
                  A clear seven-stage engineering process.
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#a1a1a6]">
                  Every engagement follows a structured cadence so stakeholders always know what is
                  designed, built, tested, and shipped next.
                </p>
              </div>

              {/* Camera-Zoom Visual Frame */}
              <div className="rounded-[24px] overflow-hidden border border-white/[0.12] bg-[#1d1d1f] aspect-[16/9]">
                {!darkImgErr ? (
                  <motion.img
                    src={architectureDarkImg}
                    alt="Modular engineering infrastructure architecture"
                    loading="lazy"
                    decoding="async"
                    style={{ scale: imageScale }}
                    onError={onError}
                    className="w-full h-full object-cover will-change-transform"
                  />
                ) : (
                  <div className="w-full h-full bg-[#1d1d1f] flex items-center justify-center p-6 text-[#a1a1a6] text-sm">
                    Precision Software Architecture
                  </div>
                )}
              </div>

              {/* Live Chapter Progress Scrubber */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[12.5px] tabular-nums">
                  <span className="text-white font-medium">
                    Stage {String(activeIndex + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}
                  </span>
                  <span className="text-[#a1a1a6] truncate max-w-[240px]">
                    {stages[activeIndex]?.title}
                  </span>
                </div>
                <div className="h-[2px] w-full rounded-full bg-white/[0.12] overflow-hidden">
                  <motion.div
                    style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
                    className="h-full w-full bg-gradient-to-r from-[#0071e3] to-[#2997ff]"
                  />
                </div>
              </div>
            </div>

            {/* Right Scroll-Scrubbed Storytelling Track */}
            <div ref={viewportRef} className="col-span-7 relative h-[72vh] overflow-hidden">
              {/* Top & bottom soft dark fade masks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black to-transparent z-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black to-transparent z-20"
              />

              <motion.div
                ref={listRef}
                style={{ y: listY }}
                className="space-y-4 py-10 px-2 will-change-transform"
              >
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <SpotlightCard key={stage.step} dark className="rounded-[22px]">
                      <div
                        className={`relative z-10 rounded-[22px] p-6 xl:p-7 border transition-all duration-300 ${
                          isActive
                            ? 'bg-[#1d1d1f] border-[#2997ff]/60 shadow-[0_14px_38px_rgba(0,113,227,0.16)]'
                            : 'bg-[#141416] border-white/[0.08] opacity-65'
                        }`}
                      >
                        <div className="space-y-2">
                          <span
                            className={`text-[12px] font-semibold tabular-nums tracking-[0.04em] ${
                              isActive ? 'text-[#2997ff]' : 'text-[#86868b]'
                            }`}
                          >
                            {stage.step}
                          </span>
                          <h3 className="text-[20px] xl:text-[21px] font-semibold tracking-[-0.015em] text-white">
                            {stage.title}
                          </h3>
                          <p className="text-[14.5px] xl:text-[15px] leading-[1.6] text-[#a1a1a6] max-w-xl">
                            {stage.detail}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export const PinnedProcessStage: React.FC<PinnedProcessStageProps> = ({ stages }) => {
  const prefersReduced = useReducedMotion();
  const [darkImgErr, setDarkImgErr] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (isDesktop && !prefersReduced) {
    return (
      <DesktopPinnedProcess
        stages={stages}
        darkImgErr={darkImgErr}
        onError={() => setDarkImgErr(true)}
      />
    );
  }

  return (
    <Section variant="dark">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
          <Reveal direction="left" className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="How We Deliver"
              title="A clear seven-stage engineering process."
              subtitle="Every engagement follows a structured cadence so stakeholders always know what is designed, built, tested, and shipped next."
              align="left"
              dark
            />
          </Reveal>

          <div className="lg:col-span-6">
            <ClipImageReveal direction="center" delay={0.08} radius="24px">
              <div className="rounded-[24px] overflow-hidden border border-white/[0.12] bg-[#1d1d1f]">
                {!darkImgErr ? (
                  <img
                    src={architectureDarkImg}
                    alt="Modular engineering infrastructure architecture"
                    loading="lazy"
                    decoding="async"
                    onError={() => setDarkImgErr(true)}
                    className="w-full h-[220px] sm:h-[260px] object-cover"
                  />
                ) : (
                  <div className="w-full h-[220px] sm:h-[260px] bg-[#1d1d1f] flex items-center justify-center p-6 text-[#a1a1a6] text-sm">
                    Precision Software Architecture
                  </div>
                )}
              </div>
            </ClipImageReveal>
          </div>
        </div>

        <RevealGroup
          stagger={0.05}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stages.map((stage) => (
            <RevealItem key={stage.step} direction="up" className="h-full">
              <SpotlightCard dark className="rounded-[20px] h-full">
                <div className="relative z-10 rounded-[20px] bg-[#1d1d1f] border border-white/[0.1] p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[12px] font-medium text-[#2997ff] tabular-nums">
                      {stage.step}
                    </span>
                    <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.01em] text-white">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.55] text-[#a1a1a6]">
                    {stage.detail}
                  </p>
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
};
