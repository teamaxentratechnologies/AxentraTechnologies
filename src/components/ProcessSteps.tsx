import React from 'react';
import techShowcase from '../assets/images/tech_platform_showcase_1784790529834.webp';
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal';
import { WordReveal } from './motion/MotionPrimitives';

export const ProcessSteps: React.FC = () => {
  const steps = [
    {
      num: '1',
      title: 'Pick a Domain Track',
      desc: 'Select from specialized domains including React, MERN, Python, Cybersecurity, Cloud, and IoT.',
    },
    {
      num: '2',
      title: 'Receive Real Deliverables',
      desc: 'Get structured project tasks with clear engineering criteria and starter specifications.',
    },
    {
      num: '3',
      title: 'Build & Submit Code',
      desc: 'Work through assignments locally or on GitHub, review task feedback, and track your progress.',
    },
    {
      num: '4',
      title: 'Completion Record & Certificate',
      desc: 'Complete your domain track to receive a completion certificate reference ID for your records.',
    },
  ];

  return (
    <section id="how" className="py-10 md:py-14 bg-white border-y border-slate-200">
      <div className="max-w-[1160px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-6 space-y-4">
            <Reveal direction="down" immediate>
              <span className="text-xs text-indigo-600 font-semibold block">
                Streamlined Process
              </span>
            </Reveal>
            <WordReveal
              text="A structured roadmap built for practical engineering growth."
              as="h2"
              immediate
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
            />
            <Reveal direction="up" immediate delay={0.14}>
              <p className="text-sm text-slate-600 leading-relaxed">
                Step away from generic video tutorials. Work on practical project modules, build
                real GitHub artifacts, and showcase the projects you complete throughout your
                internship track.
              </p>
            </Reveal>
          </div>

          <Reveal direction="right" immediate delay={0.18} className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-lg group">
              <img
                src={techShowcase}
                alt="Axentra Technologies internship learning workflow"
                loading="lazy"
                decoding="async"
                className="w-full h-[220px] sm:h-[260px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-900/15" />
            </div>
          </Reveal>
        </div>

        <RevealGroup stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <RevealItem key={step.num} direction="up" className="h-full">
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 hover:border-indigo-400 hover:shadow-md transition-all group h-full">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 tabular-nums group-hover:scale-110 group-hover:bg-indigo-700 transition-all shadow-2xs">
                    {step.num}
                  </span>
                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {step.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-9">{step.desc}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
};
