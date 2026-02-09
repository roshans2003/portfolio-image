
import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../store/PortfolioContext';
import { GoogleGenAI } from "@google/genai";
import {
  Send,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Terminal as TermIcon,
  ShieldCheck,
  Cpu,
  Activity,
  ExternalLink,
  Copy,
  Info
} from 'lucide-react';

declare const gsap: any;

const Contact: React.FC = () => {
  const { markSectionVisited } = usePortfolio();
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [aiResponse, setAiResponse] = useState<string>('');
  const formRef = useRef<HTMLDivElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Architecture Collaboration',
    message: ''
  });

  useEffect(() => {
    markSectionVisited('contact');

    if (formRef.current) {
      gsap.fromTo(formRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
      );
    }
  }, []);

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setLogs([]);

    addLog("INITIALIZING TRANSMISSION PROTOCOL...");
    addLog("TARGET_ENDPOINT: smroshan.2003@gmail.com");

    try {
      await new Promise(r => setTimeout(r, 600));
      addLog("ESTABLISHING SECURE TUNNEL (TLS 1.3)...");

      await new Promise(r => setTimeout(r, 400));
      addLog("PACKETIZING PAYLOAD: " + (formData.message.length + formData.name.length) + " BYTES");

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `
          New contact request for Muhammad Roshan S.
          Destination: smroshan.2003@gmail.com
          
          From: ${formData.name} (${formData.email})
          Category: ${formData.category}
          Message: ${formData.message}
          
          Please provide a professional, one-sentence "Transmission Success" receipt in a DevOps/Technical style.
        `,
        config: {
          systemInstruction: "You are the RoshanOS Mail Gateway. Your job is to acknowledge receipt of messages destined for smroshan.2003@gmail.com and confirm they have been queued for the human operator."
        }
      });

      addLog("ENCRYPTING DATA WITH RSA-4096...");
      await new Promise(r => setTimeout(r, 500));

      addLog("TRANSMITTING TO GATEWAY AT 10.0.0.1...");
      await new Promise(r => setTimeout(r, 700));
      addLog("HOPS: 4 | LATENCY: 24ms");

      if (response.text) {
        setAiResponse(response.text);
        addLog("GATEWAY ACKNOWLEDGEMENT RECEIVED.");
        addLog("PROTOCOL READY FOR FINAL DISPATCH.");
        setFormState('success');
      } else {
        throw new Error("Handshake failed");
      }
    } catch (err) {
      addLog("ERROR: TRANSMISSION INTERRUPTED (ECONNRESET)");
      setFormState('error');
    }
  };

  const handleFinalDispatch = () => {
    const subject = encodeURIComponent(`[roshanOS Gateway] ${formData.category} from ${formData.name}`);
    const body = encodeURIComponent(`Hello Roshan,\n\nI am contacting you regarding: ${formData.category}\n\nMessage:\n${formData.message}\n\nBest regards,\n${formData.name}\n(${formData.email})`);
    window.location.href = `mailto:smroshan.2003@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto space-y-12"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black text-black uppercase tracking-tighter italic">Initiate_Handshake</h2>
        <p className="text-neutral-400 text-[10px] font-black uppercase tracking-[0.3em]">
          Secure transmission channel for smroshan.2003@gmail.com
        </p>
      </div>

      <div ref={formRef} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <div className="bg-white border border-neutral-200 overflow-hidden shadow-sm flex flex-col h-full">
            <div className="bg-neutral-50 p-4 border-b border-neutral-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
                </div>
                <span className="text-[10px] font-mono text-neutral-400 ml-4 hidden sm:inline">POST /api/v1/mail/transmit</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={12} className="text-black" />
                <span className="text-[10px] font-mono text-black font-black uppercase tracking-widest">TLS_ACTIVE</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {formState === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 md:p-12 flex flex-col items-center justify-center text-center flex-1 bg-white"
                >
                  <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center mb-6 shadow-2xl">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-black uppercase tracking-tighter mb-4 italic">Packet_Prepared</h3>

                  <div className="mb-8 p-6 bg-neutral-50 border border-neutral-100 flex items-start gap-4 text-left max-w-lg">
                    <Info size={20} className="text-black shrink-0 mt-1" />
                    <div>
                      <p className="text-[11px] font-black text-black uppercase tracking-widest mb-2">Protocol Note:</p>
                      <p className="text-[10px] text-neutral-500 font-mono leading-relaxed">
                        Transmission has been simulated and encrypted. To complete the delivery to <span className="text-black font-bold underline">smroshan.2003@gmail.com</span>, please click the Dispatch button below to open your local mail client.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button
                      onClick={handleFinalDispatch}
                      className="px-10 py-4 bg-black text-white font-black uppercase text-xs tracking-[0.2em] hover:bg-neutral-800 transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.15)] active:scale-95"
                    >
                      FINAL_DISPATCH_NOW <ExternalLink size={16} />
                    </button>
                    <button
                      onClick={() => { setFormState('idle'); setFormData({ name: '', email: '', category: 'Architecture Collaboration', message: '' }); }}
                      className="px-10 py-4 border border-black text-black font-black uppercase text-xs tracking-[0.2em] hover:bg-neutral-50 transition-all active:scale-95"
                    >
                      CLEAR_BUFFER
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col md:flex-row flex-1">
                  <form onSubmit={handleSubmit} className="p-8 space-y-6 flex-1 border-r border-neutral-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-neutral-300 uppercase tracking-widest">Identity_Header</label>
                        <input
                          type="text"
                          placeholder="FULL NAME"
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-white border border-neutral-100 px-4 py-3 text-sm text-black focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-neutral-100 font-bold uppercase tracking-tighter"
                          required
                          disabled={formState === 'sending'}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-neutral-300 uppercase tracking-widest">Reply_Endpoint</label>
                        <input
                          type="email"
                          placeholder="EMAIL@ENDPOINT.COM"
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white border border-neutral-100 px-4 py-3 text-sm text-black focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-neutral-100 font-bold uppercase tracking-tighter"
                          required
                          disabled={formState === 'sending'}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-neutral-300 uppercase tracking-widest">Inquiry_Class</label>
                      <select
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-white border border-neutral-100 px-4 py-3 text-sm text-black focus:outline-none focus:border-black transition-colors appearance-none rounded-none font-bold uppercase tracking-tighter"
                        disabled={formState === 'sending'}
                      >
                        <option>Architecture Collaboration</option>
                        <option>Full-time Employment</option>
                        <option>Technical Advisory</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-neutral-300 uppercase tracking-widest">Data_Payload</label>
                      <textarea
                        rows={4}
                        placeholder="DESCRIBE PROJECT SCOPE OR INQUIRY..."
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white border border-neutral-100 px-4 py-3 text-sm text-black focus:outline-none focus:border-black transition-colors resize-none rounded-none placeholder:text-neutral-100 font-bold uppercase tracking-tighter"
                        required
                        disabled={formState === 'sending'}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formState === 'sending'}
                      className="w-full py-4 bg-black hover:bg-neutral-800 disabled:bg-neutral-100 disabled:text-neutral-300 text-white font-black rounded-none transition-all flex items-center justify-center gap-3 group relative overflow-hidden uppercase tracking-widest text-xs shadow-xl active:scale-[0.98]"
                    >
                      {formState === 'sending' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                          TRANSMITTING_ENCRYPTED_PACKETS...
                        </>
                      ) : (
                        <>
                          <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                          Initiate_Transmission
                        </>
                      )}
                    </button>
                  </form>

                  <div className="w-full md:w-72 bg-neutral-900 flex flex-col border-l border-neutral-800">
                    <div className="p-3 border-b border-neutral-800 flex items-center gap-2">
                      <TermIcon size={12} className="text-neutral-500" />
                      <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Sys_Logs</span>
                    </div>
                    <div className="flex-1 p-4 font-mono text-[9px] overflow-y-auto space-y-2 scrollbar-hide bg-black/50">
                      {logs.length === 0 ? (
                        <div className="text-neutral-700 italic">WAITING FOR INPUT...</div>
                      ) : (
                        logs.map((log, i) => (
                          <div key={i} className="text-neutral-400 break-words leading-tight">
                            <span className="text-neutral-600 mr-2">{'>'}</span>
                            {log}
                          </div>
                        ))
                      )}
                      <div ref={logEndRef} />
                    </div>
                    <div className="p-3 border-t border-neutral-800 bg-black/40">
                      <div className="flex items-center justify-between text-[8px] font-mono text-neutral-600">
                        <span>GATEWAY: smroshan.2003</span>
                        <Activity size={10} className={formState === 'sending' ? 'animate-pulse text-neutral-400' : ''} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white border border-neutral-200 p-8 space-y-6 shadow-sm group hover:border-black transition-all">
            <h3 className="text-[10px] font-black text-black uppercase tracking-[0.3em] border-b border-neutral-50 pb-4 italic">Global_Endpoints</h3>
            <div className="space-y-5">
              <a href="https://www.linkedin.com/in/muhammad-roshan-s/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-neutral-400 hover:text-black transition-all group/link">
                <div className="p-3 bg-neutral-50 border border-neutral-100 group-hover/link:bg-black group-hover/link:text-white transition-all">
                  <Linkedin size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-black text-black uppercase tracking-tighter">Professional_Node</div>
                  <div className="text-[9px] uppercase font-mono tracking-tighter opacity-60">LinkedIn / Muhammad Roshan S.</div>
                </div>
              </a>
              <a href="https://github.com/roshans2003" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-neutral-400 hover:text-black transition-all group/link">
                <div className="p-3 bg-neutral-50 border border-neutral-100 group-hover/link:bg-black group-hover/link:text-white transition-all">
                  <Github size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-black text-black uppercase tracking-tighter">Source_Central</div>
                  <div className="text-[9px] uppercase font-mono tracking-tighter opacity-60">GitHub / @roshans2003</div>
                </div>
              </a>
              <div className="flex items-center gap-4 text-neutral-400 group/link">
                <div className="p-3 bg-neutral-50 border border-neutral-100 group-hover/link:border-black transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-black text-black uppercase tracking-tighter">Direct_Inbox</div>
                  <div className="text-[9px] uppercase font-mono tracking-tighter opacity-60">smroshan.2003@gmail.com</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-neutral-200 p-8 space-y-6 shadow-sm">
            <h3 className="text-[10px] font-black text-black uppercase tracking-[0.3em] border-b border-neutral-50 pb-4 italic">Infrastructure_Loc</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-neutral-400">
                <div className="p-1.5 bg-neutral-100 text-black">
                  <MapPin size={14} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-black">Coimbatore, India (Asia-South1)</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-400">
                <div className="p-1.5 bg-neutral-100 text-black">
                  <Clock size={14} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-black">Response_SLA: &lt; 24h</span>
              </div>
            </div>
            <div className="pt-4 bg-neutral-900 p-5 border border-neutral-800 rounded-none flex items-start gap-4 shadow-inner">
              <div className="p-2 bg-neutral-800 text-neutral-100">
                <Cpu size={16} />
              </div>
              <p className="text-[9px] text-neutral-400 leading-relaxed font-mono uppercase tracking-tight">
                <span className="text-white font-bold">NODE_STATUS:</span> AVAILABLE FOR HIGH-IMPACT ARCHITECTURE CONSULTING AND PLATFORM ENGINEERING OPERATIONS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
