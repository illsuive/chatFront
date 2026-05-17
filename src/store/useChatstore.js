import { create } from "zustand";
import {axiosInstance} from '../lib/axios.js'
import toast from 'react-hot-toast'
import { useAuthStore } from './useAuthstore.js'

export const useChatStore = create((set , get) => ({
    allContacts : [] ,
    chats : [],
    chatPatners : [],
    activeChat : "chats",
    selectedUser : null ,
    isUserLoading : false ,
    ischatPatnerLoading : false ,
    isMessageLoading : false ,
    isSoundEnable : localStorage.getItem('isSoundEnable') === 'true' ,
    isSending: false,
    
    toggleSound : () => {
        const isSoundEnable = localStorage.setItem('isSoundEnable' , !get().isSoundEnable)
        set({isSoundEnable : !get().isSoundEnable})
    },

    setActiveTab : (tab) => {
        set({activeChat : tab})
    },

    setSelectedUser : (user) => {
        set({selectedUser : user})
    },

    getAllContacts : async () => {
        try {
            set({isUserLoading : true})
            const response = await axiosInstance.get('/message/users')
            set({allContacts : response.data.users})
            return response
        } catch (error) {
            toast.error('Failed to fetch contacts')
        }finally{
            set({isUserLoading : false})
        }
    } ,

    getChatsPatner : async () => {
        try {
            set({ischatPatnerLoading : true})
            const response = await axiosInstance.get('/message/chat-partners')
            set({chatPatners : response.data.data})
            return response
        } catch (error) {
            toast.error('Failed to fetch chat partners')
        }finally{
            set({ischatPatnerLoading : false})
        }
    },

    getChatByuserId : async (userId) => {
        try {
            set({isMessageLoading : true})
            const response = await axiosInstance.get(`/message/${userId}`)
            if (response.data.success) {
                set({chats : response.data.data})
                return response
            }
        } catch (error) {
            toast.error('Failed to fetch chat')
        } finally {
            set({isMessageLoading : false})
        }
    },

    sendMessage: async (receiverId, message, image) => {
        try {
            set({ isSending: true }); // 👈 Set loading to true immediately when starting
            const response = await axiosInstance.post(`/message/send-message/${receiverId}`, { message, image });
            
            if (response.data.success) {
                set({ chats: [...get().chats, response.data.data] });
                return response;
            }
        } catch (error) {
            toast.error('Failed to send message');
            throw error; 
        } finally {
            set({ isSending: false }); 
        }
    },
    subscribeToMsg : ()=> {
        const {selectedUser } = get()
        if (!selectedUser) return

        const {socket} = useAuthStore.getState()
        if (!socket) return;

        socket.on("receiveMessage", (message) => {
            const activeChatUser = get().selectedUser;
            // Only append if the incoming message was sent by the person we are currently viewing
            if (message.senderId !== activeChatUser?._id && message.senderId !== activeChatUser?.id) return;

            set({ chats: [...get().chats, message] });
        });
    },
    unSuscribeMsg : ()=> {
        const {socket } = useAuthStore.getState()
        if (socket) socket.off("receiveMessage")
    }

}))

// work on chat box now