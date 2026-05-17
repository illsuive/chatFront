import React, { useRef } from 'react';
import { useAuthStore } from '../store/useAuthstore.js';
import { ShieldCheck, Bot, Calendar, Sparkles, Terminal, Camera, Fingerprint } from 'lucide-react';
import toast from 'react-hot-toast';

const RightPannel = () => {
  
  const { user, updateProfile } = useAuthStore();
  const fileInputRef = useRef(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 4 * 1024 * 1024) {
      toast.error('Image size must be less than 4MB');
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file format');
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64String = reader.result;
      try {
        await updateProfile(base64String); 
      } catch (error) {
        console.error("Upload error context execution block:", error);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
  };

  if (!user) {
    return (
      <div className="w-full h-full bg-base-200/30 flex flex-col items-center justify-center p-6 text-center border-l border-base-300">
        <Fingerprint className="w-10 h-10 text-base-content/20 animate-pulse mb-2" />
        <p className="text-xs font-semibold uppercase tracking-wider text-base-content/30">
          No Session Identity
        </p>
      </div>
    );
  }

  const memberSince = user?.createdAt 
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'Active Session Member';

  return (
<div className="w-full h-full bg-base-200/30 flex flex-col border-l border-base-300 p-6 space-y-6 overflow-y-auto animate-fade-in">
      
      <div className="card bg-base-100 border border-base-300 shadow-sm p-4 text-center space-y-3 rounded-2xl relative overflow-hidden group">
        <div className="absolute top-0 inset-x-0 h-16 bg-linear-to-r from-primary/10 via-secondary/15 to-primary/10" />
        
        {/* HIDDEN FILE INPUT ELEMENT FIELD */}
        <input 
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {/* 3. INTERACTIVE AVATAR CLICKABLE WRAPPER BLOCK */}
        <div className="avatar placeholder justify-center pt-4 relative z-10">
          <div 
            onClick={handleAvatarClick}
            className="w-20 h-20 rounded-2xl bg-linear-to-tr from-primary to-secondary text-primary-content font-black text-2xl ring-4 ring-base-100 shadow-md transform transition-all duration-300 group-hover:scale-102 cursor-pointer relative overflow-hidden group/avatar"
          >
            {user?.profilePic ? (
              <img 
                src={user.profilePic} 
                alt={user.fullname} 
                className="w-full h-full object-cover transition-opacity duration-200 group-hover/avatar:opacity-40" 
              />
            ) : (
              <span className="group-hover/avatar:opacity-20 transition-opacity">
                {user?.fullname?.charAt(0).toUpperCase()}
              </span>
            )}

            {/* Premium Hover Camera Icon Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover/avatar:opacity-100 bg-black/20 text-white transition-all duration-200">
              <Camera className="w-5 h-5 drop-shadow-md transform scale-90 group-hover/avatar:scale-100 transition-transform" />
              <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5 drop-shadow-xs">Edit</span>
            </div>
          </div>
        </div>
        
        <div className="pt-1 space-y-0.5">
          <h4 className="font-bold text-base text-base-content tracking-tight">{user?.fullname}</h4>
          <p className="text-xs text-base-content/50 truncate font-medium px-2">{user?.email}</p>
        </div>

        <div className="badge badge-success gap-1.5 text-white font-bold py-2.5 px-3 rounded-xl shadow-xs text-[10px] mx-auto tracking-wide uppercase">
          <span className="w-1.5 h-1.5 bg-white rounded-full username" /> Active Status
        </div>
      </div>

      {/* 2. DYNAMIC WORKSPACE SECURITY ATTRIBUTES */}
      <div className="space-y-3 flex-1">
        <div className="flex items-center gap-1.5 px-1">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-[10px] font-bold tracking-widest uppercase opacity-40 text-base-content">
            Ecosystem Matrix
          </span>
        </div>
        
        <div className="space-y-2">
          {/* Node Role Specifier Attribute Box */}
          <div className="flex items-center gap-3.5 bg-base-100 border border-base-300/60 rounded-xl p-3 shadow-2xs hover:border-base-300 transition-all">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[9px] opacity-40 font-bold uppercase tracking-wider">Assigned Role</div>
              <div className="text-xs font-bold text-base-content/80 mt-0.5">Core Developer</div>
            </div>
          </div>

          {/* Secure E2E Status Indicator Box */}
          <div className="flex items-center gap-3.5 bg-base-100 border border-base-300/60 rounded-xl p-3 shadow-2xs hover:border-base-300 transition-all">
            <div className="p-2 bg-success/10 rounded-lg text-success">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[9px] opacity-40 font-bold uppercase tracking-wider">Encryption Tunnel</div>
              <div className="text-xs font-bold text-success flex items-center gap-1 mt-0.5">
                AES-256 E2E Secure
              </div>
            </div>
          </div>

          {/* Account Onboarding Dynamic Timestamp Metrix Box */}
          <div className="flex items-center gap-3.5 bg-base-100 border border-base-300/60 rounded-xl p-3 shadow-2xs hover:border-base-300 transition-all">
            <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[9px] opacity-40 font-bold uppercase tracking-wider">Member Sequence</div>
              <div className="text-xs font-bold text-base-content/80 mt-0.5">{memberSince}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. HARDWARE DEPLOYMENT FOOTER BANNER UNIT */}
      <div className="flex items-center justify-center gap-2 p-3 bg-base-300/40 rounded-xl border border-base-300 text-[10px] font-mono text-base-content/40 shadow-inner select-none">
        <Terminal className="w-3 h-3 text-primary opacity-60" />
        <span>Node Core: live-cluster-01</span>
      </div>

    </div>
  );
};

export default RightPannel;
