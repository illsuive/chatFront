import React, { useState, useRef } from 'react';
import { Send, Image, Smile, X } from 'lucide-react';
import { useChatStore } from '../store/useChatstore.js';
import toast from 'react-hot-toast';

const InputSection = ({ selectedUser }) => {
    
    const { sendMessage, isSending } = useChatStore(); 
    const [message, setMessage] = useState('');
    const [imagePreview, setImagePreview] = useState(null);
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 4 * 1024 * 1024) {
            toast.error('Image size must be less than 4MB');
            return;
        }

        if (!file.type.startsWith('image/')) {
            toast.error('Please pick a valid image file format');
            return;
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
            setImagePreview(reader.result);
        };
    };

    const removeImagePreview = () => {
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (isSending) return;
        if (!message.trim() && !imagePreview) {
            toast.error('Cannot emit an empty message!');
            return;
        }

        try {
            const res = await sendMessage(selectedUser?._id, message.trim(), imagePreview);
            if (res?.data?.success) {
                setMessage('');
                setImagePreview(null);
                if (fileInputRef.current) fileInputRef.current.value = ''; 
            }
        } catch (error) {
           console.error("Error sending message payload:", error);
        }
    };

    return (
        <form 
            onSubmit={handleSubmit} 
            className="p-3 sm:p-4 bg-base-100 border-t border-base-300 flex flex-col gap-2 shrink-0 z-10 w-full"
        >
            <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
                disabled={isSending} // 👈 Disable file picking during execution
            />

            {imagePreview && (
                <div className="flex items-center gap-2 p-1.5 bg-base-200/60 border border-base-300/60 rounded-xl w-fit relative group animate-fade-in mb-1">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden border border-base-300 bg-base-100">
                        <img 
                            src={imagePreview} 
                            alt="Attachment pipeline thumbnail" 
                            className={`w-full h-full object-cover ${isSending ? 'opacity-50' : ''}`} 
                        />
                    </div>
                    
                    {!isSending && (
                        <button 
                            type="button"
                            onClick={removeImagePreview} 
                            className="btn btn-circle btn-xs btn-error absolute -top-1.5 -right-1.5 text-white shadow-md scale-90"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    )}
                </div>
            )}

            <div className="flex items-center gap-2 w-full">
                <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isSending}
                    className={`btn btn-ghost btn-circle btn-sm transition-colors ${
                        imagePreview ? 'text-primary bg-primary/10 hover:bg-primary/20' : 'text-base-content/50'
                    }`}
                >
                    <Image className="w-5 h-5" />
                </button>

                <button type="button" disabled={isSending} className="btn btn-ghost btn-circle btn-sm text-base-content/50">
                    <Smile className="w-5 h-5" />
                </button>

                <input
                    type="text"
                    placeholder={
                        isSending 
                            ? "Uploading asset payload..." 
                            : imagePreview ? "Add an image caption..." : `Message @${selectedUser?.fullname || 'user'}...`
                    }
                    className="input input-sm sm:input-md input-bordered grow text-xs sm:text-sm rounded-xl bg-base-200/50 border-base-300/80 focus:outline-primary/30 text-base-content transition-all disabled:opacity-60"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSending} // 👈 Freeze text inputs while sending
                />

                <button 
                    type="submit" 
                    disabled={isSending || (!message.trim() && !imagePreview)} // Disable if sending or empty
                    className="btn btn-primary btn-sm rounded-xl px-3 sm:px-4 text-white flex items-center gap-1.5 shadow-md shadow-primary/10 transition-all min-w-17.5 sm:min-w-21.25"
                >
                    {isSending ? (
                      
                        <>
                            <span className="loading loading-spinner loading-xs"></span>
                            <span className="hidden sm:inline text-xs font-bold tracking-wide">Sending</span>
                        </>
                    ) : (
                      
                        <>
                            <span className="hidden sm:inline text-xs font-bold tracking-wide">Send</span>
                            <Send className="w-3.5 h-3.5" />
                        </>
                    )}
                </button>
            </div>
        </form>
    );
};

export default InputSection;

//  work on socket io 