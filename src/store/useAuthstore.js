import toast from 'react-hot-toast';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { devtools } from 'zustand/middleware';
import { axiosInstance } from '../lib/axios.js';
import { io } from 'socket.io-client';

const Base_Url = `${import.meta.env.VITE_SERVER_URL}`;

export const useAuthStore = create(
    devtools(
        persist(
            (set, get) => ({
                user: null,
                isAuthenticated: false,
                isSigningUp: false,
                isLoggingIn: false,
                socket: null, 
                onlineUsers: [], 

                signUpUser: async (data) => {
                    set({ isSigningUp: true });
                    try {
                        const response = await axiosInstance.post('/auth/register', data);
                        return response;
                    } catch (error) {
                        const errMsg = error.response?.data?.message || error.message;
                        toast.error(errMsg);
                        throw error;
                    } finally {
                        set({ isSigningUp: false });
                    }
                },

                CheckAuth: async () => {
                    try {
                        const response = await axiosInstance.get('/auth/check');
                        if (response.data.success) {
                            set({ user: response.data.user, isAuthenticated: true });
                        get().connectSocket();
                        } else {
                            set({ user: null, isAuthenticated: false });
                        }
                    } catch (error) {
                        set({ user: null, isAuthenticated: false });
                    }
                },

                LogInUser: async (data) => {
                    try {
                        const response = await axiosInstance.post('/auth/login', data);
                        set({ user: response.data.user, isAuthenticated: true });
                        get().connectSocket();
                        return response;
                    } catch (error) {
                        const errMsg = error.response?.data?.message || error.message;
                        toast.error(errMsg);
                        throw error;
                    }
                },

                LogOutUser: async () => {
                    try {
                        const response = await axiosInstance.post('/auth/logout');
                        set({ user: null, isAuthenticated: false });
                        get().disconnectSocket();
                        return response;
                    } catch (error) {
                        const errMsg = error.response?.data?.message || error.message;
                        toast.error(errMsg);
                        throw error;
                    } finally {
                        set({ isAuthenticated: false });
                    }
                },

                updateProfile: async (base64Image) => {
                    let loadingToast;
                    try {
                        loadingToast = toast.loading('Uploading profile picture...');

                        const response = await axiosInstance.put('/auth/update-profile', {
                            profilePic: base64Image
                        });

                        if (response.data.success) {
                            toast.dismiss(loadingToast);
                            toast.success('Profile picture updated successfully!');

                            set((state) => ({
                                user: {
                                    ...state.user,
                                    profilePic: response.data.user?.profilePic || response.data.profilePic || base64Image
                                }
                            }));

                            return response;
                        }
                    } catch (error) {
                        if (loadingToast) toast.dismiss(loadingToast);
                        const errMsg = error.response?.data?.message || 'Failed to upload profile picture';
                        toast.error(errMsg);
                        throw error;
                    }
                },

                connectSocket: async () => {
                    const { user } = get();
                    if (!user || get().socket?.connected) {
                        return;
                    }

                    const socket = io(Base_Url, {
                        withCredentials: true
                    });
                    
                    socket.connect();
                    set({ socket });

                    socket.on('onlineUsers', (users) => {
                        set({ onlineUsers: users });
                    });
                },

                disconnectSocket: () => {
                    if (get().socket) {
                        get().socket.disconnect();
                        set({ socket: null, onlineUsers: [] }); 
                    }
                }
            }),
            {
                name: 'chat-auth-storage',
                partialize: (state) => ({
                    user: state.user,
                    isAuthenticated: state.isAuthenticated
                })
            }
        ),
        {
            name: 'AuthStore'
        }
    )
);