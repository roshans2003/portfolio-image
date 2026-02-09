
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../store/PortfolioContext';
import PipelineVisualizer from '../components/PipelineVisualizer';
import { PROFILE_IMAGE } from '../data/profileImage';
import { 
  Cloud, 
  Container, 
  GitMerge, 
  Activity, 
  BarChart3, 
  Terminal as TermIcon,
  CheckCircle2,
  Circle,
  ShieldCheck
} from 'lucide-react';

declare const gsap: any;

const Overview: React.FC = () => {
  const { markSectionVisited, visitedSections } = usePortfolio();
  const statsRef = useRef<HTMLDivElement>(null);
  const briefingRef = useRef<HTMLDivElement>(null);
  const checklistRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    markSectionVisited('overview');

    if (statsRef.current && briefingRef.current && checklistRef.current) {
        gsap.fromTo(statsRef.current.children, 
            { y: 30, opacity: 0 }, 
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power3.out" }
        );
        gsap.fromTo(briefingRef.current, 
            { x: -30, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 1, delay: 0.4, ease: "power2.out" }
        );
        gsap.fromTo(checklistRef.current, 
            { x: 30, opacity: 0 }, 
            { x: 0, opacity: 1, duration: 1, delay: 0.6, ease: "power2.out" }
        );
        if (portraitRef.current) {
          gsap.fromTo(portraitRef.current,
            { scale: 1.1, opacity: 0, filter: 'grayscale(100%) brightness(0.5)' },
            { scale: 1, opacity: 1, filter: 'grayscale(100%) brightness(1)', duration: 1.5, delay: 0.8, ease: "expo.out" }
          );
        }
    }
  }, []);

  const stats = [
    { label: "Infrastructure Uptime", value: "99.99%", icon: <Activity />, trend: "NOMINAL" },
    { label: "Deployment Velocity", value: "48/DAY", icon: <GitMerge />, trend: "OPTIMIZED" },
    { label: "Cloud Fleet Size", value: "1,250", icon: <Container />, trend: "SCALING" },
    { label: "System Efficiency", value: "92%", icon: <BarChart3 />, trend: "PEAK" }
  ];

  const readinessTasks = [
    { id: 'overview', label: 'Identity Briefing Complete', desc: 'Core profile audit' },
    { id: 'skills', label: 'Tech Telemetry Active', desc: 'Skillset proficiency analysis' },
    { id: 'projects', label: 'Case Studies Verified', desc: 'Architectural audit' },
    { id: 'experience', label: 'Service Logs Synced', desc: 'Career history scan' },
    { id: 'certs', label: 'Credentials Authenticated', desc: 'Validation protocol' },
    { id: 'contact', label: 'Network Endpoint Open', desc: 'Handshake pending' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-10"
    >
      <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white border border-neutral-200 p-8 relative group hover:border-black transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 group-hover:text-black transition-all text-neutral-300">
               {React.cloneElement(stat.icon as React.ReactElement<any>, { size: 24 })}
            </div>
            <div className="flex flex-col gap-1 mb-6">
               <span className="text-neutral-400 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</span>
            </div>
            <div className="flex items-baseline justify-between">
               <span className="text-4xl font-black text-black tracking-tighter">{stat.value}</span>
               <span className="text-[9px] font-bold tracking-widest text-neutral-400 bg-neutral-100 px-2 py-0.5 uppercase">
                 {stat.trend}
               </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div ref={briefingRef} className="bg-white border border-neutral-200 overflow-hidden group">
            <div className="flex flex-col md:flex-row">
               {/* Identity Portrait Module */}
               <div className="w-full md:w-2/5 aspect-[4/5] bg-neutral-100 relative overflow-hidden shrink-0 border-b md:border-b-0 md:border-r border-neutral-200">
                  <div ref={portraitRef} className="w-full h-full relative">
                     <img 
                        src={PROFILE_IMAGE} 
                        alt="Muhammad Roshan S." 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out"
                     />
                     {/* Identity Scanning Overlay */}
                     <div className="absolute top-0 left-0 w-full h-0.5 bg-black/20 animate-[scan_3s_ease-in-out_infinite]" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  </div>
                  <div className="absolute top-4 left-4 z-10">
                     <div className="px-3 py-1 bg-black text-white text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        USER_AUTH_IDENTITY
                     </div>
                  </div>
               </div>

               {/* Mission Briefing Content */}
               <div className="flex-1 p-8 md:p-12 relative">
                  <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 pointer-events-none" />
                  
                  <div className="relative z-10 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 bg-black text-white rounded-sm">
                        <Cloud size={24} />
                      </div>
                      <h2 className="text-xl font-black text-black uppercase tracking-tighter italic">Mission_Briefing</h2>
                    </div>
                    
                    <p className="text-neutral-500 leading-relaxed mb-8 text-lg font-medium">
                      Engineered for <span className="text-black italic underline decoration-1 underline-offset-4">resilience</span> and architected for <span className="text-black italic underline decoration-1 underline-offset-4">scale</span>. I specialize in bridging high-velocity software delivery with industrial-grade infrastructure reliability.
                    </p>

                    <div className="grid grid-cols-1 gap-4 mt-auto">
                      <div className="p-4 bg-white border border-neutral-100 group-hover:border-black transition-colors">
                        <div className="text-[10px] text-neutral-400 mb-1 font-black uppercase tracking-widest">Core Command</div>
                        <div className="text-xs font-bold text-black uppercase tracking-tight">Enterprise Kubernetes Orchestration</div>
                      </div>
                      <div className="p-4 bg-white border border-neutral-100 group-hover:border-black transition-colors">
                        <div className="text-[10px] text-neutral-400 mb-1 font-black uppercase tracking-widest">Operational Ethic</div>
                        <div className="text-xs font-bold text-black uppercase tracking-tight">Immutable Infrastructure via GitOps</div>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.3em] px-1">Infrastructure_Telemetry_Stream</h3>
            <PipelineVisualizer />
          </div>
        </div>

        <div className="space-y-10">
          {/* Progress Audit Module */}
          <div ref={checklistRef} className="bg-white border border-neutral-200 p-8 shadow-sm">
            <h3 className="text-xs font-black text-black mb-8 flex items-center justify-between uppercase tracking-widest">
              <span className="flex items-center gap-3">
                <CheckCircle2 size={16} />
                Profile_Audit
              </span>
              <span className="text-[10px] font-mono text-neutral-300 italic">v3.1.2</span>
            </h3>
            <div className="space-y-6">
              {readinessTasks.map((task) => (
                <div key={task.id} className="flex gap-4 group">
                  <div className="mt-1">
                    {visitedSections.has(task.id) ? (
                      <CheckCircle2 size={18} className="text-black" />
                    ) : (
                      <Circle size={18} className="text-neutral-200" />
                    )}
                  </div>
                  <div>
                    <div className={`text-xs font-black uppercase tracking-wider ${visitedSections.has(task.id) ? 'text-neutral-300 line-through' : 'text-black'}`}>
                      {task.label}
                    </div>
                    <div className="text-[10px] text-neutral-400 font-mono mt-0.5">{task.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Logs */}
          <div className="bg-white border border-neutral-200 p-8 shadow-sm">
            <h3 className="text-xs font-black text-black mb-8 flex items-center gap-3 uppercase tracking-widest italic">
              <TermIcon size={16} />
              Recent_Deployment_Logs
            </h3>
            <div className="space-y-5">
              {[
                { tag: "v1.2.0", name: "auth-gateway", time: "2h", status: "ok" },
                { tag: "v4.0.5", name: "data-pipeline", time: "5h", status: "syncing" },
                { tag: "v2.1.0", name: "edge-compute", time: "1d", status: "ok" },
              ].map((artifact, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-neutral-50 border border-neutral-100 group hover:border-black transition-all">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-black uppercase tracking-tighter">{artifact.name}</span>
                    <span className="text-[9px] text-neutral-400 font-mono italic">{artifact.tag}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-[9px] text-neutral-400 font-mono">{artifact.time} ago</div>
                    <div className="flex items-center gap-2 justify-end mt-1">
                      <span className={`w-1.5 h-1.5 ${artifact.status === 'ok' ? 'bg-black' : 'bg-neutral-200 animate-pulse'}`} />
                      <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400">{artifact.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certification Badge Highlight */}
          <div className="bg-black p-8 text-white group overflow-hidden relative active:scale-[0.98] transition-all cursor-pointer shadow-xl">
            <div className="absolute -bottom-8 -right-8 opacity-10 text-white group-hover:scale-125 transition-transform duration-1000">
              <ShieldCheck size={180} />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-2 italic">Infrastructure_Pro</h3>
            <p className="text-xs font-bold opacity-60 mb-8 uppercase tracking-widest leading-relaxed">AWS Solutions Architect Professional & CKA Verified Operator.</p>
            <div className="flex items-center justify-between border-t border-white/20 pt-6">
               <span className="text-[10px] font-black uppercase tracking-widest">Credential_Vault</span>
               <div className="w-8 h-8 bg-white flex items-center justify-center text-black shadow-lg">
                 <ShieldCheck size={16} />
               </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
      `}</style>
    </motion.div>
  );
};

export default Overview;
