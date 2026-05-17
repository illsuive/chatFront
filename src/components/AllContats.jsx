// src/components/AllContats.jsx
import React , { useEffect} from 'react';
import { useChatStore } from '../store/useChatstore.js';
import { useAuthStore } from '../store/useAuthstore.js';

const AllContats = ({ searchQuery = "" }) => {
  const { allContacts, isUserLoading, setSelectedUser ,  getAllContacts , activeChat } = useChatStore();

  const {onlineUsers} = useAuthStore();

  useEffect(() => {
    if (activeChat === "chats") {
      getAllContacts();
    }
  }, [activeChat, getAllContacts]);

  if (isUserLoading) {
    return <div className="text-center p-4 text-xs opacity-50">Loading contacts...</div>;
  }

  // Filter contacts dynamically based on what the user typed into the panel above
  const filtered = (allContacts || []).filter(contact => 
    (contact?.fullname?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
    (contact?.email?.toLowerCase() || "").includes(searchQuery.toLowerCase())
  );

  if (filtered.length === 0) {
    return <div className="text-center p-4 text-xs opacity-40 font-medium">No contacts found</div>;
  }

  return (
    <div className="space-y-1">
      {filtered.map(user => {
        const isOnline = onlineUsers?.includes(user._id || user.id);
        return (
        <button 
          key={user._id || user.id} 
          onClick={() => setSelectedUser(user)}
          className="w-full flex items-center gap-3 p-2.5 rounded-xl text-left hover:bg-base-200 transition-all duration-150"
        >
          <div className="avatar placeholder relative">
            <div className="w-9 rounded-xl bg-neutral text-neutral-content font-bold text-sm">
              {
                user.profilePic ? (
                  <img src={user.profilePic} alt={user.fullname} />
                ) : (
                  <span>{user.fullname?.charAt(0).toUpperCase()}</span>
                )
              }
            </div>
            {/* Explicit Status Dot */}
            <span 
              className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-base-100 z-10 ${
                isOnline ? 'bg-success' : 'bg-base-300'
              }`}
            />
          </div>
          <div className="truncate">
            <div className="font-semibold text-xs text-base-content truncate">{user.fullname}</div>
            <div className="text-[10px] opacity-50 truncate">{user.email}</div>
          </div>
        </button>
      )})}
    </div>
  );
};

export default AllContats;