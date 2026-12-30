import React, { useMemo, useState } from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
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

interface DemoProjectsSectionProps {
  variant?: 'white' | 'alt';
  id?: string;
  showPortfolioCta?: boolean;
}

const DemoProjectCard: React.FC<{
  project: DemoProjectItem;
  cardSurface: string;
}> = ({ project, cardSurface }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <SpotlightCard className="rounded-[24px] h-full">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View live demo: ${project.name} (opens in a new tab)`}
        className={`group relative z-10 flex flex-col h-full rounded-[24px] border border-black/[0.08] hover:border-[#0071e3]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.09)] hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden ${cardSurface}`}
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
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.045]"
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

          {/* Subtle hover overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3.5"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 text-[#1d1d1f] text-[11.5px] font-medium px-3 py-1 shadow-sm">
              <span>Open Live Site</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Card Metadata & CTA */}
        <div className="p-5 sm:p-6 flex flex-col flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] mb-2">
            <span className="font-medium text-[#0066cc]">{project.category}</span>
            <span className="text-[#6e6e73] font-medium tracking-[0.01em]">Demo Project</span>
          </div>

          <h3 className="text-[18.5px] sm:text-[19.5px] font-semibold tracking-[-0.02em] leading-[1.25] text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors">
            {project.name}
          </h3>

          <div className="mt-auto pt-5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0071e3] group-hover:bg-[#0077ed] text-white text-[13px] font-medium px-4 py-2 shadow-[0_2px_8px_rgba(0,113,227,0.18)] group-hover:shadow-[0_6px_16px_rgba(0,113,227,0.28)] transition-all duration-200 whitespace-nowrap">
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
};

export const DemoProjectsSection: React.FC<DemoProjectsSectionProps> = ({
  variant = 'alt',
  id = 'demo-projects',
  showPortfolioCta = false,
}) => {
  const prefersReduced = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<'All' | DemoCategoryGroup>('All');

  const filteredDemos = useMemo(() => {
    if (activeGroup === 'All') return DEMO_PROJECTS;
    return DEMO_PROJECTS.filter((d) => d.filterGroup === activeGroup);
  }, [activeGroup]);

  const cardSurface = variant === 'alt' ? 'bg-white' : 'bg-[#f5f5f7]';
  const inactiveTabBg = variant === 'alt' ? 'bg-white' : 'bg-[#f5f5f7]';

  return (
    <Section variant={variant} id={id} className="relative overflow-x-clip">
      {/* Subtle decorative radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.06),transparent_70%)]"
      />

      <Container className="relative z-10">
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Interactive Website Concepts · Demo Showcase"
            title="Our Demo Projects"
            subtitle="Explore our creative website concepts, thoughtfully designed for different industries and business needs."
          />
        </Reveal>

        {/* Subtle Category Filter */}
        <Reveal direction="up" delay={0.08} className="mt-9">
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
                    className={`relative px-4 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-colors duration-200 border cursor-pointer ${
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
        </Reveal>

        {/* Responsive 3-column Demo Grid (12 cards = 4x3 desktop, 6x2 tablet, 12x1 mobile) */}
        <RevealGroup
          key={activeGroup}
          stagger={0.045}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredDemos.map((project) => (
            <RevealItem key={project.id} direction="up" className="h-full">
              <DemoProjectCard project={project} cardSurface={cardSurface} />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Bottom CTA */}
        <Reveal direction="fade" delay={0.12} className="mt-12 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg" showChevron>
              Request a Website Like These
            </Button>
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
