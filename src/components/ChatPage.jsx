import React, { useEffect, useRef } from 'react';
import { useChatStore } from '../store/useChatstore.js';
import { useAuthStore } from '../store/useAuthstore.js';
import { Phone, Video, MessageSquareX, X } from 'lucide-react';
import InputSection from './inputSection.jsx';

const CenterPannel = () => {
  const { chats = [], selectedUser, setSelectedUser, getChatByuserId, isMessageLoading , subscribeToMsg , unSuscribeMsg } = useChatStore();
  const { user: currentUser , onlineUsers } = useAuthStore();
  const messageEndRef = useRef(null);
  
  useEffect(() => {
    if (selectedUser?._id) {
      getChatByuserId(selectedUser._id);
    }
  }, [selectedUser?._id, getChatByuserId]);

  useEffect(() => {
    subscribeToMsg();
    return () => {
      unSuscribeMsg();
    };
  }, [selectedUser?._id]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats]);

  if (!selectedUser) {
    return (
      <div className="flex-1 h-full flex flex-col items-center justify-center text-center p-8 opacity-40 font-medium text-xs">
        Select an identity from the dashboard list deck to initialize channels.
      </div>
    );
  }

  return (
    <div className="flex-1 h-full flex flex-col bg-base-100 overflow-hidden relative">
      
      {/* ========================================================= */}
      {/* HEADER SECTION: FIXED AT TOP                              */}
      {/* ========================================================= */}
      <div className="navbar bg-base-100 border-b border-base-300 px-4 sm:px-6 justify-between shadow-xs z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="avatar placeholder relative">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-neutral text-neutral-content font-bold shadow-inner">
              {selectedUser?.profilePic ? (
                <img src={selectedUser.profilePic} alt={selectedUser.fullname} className="w-full h-full object-cover" />
              ) : (
                <span className="uppercase text-sm">{selectedUser?.fullname?.charAt(0)}</span>
              )}
            </div>
            <span 
              className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-base-100 z-10 ${onlineUsers?.includes(selectedUser?._id || selectedUser?.id) ? 'bg-success' : 'bg-base-300'}`}
            />
          </div>
          <div className="truncate">
            <h3 className="font-bold text-sm text-base-content capitalize leading-tight truncate">{selectedUser?.fullname}</h3>
            <p className="text-[10px] sm:text-xs text-base-content/40 font-medium truncate max-w-45 sm:max-w-none">{selectedUser?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5 sm:gap-1">
          {/* <button className="btn btn-ghost btn-circle btn-sm text-base-content/60"><Phone className="w-4 h-4" /></button> */}
          {/* <button className="btn btn-ghost btn-circle btn-sm text-base-content/60"><Video className="w-4 h-4" /></button> */}
          <button onClick={() => setSelectedUser(null)} className="btn btn-ghost btn-circle btn-sm text-base-content/60">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MESSAGE AREA: SCROLLS INDEPENDENTLY                       */}
      {/* ========================================================= */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-base-200/20">
        {isMessageLoading ? (
          <div className="h-full flex flex-col items-center justify-center gap-2">
            <span className="loading loading-ring loading-md text-primary"></span>
            <span className="text-[10px] font-bold opacity-30 uppercase tracking-widest">Syncing logs...</span>
          </div>
        ) : chats.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-40 space-y-2">
            <MessageSquareX className="w-10 h-10 text-primary opacity-60" />
            <div className="space-y-0.5">
              <h4 className="font-bold text-sm text-base-content">No Messages Yet</h4>
              <p className="text-[11px] max-w-50 leading-relaxed">Say hello to break the ice and initialize secure tunnel operations!</p>
            </div>
          </div>
        ) : (
          chats.map((msg) => {
            const isMyChat = msg.senderId === currentUser?._id;
            const formattedTime = new Date(msg.createdAt).toLocaleTimeString('en-US', {
              hour: '2-digit', minute: '2-digit', hour12: true
            });

            return (
              <div key={msg._id} className={`chat ${isMyChat ? 'chat-end' : 'chat-start'} animate-fade-in`}>
                <div className="chat-image avatar placeholder">
                  <div className="w-7 h-7 rounded-lg bg-neutral text-neutral-content font-bold text-[10px] shadow-sm">
                    <span>{isMyChat ? currentUser?.fullname?.charAt(0).toUpperCase() : selectedUser?.fullname?.charAt(0).toUpperCase()}</span>
                  </div>
                </div>
                
                <div className="chat-header text-[9px] opacity-30 font-medium mb-0.5 px-1">{formattedTime}</div>
                
                {/* 
                  DYNAMIC CHAT BUBBLE REDIRECTION:
                  Uses a flex-col layout to stack the Cloudinary image attachment cleanly over any optional companion text.
                */}
                <div className={`chat-bubble text-xs font-medium max-w-xs sm:max-w-md shadow-2xs p-2.5 rounded-2xl leading-relaxed flex flex-col gap-2 ${
                  isMyChat 
                    ? 'chat-bubble-primary text-primary-content font-semibold rounded-br-none shadow-sm' 
                    : 'bg-base-100 text-base-content border border-base-300/60 rounded-bl-none'
                }`}>
                  
                  {/* CONDITION: If your message object contains a valid Cloudinary image string */}
                  {msg.image && (
                    <div className="relative rounded-xl overflow-hidden max-w-60 sm:max-w-[320px] bg-black/5 border border-base-content/5 group">
                      <img 
                        src={msg.image} 
                        alt="Chat attachment" 
                        className="w-full h-auto object-contain max-h-60 rounded-xl transition-transform duration-200 hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  )}

                  {/* CONDITION: Print the text message if it exists alongside or without the image */}
                  {msg.message && (
                    <span className={msg.image ? "px-1 pb-0.5" : ""}>
                      {msg.message}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
        <div ref={messageEndRef} />
      </div>

      {/* ========================================================= */}
      {/* INPUT CONTROL MODAL INTERFACE: ATTACHED AT THE BOTTOM     */}
      {/* ========================================================= */}
      <InputSection selectedUser={selectedUser} />

    </div>
  );
};

export default CenterPannel;
