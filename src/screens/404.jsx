import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, HelpCircle } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 relative overflow-hidden font-sans px-4">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-error/5 blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[100px] pointer-events-none animate-pulse duration-4000" />

      {/* Main Content Container */}
      <div className="max-w-md w-full text-center space-y-8 relative z-10 animate-fade-in-up">
        
        {/* Massive Animated 404 Header */}
        <div className="relative inline-block select-none">
          <h1 className="text-9xl font-black tracking-widest text-base-content/10">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-5xl font-extrabold tracking-tight bg-linear-to-r from-error to-primary bg-clip-text text-transparent drop-shadow-sm">
              Lost Space
            </h2>
          </div>
        </div>

        {/* Informative Error Message */}
        <div className="space-y-3">
          <div className="inline-flex p-3 bg-error/10 text-error rounded-2xl border border-error/20 mb-2">
            <HelpCircle className="w-8 h-8 animate-bounce" />
          </div>
          <h3 className="text-2xl font-bold text-base-content">
            Page Not Found
          </h3>
          <p className="text-sm text-base-content/60 leading-relaxed max-w-sm mx-auto">
            The link you followed might be broken, or the channel page may have been deleted or moved. Let's get you back on track!
          </p>
        </div>

        {/* Action Button Panel */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {/* Go Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline border-base-300 hover:bg-base-200 hover:text-base-content w-full sm:w-auto gap-2 rounded-xl transition-all duration-200 active:scale-[0.98]"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>

          {/* Home Link Button */}
          <Link
            to="/chat"
            className="btn btn-primary w-full sm:w-auto gap-2 text-white font-medium shadow-lg shadow-primary/20 rounded-xl transition-all duration-200 active:scale-[0.98]"
          >
            <Home className="w-4 h-4" />
            Return to Chat
          </Link>
        </div>

        {/* Micro Footer Info */}
        <p className="text-xs text-base-content/40 pt-8">
          Error Code: <span className="font-mono bg-base-200 px-1.5 py-0.5 rounded text-error">ERR_ROUTE_NOT_FOUND</span>
        </p>

      </div>
    </div>
  );
};

export default NotFound;