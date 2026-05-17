import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, Zap, Shield, Database, 
  Cpu, Code2, Layers, Globe, ArrowRight 
} from 'lucide-react';

const HomePage = () => {
  // Categorized tech stack data from your package.json configurations
  const frontendStack = [
    { name: "React 19 & Router v7", desc: "Core single-page application framework with declarative state-driven page routing templates.", icon: <Code2 className="w-5 h-5 text-sky-400" /> },
    { name: "Socket.io Client", desc: "Persistent real-time WebSocket communication layer enabling instantaneous text and image streams.", icon: <Zap className="w-5 h-5 text-yellow-400" /> },
    { name: "Zustand v5", desc: "Lightweight, centralized state management supporting non-serializable websocket persistence rules.", icon: <Layers className="w-5 h-5 text-amber-500" /> },
    { name: "Tailwind CSS v4", desc: "Modern CSS utility engine utilizing fast Vite compilation pipelines for native container transitions.", icon: <Globe className="w-5 h-5 text-teal-400" /> },
    { name: "Lucide & Hot Toast", desc: "Vector graphics iconography paired with elegant optimistic async response toast notifications.", icon: <MessageSquare className="w-5 h-5 text-rose-400" /> }
  ];

  const backendStack = [
    { name: "Express 5 & Node.js", desc: "Next-generation, high-performance asynchronous REST API routing and controller engines.", icon: <Cpu className="w-5 h-5 text-emerald-400" /> },
    { name: "Socket.io (Server)", desc: "Websocket event handling matrix tracking online session mappings by authenticated database identities.", icon: <Zap className="w-5 h-5 text-yellow-400" /> },
    { name: "Arcjet Security", desc: "Advanced native middleware guard inspecting traffic behaviors to shield endpoints from malicious exploits.", icon: <Shield className="w-5 h-5 text-indigo-400" /> },
    { name: "Mongoose & MongoDB", desc: "Object data modeling schemas controlling message state lifecycles and secure user document instances.", icon: <Database className="w-5 h-5 text-green-500" /> },
    { name: "Cloudinary & JWT Token", desc: "Secure multi-part Base64 binary media file uploads paired with stateless HTTP-Only cookie verification.", icon: <Shield className="w-5 h-5 text-purple-400" /> }
  ];

  return (
    <div className="min-h-screen w-full bg-base-100 text-base-content selection:bg-primary/20 relative overflow-x-hidden font-sans">
      
      {/* 1. AMBIENT GLOW BACKGROUND ACCENTS */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/5 blur-[120px] pointer-events-none animate-pulse duration-5000" />
      <div className="absolute bottom-[10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-secondary/5 blur-[120px] pointer-events-none animate-pulse duration-4000" />

      {/* 2. HERO HEADER SECTION */}
      <header className="max-w-6xl mx-auto px-4 pt-20 pb-16 text-center space-y-6 relative z-10">
        {/* Animated Badge Container Layout */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-base-200 border border-base-300 text-xs font-bold uppercase tracking-wider text-primary/80 opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]">
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          Full-Stack Engine Node Live
        </div>

        {/* Core Title Headline */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-base-content via-primary to-secondary pb-2 opacity-0 animate-[fadeIn_0.8s_ease-out_0.2s_forwards]">
          Real-Time Sandbox <br />
          <span className="text-base-content">Architecture Matrix</span>
        </h1>

        {/* Sub-description paragraph block */}
        <p className="text-sm sm:text-base text-base-content/60 max-w-2xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
          Welcome to a secure workspace dashboard cluster powered by an production-grade tech stack. This platform blends asynchronous state reactivity with secure token authentications.
        </p>

        {/* Primary Call to Action Controls */}
        <div className="pt-4 opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
          <Link 
            to="/chat" 
            className="btn btn-primary sm:btn-md rounded-2xl group text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-98"
          >
            Enter Dashboard Network
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </header>

      {/* 3. DYNAMIC TECH SPECIFICATIONS GRID TRACK */}
      <main className="max-w-6xl mx-auto px-4 pb-24 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* COLUMN A: FRONTEND SPECS */}
        <div className="space-y-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.6s_forwards]">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shadow-inner">FE</div>
            <h2 className="font-black text-lg tracking-tight uppercase text-base-content/80">Client Reactor Layer</h2>
          </div>

          <div className="space-y-3">
            {frontendStack.map((tech, idx) => (
              <div 
                key={idx}
                className="flex gap-4 p-4 rounded-2xl bg-base-200/40 border border-base-300/60 shadow-2xs backdrop-blur-md transition-all duration-300 hover:border-base-300 hover:bg-base-200/80 hover:-translate-y-0.5 group"
              >
                <div className="p-2.5 h-fit bg-base-100 rounded-xl border border-base-300/40 transition-colors group-hover:bg-base-100/40">{tech.icon}</div>
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm text-base-content tracking-tight">{tech.name}</h4>
                  <p className="text-xs text-base-content/50 leading-relaxed font-medium">{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMN B: BACKEND SPECS */}
        <div className="space-y-4 opacity-0 animate-[slideUp_0.8s_ease-out_0.8s_forwards]">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-bold text-sm shadow-inner">BE</div>
            <h2 className="font-black text-lg tracking-tight uppercase text-base-content/80">Server Engine Core</h2>
          </div>

          <div className="space-y-3">
            {backendStack.map((tech, idx) => (
              <div 
                key={idx}
                className="flex gap-4 p-4 rounded-2xl bg-base-200/40 border border-base-300/60 shadow-2xs backdrop-blur-md transition-all duration-300 hover:border-base-300 hover:bg-base-200/80 hover:-translate-y-0.5 group"
              >
                <div className="p-2.5 h-fit bg-base-100 rounded-xl border border-base-300/40 transition-colors group-hover:bg-base-100/40">{tech.icon}</div>
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm text-base-content tracking-tight">{tech.name}</h4>
                  <p className="text-xs text-base-content/50 leading-relaxed font-medium">{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* 4. METRIC INFRASTRUCTURE FOOTER UNIT */}
      <footer className="w-full border-t border-base-300/60 bg-base-200/20 py-6 text-center text-xs font-mono text-base-content/30 relative z-10 select-none">
        Active Node Core :: cluster-deployment-v4.30
      </footer>

      {/* CSS ANIMATION HOOK DECLARATIONS LAYER */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default HomePage;