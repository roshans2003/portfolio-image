
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../store/PortfolioContext';
import { ACHIEVEMENTS } from '../data/portfolio';
import { Award, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';

declare const gsap: any;

const Certifications: React.FC = () => {
  const { markSectionVisited } = usePortfolio();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    markSectionVisited('certs');
    
    if (gridRef.current) {
      gsap.fromTo(gridRef.current.children, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" }
      );
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-12"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black text-black uppercase tracking-tighter italic">Verification Center</h2>
        <p className="text-neutral-400 text-[10px] font-black uppercase tracking-[0.3em]">
          Validated proficiency through industry-standard certification programs.
        </p>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((cert) => (
          <div
            key={cert.id}
            className="bg-white border border-neutral-200 p-6 md:p-8 relative overflow-hidden group hover:border-black transition-all shadow-sm"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 text-black transition-opacity group-hover:opacity-10">
               <ShieldCheck size={48} />
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-neutral-50 border border-neutral-100 flex items-center justify-center text-black">
                <Award size={24} />
              </div>
              <div>
                <span className="text-[9px] font-black text-neutral-300 uppercase tracking-widest block">LEVEL: EXPERT</span>
                <span className="text-[10px] font-mono text-black font-bold uppercase italic">Verified_Credential</span>
              </div>
            </div>

            <h3 className="font-black text-black mb-2 leading-tight uppercase tracking-tight text-lg">{cert.title}</h3>
            <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mb-8">{cert.issuer} • {cert.date}</p>

            <div className="pt-6 border-t border-neutral-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-black" />
                <span className="text-[10px] text-neutral-400 font-black uppercase tracking-widest">Active</span>
              </div>
              <button className="text-[10px] flex items-center gap-1.5 text-black hover:underline font-black uppercase tracking-widest">
                Validate <ExternalLink size={10} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-neutral-50 border border-neutral-100 p-8 md:p-12 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
          <div className="flex-1 space-y-6">
             <h3 className="text-2xl font-black text-black uppercase tracking-tighter italic">Continuous Learning Ops</h3>
             <p className="text-sm text-neutral-500 leading-relaxed font-medium">
               In the DevOps landscape, the only constant is change. I maintain a rigorous study schedule to stay ahead of Cloud-Native trends, CNCF projects, and Platform Engineering practices.
             </p>
             <div className="flex gap-10">
               <div className="text-center md:text-left">
                 <div className="text-3xl font-black text-black italic">1.2k+</div>
                 <div className="text-[10px] text-neutral-400 uppercase font-black tracking-widest">Lab Hours</div>
               </div>
               <div className="w-px h-10 bg-neutral-200 self-center hidden md:block" />
               <div className="text-center md:text-left">
                 <div className="text-3xl font-black text-black italic">15+</div>
                 <div className="text-[10px] text-neutral-400 uppercase font-black tracking-widest">Tech Badges</div>
               </div>
             </div>
          </div>
          <div className="w-full md:w-64 grid grid-cols-2 gap-3 opacity-20 grayscale">
             {[1,2,3,4].map(i => (
               <div key={i} className="aspect-square bg-white border border-neutral-200 flex items-center justify-center text-black">
                  <ShieldCheck size={32} />
               </div>
             ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Certifications;
