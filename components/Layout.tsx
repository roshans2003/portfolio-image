
import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Terminal,
  Layers,
  Briefcase,
  Award,
  Mail,
  Menu,
  X,
  Cpu,
  ShieldCheck,
  Cloud,
  Command
} from 'lucide-react';
import { usePortfolio } from '../store/PortfolioContext';
import { PROFILE_IMAGE } from '../data/profileImage';
import TerminalShell from './TerminalShell';

declare const gsap: any;

const Layout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const { progress, visitedSections } = usePortfolio();

  const sidebarRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      }
      if (e.key === '/' && !isTerminalOpen && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsTerminalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTerminalOpen]);

  useEffect(() => {
    const tl = gsap.timeline();
    if (window.innerWidth >= 768) {
      tl.fromTo(sidebarRef.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power4.out" }
      );
    } else {
      tl.fromTo(bottomNavRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power4.out" }
      );
    }

    tl.fromTo(headerRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }, "-=0.4"
    )
      .fromTo(contentRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 }, "-=0.2"
      );
  }, []);

  const navItems = [
    { to: "/", icon: <LayoutDashboard size={20} />, label: "Overview", id: "overview" },
    { to: "/skills", icon: <Cpu size={20} />, label: "Skills", id: "skills" },
    { to: "/projects", icon: <Layers size={20} />, label: "Projects", id: "projects" },
    { to: "/experience", icon: <Briefcase size={20} />, label: "Exp", id: "experience" },
    { to: "/certifications", icon: <Award size={20} />, label: "Certs", id: "certs" },
    { to: "/contact", icon: <Mail size={20} />, label: "Connect", id: "contact" }
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-white overflow-hidden selection:bg-black selection:text-white">
      {/* Desktop Sidebar */}
      <aside
        ref={sidebarRef}
        className={`hidden md:flex ${isSidebarOpen ? 'w-64' : 'w-20'
          } bg-white border-r border-neutral-200 transition-all duration-300 flex-col z-50`}
      >
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <div className={`flex items-center gap-3 overflow-hidden ${!isSidebarOpen && 'hidden'}`}>
            <div className="p-2 bg-black rounded-sm shrink-0">
              <Cloud size={18} className="text-white" />
            </div>
            <span className="font-bold text-black tracking-tighter whitespace-nowrap text-lg uppercase italic">roshanOS</span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-neutral-100 rounded-sm text-neutral-400 hover:text-black transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Identity Token */}
        {isSidebarOpen && (
          <div className="px-6 py-8 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full border-2 border-black p-1 mb-4 relative group overflow-hidden bg-neutral-100">
              <div className="absolute inset-0 rounded-full border border-black/10 animate-[ping_3s_linear_infinite]" />
              <img
                src={PROFILE_IMAGE}
                alt="Muhammad Roshan S."
                className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="text-center">
              <div className="text-[10px] font-black text-black uppercase tracking-widest">Operator_Online</div>
              <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-tighter mt-1">ID: MRS-NODE-01</div>
            </div>
          </div>
        )}

        <nav className="flex-1 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex items-center gap-4 px-6 py-3 transition-all relative
                ${isActive
                  ? 'text-black font-bold'
                  : 'text-neutral-400 hover:text-black'}
              `}
            >
              {({ isActive }) => (
                <>
                  <span className="min-w-[20px]">{item.icon}</span>
                  <span className={`whitespace-nowrap transition-opacity uppercase text-[10px] tracking-widest ${!isSidebarOpen ? 'opacity-0 w-0' : 'opacity-100'}`}>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute left-0 w-1 h-8 bg-black"
                    />
                  )}
                  {visitedSections.has(item.id) && isSidebarOpen && (
                    <ShieldCheck size={14} className="ml-auto text-neutral-300" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-6 border-t border-neutral-100 bg-neutral-50/30">
          <div className="mb-2 flex justify-between text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
            <span>Core_Sync</span>
            <span>{progress}%</span>
          </div>
          <div className="h-0.5 w-full bg-neutral-100 overflow-hidden">
            <motion.div
              className="h-full bg-black"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1 }}
            />
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header ref={headerRef} className="h-16 md:h-20 border-b border-neutral-100 bg-white flex items-center px-6 md:px-10 justify-between z-40">
          <div className="flex items-center gap-4">
            <div className="md:hidden w-10 h-10 rounded-full border border-neutral-200 overflow-hidden shrink-0 bg-neutral-50">
              <img src={PROFILE_IMAGE} className="w-full h-full object-cover grayscale" alt="Profile Avatar" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-black font-bold text-lg md:text-xl tracking-tighter uppercase leading-tight">Muhammad Roshan S.</h1>
              <span className="text-[8px] md:text-[10px] text-neutral-400 font-mono uppercase tracking-[0.2em]">Cloud & DevOps Engineer</span>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            {/* Command Center Toggle */}
            <button
              onClick={() => setIsTerminalOpen(!isTerminalOpen)}
              className="hidden sm:flex items-center gap-3 px-4 py-2 border border-neutral-200 hover:border-black transition-all group"
              title="Open Command Center (Ctrl+K)"
            >
              <Command size={14} className="text-neutral-400 group-hover:text-black" />
              <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest group-hover:text-black">Cmd_Center</span>
              <span className="text-[8px] bg-neutral-100 px-1.5 py-0.5 text-neutral-400 font-mono">K</span>
            </button>

            <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-neutral-50 border border-neutral-200">
              <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
              <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">Operational</span>
            </div>

            <button className="text-[9px] md:text-[10px] px-4 md:px-6 py-2 md:py-2.5 bg-black hover:bg-neutral-800 text-white font-black uppercase tracking-widest transition-all active:scale-95 shadow-sm">
              RESUME
            </button>
          </div>
        </header>

        <section ref={contentRef} className="flex-1 overflow-y-auto p-6 md:p-10 pb-24 md:pb-10 scroll-smooth bg-white">
          <AnimatePresence mode="wait">
            <Outlet />
          </AnimatePresence>
        </section>

        {/* Mobile Navigation */}
        <div
          ref={bottomNavRef}
          className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-2 py-3 z-[60] flex justify-around items-center shadow-lg"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `
                flex flex-col items-center gap-1 transition-all flex-1
                ${isActive ? 'text-black' : 'text-neutral-400'}
              `}
            >
              {({ isActive }) => (
                <>
                  <div className={`p-1.5 rounded-lg transition-colors ${isActive ? 'bg-neutral-100' : ''}`}>
                    {React.cloneElement(item.icon as React.ReactElement<any>, { size: 18 })}
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
          <button
            onClick={() => setIsTerminalOpen(true)}
            className="flex flex-col items-center gap-1 flex-1 text-neutral-400 hover:text-black"
          >
            <div className="p-1.5">
              <Terminal size={18} />
            </div>
            <span className="text-[8px] font-black uppercase tracking-widest">Root</span>
          </button>
        </div>

        <TerminalShell isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
      </main>
    </div>
  );
};

export default Layout;
