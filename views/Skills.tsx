
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../store/PortfolioContext';
import { SKILLS } from '../data/portfolio';
import { Box, Code, Cpu, Globe, Layout, ShieldCheck } from 'lucide-react';

declare const gsap: any;

const Skills: React.FC = () => {
  const { markSectionVisited } = usePortfolio();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    markSectionVisited('skills');
    
    if (listRef.current) {
        gsap.fromTo(listRef.current.querySelectorAll('.skill-group'), 
            { opacity: 0, x: -20 }, 
            { opacity: 1, x: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" }
        );
    }
  }, []);

  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Cloud': return <Globe size={20} />;
      case 'Containers': return <Box size={20} />;
      case 'IaC': return <Cpu size={20} />;
      case 'CI/CD': return <Layout size={20} />;
      case 'Scripting': return <Code size={20} />;
      case 'Monitoring': return <ShieldCheck size={20} />;
      default: return <Cpu size={20} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-16"
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-3xl font-black text-black uppercase tracking-tighter italic">Technology Radar</h2>
        <p className="text-neutral-400 text-[10px] font-black uppercase tracking-[0.3em] max-w-2xl leading-relaxed">
          Operational efficiency metrics for infrastructure orchestration.
        </p>
      </div>

      <div ref={listRef} className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
        {categories.map((cat, idx) => (
          <div key={cat} className="space-y-10 skill-group">
            <div className="flex items-center gap-4 border-b border-neutral-100 pb-4">
              <span className="text-black p-2 bg-neutral-50">{getCategoryIcon(cat)}</span>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-black italic">{cat} System</h3>
            </div>
            
            <div className="space-y-10">
              {SKILLS.filter(s => s.category === cat).map((skill, sIdx) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-end mb-3">
                    <div>
                      <h4 className="font-black text-black uppercase tracking-tight text-sm mb-1">{skill.name}</h4>
                      <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{skill.description}</p>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-neutral-300">{skill.level}%</span>
                  </div>
                  
                  <div className="h-0.5 w-full bg-neutral-100 overflow-hidden relative">
                    <motion.div
                      className="h-full bg-black shadow-[0_0_8px_rgba(0,0,0,0.1)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: sIdx * 0.1 }}
                    />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {skill.tools.map(tool => (
                      <span key={tool} className="px-3 py-1 bg-white text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-tighter border border-neutral-100 hover:border-black hover:text-black transition-all">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-neutral-50 border border-neutral-100 p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 hover:bg-white hover:border-black transition-all duration-500">
        <div className="w-32 h-32 md:w-40 md:h-40 border-2 border-neutral-200 flex items-center justify-center relative shrink-0">
           <div className="absolute inset-2 border border-neutral-200 animate-[spin_10s_linear_infinite]" />
           <div className="absolute inset-4 border border-neutral-100 animate-[spin_5s_linear_infinite_reverse]" />
           <Cpu size={32} className="text-black" />
        </div>
        <div className="flex-1 text-center md:text-left">
           <h3 className="text-xl font-black text-black mb-4 uppercase tracking-tighter italic">Advanced Toolchain Orchestration</h3>
           <p className="text-sm text-neutral-400 max-w-2xl font-medium leading-loose">
             I architect custom automation layers on top of standard industry tools. From bespoke Kubernetes controllers to deep Terraform providers, I ensure infrastructure adheres to business-specific governance.
           </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
