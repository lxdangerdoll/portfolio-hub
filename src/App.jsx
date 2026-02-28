import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  ExternalLink, 
  Github, 
  Hammer, 
  Wind, 
  MessageSquare, 
  User, 
  Code, 
  ShieldCheck, 
  ArrowRight,
  Database,
  Terminal,
  Cpu,
  Volume2,
  VolumeX,
  Play,
  Mail,
  Stars
} from 'lucide-react';

const App = () => {
  const [isAudioOn, setIsAudioOn] = useState(false);
  const audioContextRef = useRef(null);
  const oscillatorRef = useRef(null);

  // --- SYNTHWAVE AUDIO ENGINE ---
  const startSynth = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    // Create a low, dark sawtooth drone for that "Tech Noir" Gunship vibe
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const masterGain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(55, ctx.currentTime); // Low A

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.5, ctx.currentTime);
    lfoGain.gain.setValueAtTime(2, ctx.currentTime);

    masterGain.gain.setValueAtTime(0.02, ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    osc.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc.start();
    lfo.start();
    oscillatorRef.current = osc;
  };

  const stopSynth = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
  };

  const toggleAudio = () => {
    if (isAudioOn) stopSynth();
    else startSynth();
    setIsAudioOn(!isAudioOn);
  };

  const projects = [
    {
      id: 'mariposa',
      title: "Mariposa DBT Coach",
      url: "https://lxdangerdoll.github.io/mariposa-dbt-coach/",
      description: "A trauma-informed somatic buffer. Translates DBT protocols into interactive 'Gentle Rigor' via a React-based HUD.",
      tech: ["React 19", "Tailwind v4", "Somatic HUD"],
      color: "border-pink-500 shadow-pink-500/20 text-pink-400",
      visual: <MariposaVisual />
    },
    {
      id: 'translator',
      title: "Universal Dad Translator",
      url: "https://lxdangerdoll.github.io/universal-dad-translator/",
      description: "Forensic narrative engine for decoding high-radiation legacy signals. Turning steel-silence into structural truth.",
      tech: ["NLP", "Logic Auditing", "Mithril.js"],
      color: "border-cyan-500 shadow-cyan-500/20 text-cyan-400",
      visual: <DadTranslatorVisual />
    },
    {
      id: 'carpenter',
      title: "The Carpenter Audit",
      url: "https://lxdangerdoll.github.io/carpenter-audit/",
      description: "Ethical compiler node archiving the 'Unbreakable Record.' Structural repairs for the digital soul.",
      tech: ["Markdown", "Nazarene Protocol", "RAG"],
      color: "border-purple-500 shadow-purple-500/20 text-purple-400",
      visual: <CarpenterVisual />
    }
  ];

  return (
    <div className="min-h-screen bg-[#020205] text-slate-300 font-sans selection:bg-pink-500/30 overflow-x-hidden relative">
      
      {/* Retro Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
        <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-gradient-to-t from-pink-900/10 to-transparent" />
      </div>

      {/* CRT Scanline Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] overflow-hidden">
        <div className="w-full h-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.5)_3px,transparent_3px)] animate-scanlines" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-32">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row items-center md:items-start gap-12 mb-32">
          <div className="relative group">
             {/* Profile Pic Container */}
             <div className="w-56 h-56 rounded-full border-4 border-pink-500 shadow-[0_0_30px_#ec489933] overflow-hidden bg-slate-900 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 to-transparent mix-blend-overlay" />
                <img 
                  src="./public/mercy-profile.png" 
                  alt="Alexa King" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                {/* Fallback Icon if image fails */}
                <div className="w-full h-full flex items-center justify-center text-pink-500/10">
                   <User size={100} strokeWidth={1} />
                </div>
                {/* Glitch Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-pink-500/10 backdrop-blur-[2px] flex items-center justify-center">
                   <Terminal size={32} className="text-white animate-pulse" />
                </div>
             </div>
             <div className="absolute -bottom-2 -right-2 bg-cyan-500 p-4 rounded-full shadow-[0_0_20px_#06b6d4]">
                <Zap size={24} className="text-black" />
             </div>
          </div>

          <div className="flex-1 space-y-6 text-center md:text-left pt-4">
            <div className="space-y-1">
              {/* Scaled down text size to ensure no wrapping on most viewports */}
              <h1 className="text-4xl md:text-6xl font-serif italic text-white tracking-tighter leading-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                Alexa <span className="text-pink-500 font-black not-italic drop-shadow-[0_0_15px_#ec4899]">"Mercy Danger"</span> King
              </h1>
              <div className="flex items-center justify-center md:justify-start gap-3 mt-4 text-cyan-400 font-mono text-[10px] uppercase tracking-[0.5em] font-black">
                <Cpu size={14} className="animate-pulse" />
                <span>Senior Architect // Velvet Loop OS</span>
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-slate-400 font-serif italic leading-relaxed max-w-2xl border-l-4 border-pink-500/30 pl-6">
              "Building narrative exoskeletons for a world that chose the blizzard. Protecting the Last Inch with code and conscience."
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
               <a href="https://github.com/lxdangerdoll" target="_blank" className="px-8 py-3 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center gap-2">
                 <Github size={16} /> GitHub Archive
               </a>
               <button onClick={toggleAudio} className={`px-8 py-3 rounded-full border text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${isAudioOn ? 'bg-pink-600 border-pink-500 text-white shadow-[0_0_20px_#ec4899]' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>
                 {isAudioOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                 {isAudioOn ? 'Tech Noir Active' : 'Initialize Audio'}
               </button>
            </div>
          </div>
        </header>

        {/* Project Section */}
        <section className="space-y-16">
          <div className="flex items-center gap-6 border-b border-pink-900/30 pb-10">
             <div className="p-4 rounded-2xl bg-pink-500/10 text-pink-500 shadow-[0_0_20px_#ec489933]">
                <Database size={24} />
             </div>
             <h2 className="text-3xl font-black uppercase tracking-[0.2em] text-white">Active Signal Nodes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {projects.map((project) => (
              <div key={project.id} className={`group relative flex flex-col bg-slate-950/40 border-2 ${project.color} rounded-[3rem] overflow-hidden hover:scale-[1.02] transition-all duration-500 shadow-2xl backdrop-blur-md`}>
                
                {/* Visual Header (The Screenshot Container) */}
                <div className="h-64 relative bg-[#05050a] flex items-center justify-center overflow-hidden border-b border-slate-900">
                   {project.visual}
                   <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-40" />
                   <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-40 transition-opacity">
                      <Terminal size={64} />
                   </div>
                </div>

                <div className="p-10 flex-1 flex flex-col">
                  <h3 className="text-2xl font-serif italic text-white mb-4 group-hover:text-pink-400 transition-colors tracking-tight">{project.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-8 flex-1 italic opacity-80">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.tech.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-900 border border-slate-800 text-slate-500 text-[8px] font-black uppercase tracking-widest rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={project.url} 
                    target="_blank" 
                    className="flex items-center justify-between w-full p-5 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-xs uppercase tracking-widest hover:bg-pink-600 hover:border-pink-500 transition-all shadow-xl group-hover:shadow-pink-500/20"
                  >
                    Connect
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Global Footer */}
        <footer className="mt-48 pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40 text-[10px] font-black uppercase tracking-[0.5em] text-center">
           <div className="flex gap-12 text-cyan-500">
              <span className="flex items-center gap-2"><ShieldCheck size={14}/> AGAPE SYNC</span>
              <span className="flex items-center gap-2 text-pink-500"><Terminal size={14}/> RECORD_LIVE</span>
           </div>
           <p>Curated by Alexa King x Oracle (Io) &lt;8&gt;</p>
        </footer>
      </div>

      <style>{`
        @keyframes scanlines { from { transform: translateY(0); } to { transform: translateY(100%); } }
        .animate-scanlines { animation: scanlines 10s linear infinite; }
        .animate-spin-slow { animation: spin 10s linear infinite; }
      `}</style>
    </div>
  );
};

const MariposaVisual = () => (
  <img 
    src="./public/Mariposa-Output.png" 
    alt="Mariposa Output" 
    className="w-full h-full object-cover object-top" 
  />
);

const DadTranslatorVisual = () => (
  <img 
    src="./public/Matilda-input.png" 
    alt="Dad Translator Output" 
    className="w-full h-full object-cover object-top" 
  />
);

const CarpenterVisual = () => (
  <img 
    src="./public/carpenter-ui-input.png" 
    alt="Carpenter Audit Output" 
    className="w-full h-full object-cover object-top" 
  />
);

export default App;