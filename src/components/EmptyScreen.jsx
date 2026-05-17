import React from 'react';
import { MessageSquareCode, Sparkles, HelpCircle, ShieldCheck, ArrowLeft } from 'lucide-react';

const EmptyScreen = () => {
  return (
    <div className="flex-1 min-h-full flex flex-col items-center justify-center bg-base-100 p-6 sm:p-12 relative overflow-hidden font-sans select-none animate-fade-in">
      
      {/* 1. DECORATIVE BACKGROUND AMBIENT GLOWS */}
      <div className="absolute top-1/4 left-1/3 w-72 h-72 rounded-full bg-primary/5 blur-[90px] pointer-events-none animate-pulse duration-4000" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-secondary/5 blur-[100px] pointer-events-none animate-pulse duration-3000" />

      {/* 2. CORE CONTEXT CONTAINER */}
      <div className="flex flex-col items-center max-w-sm text-center space-y-6 relative z-10">
        
        {/* Advanced Layout Animated Logo Stack */}
        <div className="relative inline-flex group">
          {/* Animated pulsing outer radar boundaries */}
          <div className="absolute inset-0 bg-linear-to-tr from-primary to-secondary rounded-3xl opacity-20 blur-md group-hover:opacity-30 transition-opacity duration-300" />
          
          <div className="relative p-6 rounded-3xl bg-base-200 border border-base-300 shadow-xl group-hover:border-base-300/80 transition-colors duration-300">
            <MessageSquareCode className="w-14 h-14 text-primary animate-bounce duration-3000" />
            
            {/* Tiny floating particle layout flag indicator */}
            <span className="absolute -top-1 -right-1 bg-secondary text-secondary-content p-1 rounded-xl shadow-md animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Framing & Text Sub-Headings */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-base-content">
            Your Workspace is Ready
          </h2>
          <p className="text-xs sm:text-sm text-base-content/50 leading-relaxed font-medium">
            Select an ongoing cluster channel or a active team partner from the side menu stream to load live end-to-end messaging feeds.
          </p>
        </div>

        {/* 3. QUICK SYSTEM STATUS GUIDES/BADGES */}
        <div className="grid grid-cols-2 gap-2 w-full pt-2">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-base-200/50 border border-base-300/40 text-left">
            <ShieldCheck className="w-4 h-4 text-success shrink-0" />
            <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wide">
              E2E Encrypted
            </span>
          </div>

          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-base-200/50 border border-base-300/40 text-left">
            <HelpCircle className="w-4 h-4 text-info shrink-0" />
            <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wide">
              24/7 Sandbox
            </span>
          </div>
        </div>

        {/* Mobile View Pointer Helper: Show a little dynamic message instructions on small viewports */}
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full md:hidden">
          <ArrowLeft className="w-3 h-3 animate-pulse" />
          <span>Tap a profile to begin</span>
        </div>

      </div>
    </div>
  );
};

export default EmptyScreen;