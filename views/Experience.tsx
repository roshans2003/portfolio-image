
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../store/PortfolioContext';
import { EXPERIENCE } from '../data/portfolio';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

declare const gsap: any;

const Experience: React.FC = () => {
  const { markSectionVisited } = usePortfolio();
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    markSectionVisited('experience');
    
    if (timelineRef.current) {
      gsap.fromTo(timelineRef.current.querySelectorAll('.exp-card'), 
        { opacity: 0, x: -30 }, 
        { opacity: 1, x: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-12 max-w-4xl mx-auto"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black text-black uppercase tracking-tighter italic">Career Trajectory</h2>
        <p className="text-neutral-400 text-[10px] font-black uppercase tracking-[0.3em]">
          Operational log of professional progression and architectural contributions.
        </p>
      </div>

      <div ref={timelineRef} className="relative space-y-8 md:space-y-12 before:absolute before:left-0 md:before:left-0 before:top-2 before:h-full before:w-[1px] before:bg-neutral-100 ml-2 md:ml-4 pl-8 md:pl-10">
        {EXPERIENCE.map((exp, idx) => (
          <div key={exp.period} className="relative exp-card">
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] md:-left-[49px] top-2 w-6 h-6 md:w-8 md:h-8 bg-white border border-neutral-200 flex items-center justify-center text-black shadow-sm z-10">
              <Briefcase size={14} />
            </div>

            <div className="bg-white border border-neutral-200 p-6 md:p-8 relative overflow-hidden group hover:border-black transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-4xl md:text-8xl font-black select-none pointer-events-none uppercase text-black">
                 {exp.company.split(' ')[0]}
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
                <div>
                  <h3 className="text-lg md:text-xl font-black text-black uppercase tracking-tight italic">{exp.role}</h3>
                  <div className="text-neutral-400 text-xs font-bold uppercase tracking-widest mt-1">{exp.company}</div>
                </div>
                <div className="flex items-center gap-2 self-start md:self-center px-3 py-1 bg-neutral-50 border border-neutral-100 text-[9px] md:text-[10px] text-neutral-500 font-mono font-bold uppercase">
                  <Calendar size={12} />
                  {exp.period}
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-neutral-500 text-xs md:text-sm leading-relaxed flex gap-3 font-medium">
                       <span className="text-black mt-1.5 shrink-0 w-1.5 h-1.5 bg-neutral-200" />
                       {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-neutral-50">
                  <h4 className="text-[9px] font-black text-neutral-300 uppercase tracking-[0.3em] mb-4 italic">Performance Metrics</h4>
                  <div className="flex flex-wrap gap-3">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-[10px] font-black text-black bg-neutral-50 px-3 py-1 border border-neutral-100 uppercase tracking-tighter">
                        <CheckCircle2 size={12} />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Experience;
