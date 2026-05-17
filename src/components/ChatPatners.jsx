import React, { useEffect } from 'react';
import { useChatStore } from '../store/useChatstore.js';
import { MessageSquare, MessageCircleOff } from 'lucide-react';
import { useAuthStore } from '../store/useAuthstore.js';

const ChatPatners = ({ searchQuery = "" }) => {
  
  const { 
    chatPatners = [], 
    ischatPatnerLoading, 
    selectedUser, 
    setSelectedUser, 
    activeChat, 
    getChatsPatner 
  } = useChatStore();
  
  const { onlineUsers } = useAuthStore();

  
  useEffect(() => {
    if (activeChat === "partners") {
      getChatsPatner();
    }
  }, [activeChat, getChatsPatner]);

  // 1. Loading Spinner State
  if (ischatPatnerLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 gap-2 text-center">
        <span className="loading loading-spinner loading-sm text-primary"></span>
        <span className="text-xs font-semibold opacity-40 uppercase tracking-wider">Syncing threads...</span>
      </div>
    );
  }

  // 2. Filter partners dynamically based on the parent panel's search bar query
  const filteredPartners = chatPatners.filter(partner => 
    partner?.fullname?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    partner?.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 3. Fallback Viewport Empty Guard
  if (filteredPartners.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center space-y-2 mt-4 opacity-50">
        <MessageCircleOff className="w-8 h-8 opacity-40 text-primary" />
        <p className="text-xs font-medium text-base-content">
          {searchQuery ? "No matching chat partners" : "No recent conversations"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1 animate-fade-in">
      {filteredPartners.map((partner) => {
        const partnerId = partner._id || partner.id;
        const isCurrentActive = selectedUser?._id === partnerId || selectedUser?.id === partnerId;
        const isOnline = onlineUsers?.includes(partnerId);

        return (
          <button
            key={partnerId}
            onClick={() => setSelectedUser(partner)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-150 text-left ${
              isCurrentActive 
                ? 'bg-primary text-primary-content shadow-md' 
                : 'hover:bg-base-300/60 text-base-content'
            }`}
          >
            {/* AVATAR PORTION WITH DYNAMIC PIC FALLBACK */}
            <div className="avatar relative">
              <div className={`w-10 h-10 rounded-xl overflow-hidden font-bold text-sm shadow-inner flex items-center justify-center transition-colors ${
                isCurrentActive 
                  ? 'bg-primary-content text-primary' 
                  : 'bg-neutral text-neutral-content'
              }`}>
                {partner?.profilePic ? (
                  /* Condition A: Cloudinary Picture String exists */
                  <img 
                    src={partner.profilePic} 
                    alt={partner.fullname} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  /* Condition B: String is blank ("") -> Show Initials fallback text */
                  <span className="text-sm font-bold uppercase tracking-wider">
                    {partner?.fullname?.charAt(0) || '?'}
                  </span>
                )}
              </div>
              <span 
                className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-base-100 z-10 ${
                  isOnline ? 'bg-success' : 'bg-base-300'
                }`}
              />
            </div>

            {/* CONTEXT CONTENT INFO SECTION */}
            <div className="flex-1 truncate">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-xs truncate">
                  {partner.fullname}
                </span>
                {!isCurrentActive && (
                  <MessageSquare className="w-3 h-3 opacity-25" />
                )}
              </div>
              <div className={`text-[10px] truncate font-medium mt-0.5 ${
                isCurrentActive ? 'text-primary-content/70' : 'text-base-content/50'
              }`}>
                {partner.email}
              </div>
            </div>

          </button>
        );
      })}
    </div>
  );
};

export default ChatPatners;