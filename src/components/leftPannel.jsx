import React, { useState } from 'react';
import { useChatStore } from '../store/useChatstore.js';
import AllContats from './AllContats.jsx';
import ChatPatners from './ChatPatners.jsx';
import { Search, Users, MessageSquare } from 'lucide-react';

const LeftPannel = () => {
  
  const { activeChat, setActiveTab  } = useChatStore();
  
  const [searchQuery, setSearchQuery] = useState('');

  const handleTabToggle = () => {
    if (activeChat === 'chats') {
      setActiveTab('partners'); 
    } else {
      setActiveTab('chats');
    }
  };

  return (
    <div className=" h-full bg-base-200/50 backdrop-blur-md flex flex-col border-r border-base-300">
      
      {/* Top Controller Header Box: Holds search and view-toggling inputs */}
      <div className="p-4 border-b border-base-300 space-y-3 bg-base-200/40">
        
        {/* Modern Interactive Switcher: Combines buttons into a clean block container */}
        <div className="join w-full grid grid-cols-2 bg-base-300 p-0.5 rounded-xl">
          <button 
            onClick={() => setActiveTab('chats')}
            className={`btn btn-xs join-item font-semibold border-none rounded-lg transition-all ${
              activeChat === 'chats' 
                ? 'bg-primary text-primary-content shadow-sm' 
                : 'btn-ghost text-base-content/60 hover:text-base-content'
            }`}
          >
            <Users className="w-3.5 h-3.5 mr-1.5" />
            All Contacts
          </button>
          
          <button 
            onClick={() => setActiveTab('partners')}
            className={`btn btn-xs join-item font-semibold border-none rounded-lg transition-all ${
              activeChat !== 'chats' 
                ? 'bg-primary text-primary-content shadow-sm' 
                : 'btn-ghost text-base-content/60 hover:text-base-content'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
            Chat Partners
          </button>
        </div>

        {/* Premium Integrated Search Form control layout */}
        <div className="form-control w-full">
          <div className="input input-sm input-bordered flex items-center gap-2.5 bg-base-100 border-base-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 focus-within:outline-none transition-all duration-200 rounded-xl shadow-xs">
            <Search className="w-4 h-4 opacity-40 text-primary" />
            <input 
              type="text" 
              placeholder={activeChat === 'chats' ? "Search all contacts..." : "Search chat partners..."} 
              className="grow text-xs font-medium placeholder:opacity-50 text-base-content"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')} 
                className="btn btn-ghost btn-xs btn-circle text-[10px] opacity-40 hover:opacity-100"
              >
                ✕
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Render Lists Container viewports */}
      <div className="flex-1 overflow-y-auto p-2">
        {activeChat === 'chats' ? (
          <AllContats searchQuery={searchQuery} />
        ) : (
          <ChatPatners searchQuery={searchQuery} />
        )}
      </div>

    </div>
  );
};

export default LeftPannel;