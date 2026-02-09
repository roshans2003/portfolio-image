
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Box, CheckCircle, Ship, Server } from 'lucide-react';

declare const gsap: any;

const stages = [
  { icon: <GitBranch size={16} />, label: "Source", sub: "GitHub" },
  { icon: <Box size={16} />, label: "Build", sub: "Maven/Docker" },
  { icon: <CheckCircle size={16} />, label: "Test", sub: "SonarQube" },
  { icon: <Ship size={16} />, label: "Deploy", sub: "Kubernetes" },
  { icon: <Server size={16} />, label: "Ready", sub: "Production" }
];

const PipelineVisualizer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
        gsap.fromTo(containerRef.current.querySelectorAll('.node'), 
            { scale: 0, opacity: 0 }, 
            { scale: 1, opacity: 1, stagger: 0.1, duration: 0.6, ease: "back.out(2)" }
        );
    }
  }, []);

  return (
    <div ref={containerRef} className="w-full bg-white border border-neutral-200 p-8 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-[0.05] pointer-events-none group-hover:opacity-[0.08] transition-opacity">
        <div className="text-[80px] font-bold select-none tracking-tighter uppercase italic text-black">Deployment</div>
      </div>
      
      <div className="flex items-center justify-between max-w-5xl mx-auto relative z-10">
        {stages.map((stage, idx) => (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center gap-4 relative node">
              <div className="w-14 h-14 bg-white border border-neutral-200 flex items-center justify-center text-black hover:border-black hover:bg-neutral-50 transition-all cursor-crosshair">
                {stage.icon}
              </div>
              <div className="text-center">
                <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-black mb-1">{stage.label}</div>
                <div className="text-[11px] text-black font-mono opacity-60 tracking-tighter">{stage.sub}</div>
              </div>
              
              <motion.div 
                className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-black border-2 border-white"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, delay: idx * 0.5 }}
              />
            </div>
            
            {idx < stages.length - 1 && (
              <div className="flex-1 h-[1px] bg-neutral-100 relative mx-4 min-w-[40px]">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-black shadow-[0_0_8px_black]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 2, 
                    delay: idx * 0.4,
                    ease: "linear" 
                  }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-10 flex justify-between items-center px-2 border-t border-neutral-50 pt-4">
         <div className="flex gap-8">
            <div className="flex items-center gap-2 text-[10px] text-neutral-400 uppercase font-bold tracking-widest">
               <span className="w-1.5 h-1.5 bg-black" /> Availability: 100%
            </div>
            <div className="flex items-center gap-2 text-[10px] text-neutral-400 uppercase font-bold tracking-widest">
               <span className="w-1.5 h-1.5 bg-neutral-200" /> Latency: 4ms
            </div>
         </div>
         <div className="text-[10px] font-mono text-neutral-300 uppercase tracking-widest">
            Pipeline_Verified_0x4F
         </div>
      </div>
    </div>
  );
};

export default PipelineVisualizer;
