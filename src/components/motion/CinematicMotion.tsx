import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { PREMIUM_EASE } from './MotionPrimitives';

/**
 * Desktop-only contextual cursor pill that appears ONLY when hovering elements
 * marked with `data-cursor`. Avoids double-cursor artifacts over native UI.
 */
export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const pillX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.35 });
  const pillY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      cursorX.set(e.clientX + 14);
      cursorY.set(e.clientY + 18);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = labelled ? labelled.getAttribute('data-cursor') : null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => setLabel(null);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('blur', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || prefersReduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <AnimatePresence>
        {label && (
          <motion.div
            key={label}
            style={{ x: pillX, y: pillY }}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.16, ease: PREMIUM_EASE }}
            className="fixed top-0 left-0 rounded-full bg-[#1d1d1f]/92 border border-white/15 backdrop-blur-md px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.16)] will-change-transform"
          >
            <span className="block text-[11px] font-medium tracking-[0.02em] leading-none text-white whitespace-nowrap">
              {label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic pull effect on desktop pointers for primary call-to-action controls.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.22,
}) => {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.35 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (prefersReduced) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x, y }}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * GPU-accelerated subtle 3D perspective tilt on desktop hover (flat on touch devices).
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 4.5,
}) => {
  const prefersReduced = useReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * maxTilt * 2);
    rawRotateY.set(px * maxTilt * 2);
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};

interface CinematicApertureProps {
  children: React.ReactNode;
  className?: string;
  radius?: string;
}

/**
 * Scroll-synchronized camera aperture reveal: smoothly widens clip-path,
 * settles scale, and shifts vertical depth bidirectionally with scroll position.
 */
export const CinematicAperture: React.FC<CinematicApertureProps> = ({
  children,
  className = '',
  radius = '24px',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const scale = useTransform(smooth, [0, 0.45, 1], [1.08, 1, 1.04]);
  const y = useTransform(smooth, [0, 1], [28, -28]);
  const clipPath = useTransform(
    smooth,
    [0, 0.38, 1],
    [
      `inset(9% 5% 9% 5% round ${radius})`,
      `inset(0% 0% 0% 0% round ${radius})`,
      `inset(0% 0% 0% 0% round ${radius})`,
    ]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ clipPath, y }}
        className="overflow-hidden will-change-transform"
      >
        <motion.div style={{ scale }} className="will-change-transform">
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
};

interface ScrollDirectionShiftProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up';
  distance?: number;
  className?: string;
}

/**
 * Scroll-synchronized directional choreography (reverses seamlessly on scroll up).
 */
export const ScrollDirectionShift: React.FC<ScrollDirectionShiftProps> = ({
  children,
  direction = 'left',
  distance = 22,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 70%'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 190, damping: 30, restDelta: 0.001 });
  const clampedDistance = Math.min(24, distance);
  const initialX = direction === 'left' ? -clampedDistance : direction === 'right' ? clampedDistance : 0;
  const initialY = direction === 'up' ? clampedDistance : 10;

  const x = useTransform(smooth, [0, 1], [initialX, 0]);
  const y = useTransform(smooth, [0, 1], [initialY, 0]);
  const opacity = useTransform(smooth, [0, 1], [0.5, 1]);
  const scale = useTransform(smooth, [0, 1], [0.985, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ x, y, opacity, scale }} className="h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

interface SectionCurtainProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Smooth vertical & opacity transition wrapper between major chapters (keeps scale at 1 for crisp text).
 */
export const SectionCurtain: React.FC<SectionCurtainProps> = ({
  children,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 55%'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};
