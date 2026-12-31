import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import studioHeroImg from '../../assets/images/corp_studio_hero_1795784561880.webp';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import {
  HeroAmbientField,
  WordReveal,
  ClipImageReveal,
} from '../motion/MotionPrimitives';
import { MagneticButton } from '../motion/CinematicMotion';

interface HeroImageProps {
  imgErr: boolean;
  onError: () => void;
}

/**
 * Dedicated desktop pinned hero component so `useScroll({ target: stageRef })`
 * ALWAYS mounts with a live DOM section reference (never binds to null).
 */
const PinnedHeroStage: React.FC<HeroImageProps> = ({ imgErr, onError }) => {
  const stageRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 32,
    restDelta: 0.001,
  });

  // Gentle scroll-synchronized choreography tuned for 720px–1080px+ laptops
  const textY = useTransform(smooth, [0, 0.55], [0, -38]);
  const textScale = useTransform(smooth, [0, 0.55], [1, 0.96]);
  const textOpacity = useTransform(smooth, [0, 0.48, 0.78], [1, 0.72, 0.14]);

  const frameY = useTransform(smooth, [0, 0.85], [0, -18]);
  const frameScale = useTransform(smooth, [0, 0.65, 1], [0.97, 1.0, 1.02]);
  const imageInnerScale = useTransform(smooth, [0, 1], [1.0, 1.1]);
  const cueOpacity = useTransform(smooth, [0, 0.16], [1, 0]);
  const frameClip = useTransform(
    smooth,
    [0, 0.48],
    ['inset(0% 3% 0% 3% round 24px)', 'inset(0% 0% 0% 0% round 24px)']
  );

  return (
    <section
      ref={stageRef}
      className="relative bg-white text-[#1d1d1f] h-[145vh] overflow-x-clip"
    >
      <div className="sticky top-12 h-[calc(100vh-3rem)] flex flex-col justify-between gap-4 xl:gap-5 pt-6 xl:pt-10 pb-4 overflow-hidden">
        <HeroAmbientField />

        {/* Opening Title Layer */}
        <motion.div
          style={{ y: textY, scale: textScale, opacity: textOpacity }}
          className="relative z-10 shrink-0 will-change-transform"
        >
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <Reveal direction="down" immediate delay={0.04} distance={14}>
                <p className="text-[12.5px] xl:text-[13px] font-medium text-[#0066cc] tracking-[0.015em] mb-2.5 xl:mb-3.5">
                  Build smart. Scale faster. · Software & IT Solutions in India
                </p>
              </Reveal>

              <h1 className="text-[clamp(2.5rem,4.4vw,4.35rem)] font-semibold tracking-[-0.036em] leading-[1.05] text-[#1d1d1f] [text-wrap:balance]">
                <WordReveal
                  text="Software engineered for"
                  as="span"
                  immediate
                  delay={0.06}
                  stagger={0.05}
                  className="block"
                />
                <WordReveal
                  text="what your business builds next."
                  as="span"
                  immediate
                  delay={0.18}
                  stagger={0.05}
                  className="block"
                />
              </h1>

              <Reveal direction="up" immediate delay={0.32} distance={14}>
                <p className="mt-3.5 xl:mt-4 text-[16px] xl:text-[18px] leading-[1.5] text-[#6e6e73] max-w-2xl mx-auto font-normal">
                  From custom software, websites, and mobile apps to e-commerce stores, inventory
                  billing systems, and automation—we build dependable products ready to scale.
                </p>
              </Reveal>

              <div className="mt-5 xl:mt-6 flex flex-wrap items-center justify-center gap-5">
                <Reveal direction="up" immediate delay={0.38} distance={12}>
                  <MagneticButton>
                    <Button to="/contact" variant="primary" size="lg" data-cursor="Let’s Talk">
                      Start Your Project
                    </Button>
                  </MagneticButton>
                </Reveal>
                <Reveal direction="up" immediate delay={0.44} distance={12}>
                  <Button to="/services" variant="link" size="lg" data-cursor="Explore">
                    Explore Our Services
                  </Button>
                </Reveal>
              </div>
            </div>
          </Container>
        </motion.div>

        {/* Scroll-Scrubbed Cinema Visual Frame */}
        <motion.div
          style={{ y: frameY, scale: frameScale }}
          className="relative z-10 w-full max-w-[1200px] mx-auto px-6 flex-1 min-h-[200px] flex items-center will-change-transform"
        >
          <motion.div
            style={{ clipPath: frameClip }}
            className="relative w-full h-full max-h-[380px] xl:max-h-[420px] overflow-hidden border border-black/[0.08] bg-[#f5f5f7] shadow-[0_20px_60px_rgba(0,0,0,0.08)] will-change-transform"
          >
            {!imgErr ? (
              <motion.img
                src={studioHeroImg}
                alt="Axentra Technologies software engineering workstation"
                decoding="async"
                fetchPriority="high"
                style={{ scale: imageInnerScale }}
                onError={onError}
                className="w-full h-full object-cover will-change-transform"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#f5f5f7] to-[#e8e8ed] flex items-center justify-center p-8 text-center">
                <p className="text-[15px] text-[#6e6e73]">
                  Custom Software · Web & Mobile Applications · AI & Cloud Systems
                </p>
              </div>
            )}

            {/* Subtle cinematic vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent"
            />
          </motion.div>
        </motion.div>

        {/* Scroll Cue Row — cleanly separated below image so it never overlaps */}
        <motion.div
          style={{ opacity: cueOpacity }}
          aria-hidden="true"
          className="relative z-20 shrink-0 flex items-center justify-center pointer-events-none"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-black/[0.08] px-3 py-1 text-[11px] font-medium text-[#6e6e73] shadow-xs">
            <span>Scroll to explore</span>
            <ArrowDown className="w-3 h-3 animate-bounce" />
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export const CinematicHeroStage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  if (isDesktop && !prefersReduced) {
    return <PinnedHeroStage imgErr={heroImgErr} onError={() => setHeroImgErr(true)} />;
  }

  // Mobile / tablet / reduced-motion: crisp natural non-pinned hero
  return (
    <section className="relative overflow-x-clip bg-white text-[#1d1d1f] pt-16 pb-20 md:pt-24 md:pb-28">
      <HeroAmbientField />
      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal direction="down" immediate delay={0.04} distance={14}>
            <p className="text-[13px] font-medium text-[#0066cc] tracking-[0.01em] mb-4">
              Build smart. Scale faster. · Software & IT Solutions in India
            </p>
          </Reveal>

          <h1 className="text-[clamp(2.35rem,5.5vw,4.75rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#1d1d1f] [text-wrap:balance]">
            <WordReveal
              text="Software engineered for"
              as="span"
              immediate
              delay={0.06}
              stagger={0.055}
              className="block"
            />
            <WordReveal
              text="what your business builds next."
              as="span"
              immediate
              delay={0.18}
              stagger={0.055}
              className="block"
            />
          </h1>

          <Reveal direction="up" immediate delay={0.32} distance={16}>
            <p className="mt-6 text-[17px] md:text-[20px] leading-[1.5] text-[#6e6e73] max-w-2xl mx-auto font-normal">
              From custom software, websites, and mobile apps to e-commerce stores, inventory
              billing systems, and automation—we build dependable products ready to scale.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <Reveal direction="up" immediate delay={0.38} distance={14}>
              <Button to="/contact" variant="primary" size="lg">
                Start Your Project
              </Button>
            </Reveal>
            <Reveal direction="up" immediate delay={0.44} distance={14}>
              <Button to="/services" variant="link" size="lg">
                Explore Our Services
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <ClipImageReveal immediate delay={0.28} radius="24px" direction="up">
            <div className="rounded-[24px] overflow-hidden border border-black/[0.08] bg-[#f5f5f7] shadow-[0_12px_48px_rgba(0,0,0,0.06)]">
              {!heroImgErr ? (
                <img
                  src={studioHeroImg}
                  alt="Axentra Technologies software engineering workstation"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setHeroImgErr(true)}
                  className="w-full h-[250px] sm:h-[380px] object-cover"
                />
              ) : (
                <div className="w-full h-[250px] sm:h-[380px] bg-gradient-to-br from-[#f5f5f7] to-[#e8e8ed] flex items-center justify-center p-8 text-center">
                  <p className="text-[15px] text-[#6e6e73]">
                    Custom Software · Web & Mobile Applications · AI & Cloud Systems
                  </p>
                </div>
              )}
            </div>
          </ClipImageReveal>
        </div>
      </Container>
    </section>
  );
};
