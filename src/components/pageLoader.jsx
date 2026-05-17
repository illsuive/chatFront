import React from 'react';
import { MessageSquareCode, Loader2 } from 'lucide-react';

const PageLoader = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-base-100 relative overflow-hidden font-sans">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/5 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-[100px] pointer-events-none animate-pulse duration-4000" />

      {/* Main Loader Content */}
      <div className="flex flex-col items-center space-y-6 relative z-10 text-center px-4 animate-fade-in">
        
        {/* Animated App Icon Shell */}
        <div className="relative inline-flex p-4 rounded-2xl bg-base-200 border border-base-300 shadow-xl group">
          <MessageSquareCode className="w-12 h-12 text-primary animate-pulse" />
          
          {/* External radar ping ring */}
          <span className="absolute inset-0 rounded-2xl border border-primary/30 animate-ping opacity-70" />
        </div>

        {/* Branding & Subtitle Context */}
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold tracking-tight bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            Connecting to MoonChat
          </h2>
          <p className="text-xs text-base-content/50 font-medium max-w-60 mx-auto tracking-wide">
            Securing your channel connections and loading active threads...
          </p>
        </div>

        {/* DaisyUI Modern Loader + Spinner */}
        <div className="flex items-center gap-3 bg-base-200/60 backdrop-blur-sm border border-base-300/80 px-4 py-2.5 rounded-full shadow-inner">
          <Loader2 className="w-4 h-4 text-primary animate-spin" />
          <span className="text-xs font-semibold text-base-content/70 tracking-wider uppercase">
            Syncing Session
          </span>
        </div>

      </div>    
    </div>
  );
};

export default PageLoader;