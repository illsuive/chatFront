import React from 'react';
import LeftPannel from '../components/leftPannel.jsx';
import CenterPannel from '../components/centerPannel.jsx';
import RightPannel from '../components/rightPannel.jsx';
import { useChatStore } from '../store/useChatstore.js'; 

const ChatPage = () => {
  
  const { selectedUser } = useChatStore();

  return (
    
    <div className="h-[calc(100vh-64px)] w-full grid grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[300px_1fr_320px] bg-base-100 overflow-hidden font-sans relative">
      
      {/* 1. LEFT PANEL (Sidebar Context Feeds) */}
      {/* Mobile Rule: Hide entirely if a chat thread viewport is currently selected and active */}
      <div className={`${selectedUser ? 'hidden md:flex' : 'flex'} flex-col h-full overflow-hidden`}>
        <LeftPannel />
      </div>

      {/* 2. CENTER PANEL (Main Chat Window / Empty Display Fallback) */}
      {/* Mobile Rule: Hide entirely on mobile if no user chat viewport has been selected yet */}
      <div className={`${!selectedUser ? 'hidden md:flex' : 'flex'} flex-col h-full overflow-hidden`}>
        <CenterPannel />
      </div>

      <div className="hidden lg:flex flex-col h-full overflow-hidden">
        <RightPannel />
      </div>

    </div>
  );
};

export default ChatPage;