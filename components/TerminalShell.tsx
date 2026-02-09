
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minimize2, Terminal as TermIcon, ChevronRight, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

declare const gsap: any;

interface TerminalShellProps {
  isOpen: boolean;
  onClose: () => void;
}

const TerminalShell: React.FC<TerminalShellProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    'ROSHAN_OS [v3.1.0-STABLE]',
    'KERNEL_VER: 5.15.0-LIGHT-PRO',
    'TYPE "help" TO VIEW PROTOCOLS.',
    ''
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (isOpen) {
      // Small delay to ensure rendering before focusing
      const timer = setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 50);
      
      const isMobile = window.innerWidth < 768;
      
      gsap.fromTo(shellRef.current, 
        { height: 0, opacity: 0, scale: 0.95 }, 
        { height: isMobile ? '80vh' : 450, opacity: 1, scale: 1, duration: 0.4, ease: "expo.out" }
      );

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.toLowerCase().trim();
    if (!cleanCmd) return;

    const newHistory = [...history, `root@devops:~$ ${cmd}`];

    switch (cleanCmd) {
      case 'help':
        newHistory.push(
          'PROTOCOL LIST:',
          '  view skills   - ACCESS TECH TELEMETRY',
          '  view projects - ACCESS CASE STUDIES',
          '  view exp      - ACCESS CAREER LOGS',
          '  ls certs      - ACCESS CREDENTIAL VAULT',
          '  contact       - INITIALIZE HANDSHAKE',
          '  clear         - FLUSH BUFFER',
          '  whoami        - DISPLAY IDENTITY',
          '  exit          - TERMINATE SESSION'
        );
        break;
      case 'view skills': 
        navigate('/skills'); 
        newHistory.push('REDIRECTING TO SKILLS_NODE...'); 
        setTimeout(onClose, 800);
        break;
      case 'view projects': 
        navigate('/projects'); 
        newHistory.push('REDIRECTING TO CASE_STUDIES...'); 
        setTimeout(onClose, 800);
        break;
      case 'view exp': 
        navigate('/experience'); 
        newHistory.push('REDIRECTING TO CAREER_LOGS...'); 
        setTimeout(onClose, 800);
        break;
      case 'ls certs': 
        navigate('/certifications'); 
        newHistory.push('REDIRECTING TO CREDENTIAL_VAULT...'); 
        setTimeout(onClose, 800);
        break;
      case 'contact': 
        navigate('/contact'); 
        newHistory.push('REDIRECTING TO HANDSHAKE_ENDPOINT...'); 
        setTimeout(onClose, 800);
        break;
      case 'clear': 
        setHistory(['BUFFER FLUSHED. TYPE "help" FOR PROTOCOLS.']); 
        setInput(''); 
        return;
      case 'whoami': 
        newHistory.push('MUHAMMAD ROSHAN S. | INFRASTRUCTURE ARCHITECT | AWS_SA_PRO | CKA_OPERATOR'); 
        break;
      case 'exit': 
        onClose(); 
        return;
      default: 
        newHistory.push(`PROTOCOL NOT FOUND: ${cleanCmd}. TYPE "help" TO VIEW VALID COMMANDS.`);
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 md:inset-auto md:bottom-24 md:right-10 w-full md:max-w-2xl z-[100] flex items-end md:block pointer-events-none">
          {/* Mobile Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
          />

          <div 
            ref={shellRef}
            className="w-full bg-white border-t md:border border-neutral-200 shadow-2xl flex flex-col overflow-hidden pointer-events-auto origin-bottom relative z-10"
          >
            {/* Terminal Header */}
            <div className="bg-neutral-50 px-5 py-3 flex items-center justify-between border-b border-neutral-100">
              <div className="flex items-center gap-3">
                <TermIcon size={14} className="text-black" />
                <span className="text-[10px] font-mono font-black text-black uppercase tracking-[0.2em] italic">Root_System_Shell</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden sm:block text-[9px] font-mono text-neutral-300 uppercase">Input: UTF-8</div>
                <button onClick={onClose} className="text-neutral-400 hover:text-black transition-colors">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Terminal Output Area */}
            <div 
              ref={scrollRef}
              className="flex-1 p-6 font-mono text-[11px] md:text-xs overflow-y-auto bg-white text-black scrollbar-hide selection:bg-black selection:text-white"
              onClick={() => inputRef.current?.focus()}
            >
              <div className="space-y-1.5">
                {history.map((line, i) => (
                  <div key={i} className="leading-relaxed whitespace-pre-wrap uppercase tracking-tighter">
                    {line.startsWith('root@') ? (
                      <span className="text-neutral-300 italic">{line}</span>
                    ) : (
                      <span className={line.includes('REDIRECTING') ? 'text-black font-black underline' : ''}>{line}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Terminal Input Line */}
              <div className="flex items-center gap-3 mt-6 border-t border-neutral-50 pt-4">
                <span className="text-neutral-400 font-bold whitespace-nowrap">root@devops:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  placeholder="TYPE PROTOCOL OR 'HELP'..."
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCommand(input)}
                  className="flex-1 bg-transparent border-none outline-none text-black focus:ring-0 p-0 uppercase tracking-tighter font-bold placeholder:text-neutral-100"
                />
                <motion.div 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-2 h-4 bg-black shrink-0"
                />
              </div>
            </div>

            {/* Shortcuts Footer */}
            <div className="bg-neutral-50 px-6 py-2 border-t border-neutral-100 flex gap-6">
               <div className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                 <span className="bg-white px-1 border border-neutral-200 rounded text-black font-bold">ESC</span> CLOSE
               </div>
               <div className="text-[8px] font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2">
                 <span className="bg-white px-1 border border-neutral-200 rounded text-black font-bold">ENTER</span> EXECUTE
               </div>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TerminalShell;
