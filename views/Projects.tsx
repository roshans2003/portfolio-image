
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../store/PortfolioContext';
import { PROJECTS } from '../data/portfolio';
import { ExternalLink, Github, Terminal, Zap } from 'lucide-react';

declare const gsap: any;

const Projects: React.FC = () => {
  const { markSectionVisited } = usePortfolio();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    markSectionVisited('projects');
    
    if (containerRef.current) {
        gsap.fromTo(containerRef.current.querySelectorAll('.project-card'), 
            { opacity: 0, y: 50 }, 
            { opacity: 1, y: 0, stagger: 0.3, duration: 1, ease: "power3.out" }
        );
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-20"
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-3xl font-black text-black uppercase tracking-tighter italic">Infrastructure Case Studies</h2>
        <p className="text-neutral-400 text-[10px] font-black uppercase tracking-[0.3em] max-w-2xl leading-relaxed">
          High-impact engineering solutions for mission-critical architectural challenges.
        </p>
      </div>

      <div ref={containerRef} className="space-y-40">
        {PROJECTS.map((project, idx) => (
          <div key={project.id} className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start group project-card">
            <div className={`space-y-8 ${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-[10px] font-mono px-3 py-1 bg-black text-white font-bold uppercase tracking-widest">
                  CASE_REF: {project.id.toUpperCase()}
                </span>
                <div className="flex gap-2">
                  {project.badges.map(b => (
                    <span key={b} className="text-[9px] font-black uppercase tracking-widest text-neutral-300 border border-neutral-100 px-3 py-1">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="text-4xl font-black text-black tracking-tighter uppercase italic">{project.title}</h3>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.3em] mb-3">Context & Challenge</h4>
                  <p className="text-sm text-neutral-500 font-medium leading-relaxed italic border-l-2 border-neutral-100 pl-6">
                    "{project.problem}"
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.3em] mb-3">Operational Strategy</h4>
                  <p className="text-lg text-black font-bold leading-relaxed tracking-tight">{project.solution}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.techStack.map(tech => (
                  <span key={tech} className="px-4 py-1.5 bg-white border border-neutral-100 rounded-none text-[10px] text-neutral-400 font-black uppercase tracking-widest hover:border-black hover:text-black transition-colors">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-6 pt-6">
                <button className="flex items-center gap-3 px-8 py-3.5 bg-black text-white rounded-none text-[10px] font-black uppercase tracking-widest hover:bg-neutral-800 transition-all active:scale-95 shadow-lg">
                  <ExternalLink size={14} /> Full Audit
                </button>
                <button className="flex items-center gap-3 px-8 py-3.5 bg-white text-black rounded-none text-[10px] font-black uppercase tracking-widest hover:bg-neutral-50 transition-all border border-neutral-200 active:scale-95">
                  <Github size={14} /> Source
                </button>
              </div>
            </div>

            <div className={`relative ${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
               <div className="absolute -inset-4 bg-neutral-50 -z-10 border border-neutral-100 opacity-50 group-hover:opacity-100 transition-opacity" />
               
               <div className="bg-white p-10 border border-neutral-200 space-y-10 group-hover:border-black transition-all shadow-sm">
                  <div className="aspect-video w-full bg-neutral-50 border border-neutral-100 flex flex-col p-6 relative">
                    <div className="flex justify-between items-center mb-8">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-neutral-200" />
                        <div className="w-2 h-2 bg-neutral-200" />
                        <div className="w-2 h-2 bg-neutral-200" />
                      </div>
                      <div className="text-[9px] font-mono text-neutral-300 tracking-widest uppercase italic">metric_stream.v3</div>
                    </div>
                    
                    <div className="flex-1 flex flex-col gap-10 justify-center">
                      {project.metrics.map((m, mIdx) => (
                        <div key={m.label} className="space-y-2">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
                             <span>{m.label}</span>
                             <span className="text-black italic">{m.value}</span>
                          </div>
                          <div className="h-[1px] w-full bg-neutral-100 overflow-hidden">
                             <motion.div 
                                className="h-full bg-black" 
                                initial={{ width: 0 }}
                                whileInView={{ width: '100%' }}
                                transition={{ duration: 1.5, delay: mIdx * 0.2 }}
                             />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-neutral-100 flex items-center gap-6">
                      <div className="flex items-center gap-2">
                         <Zap size={14} className="text-black" />
                         <span className="text-[9px] text-neutral-400 font-black tracking-widest uppercase">Verified</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <Terminal size={14} className="text-neutral-400" />
                         <span className="text-[9px] text-neutral-400 font-black tracking-widest uppercase">Automated</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-neutral-300 uppercase tracking-[0.3em]">Outcome Artifacts</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-4 text-xs text-neutral-500 font-bold uppercase tracking-tight leading-loose">
                         <div className="w-1.5 h-1.5 bg-black mt-1.5 shrink-0" />
                         {project.outcome}
                      </li>
                      <li className="flex items-start gap-4 text-xs text-neutral-500 font-bold uppercase tracking-tight leading-loose">
                         <div className="w-1.5 h-1.5 bg-neutral-100 mt-1.5 shrink-0 border border-neutral-200" />
                         Standardized deployment lifecycle across 5 global regions.
                      </li>
                    </ul>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Projects;
