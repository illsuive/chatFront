import React, { useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { MessageSquareCode, LogOut, User, Menu } from 'lucide-react';
import { axiosInstance } from '../lib/axios.js';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/useAuthstore.js';

const Header = ({ isAuth, LogOutUser, user }) => {
    const navigate = useNavigate();
  
    const handleLogout = async () => {
        try {
            const response = await LogOutUser();
            if (response.data.success) {
                navigate('/login');
                toast.success('Logged out successfully!');
            }
        } catch (error) {
            toast.error('Something went wrong. Please try again.');
        }
    };

    const navLinks = [
        { name: 'Dashboard', path: '/chat' },
        // { name: 'Channels', path: '/channels' },
        // { name: 'Settings', path: '/settings' },
    ];

    const getLinkClass = ({ isActive }) =>
        `font-medium transition-all duration-200 rounded-lg ${isActive
            ? 'bg-primary text-primary-content hover:bg-primary-focus shadow-md'
            : 'hover:bg-base-300 text-base-content/80 hover:text-base-content'
        }`;

    return (
        <div className="navbar bg-base-200/80 backdrop-blur-md border-b border-base-300 sticky top-0 z-50 px-4 sm:px-6">

            {/* LEFT PORTION: Brand Logo & Mobile Menu Trigger */}
            <div className="navbar-start gap-2">
                {/* Mobile Dropdown (Only visible if authenticated and on small screens) */}
                {isAuth && (
                    <div className="dropdown lg:hidden">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            <Menu className="w-5 h-5" />
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-1 p-3 shadow-xl bg-base-200 rounded-box w-56 border border-base-300 gap-1"
                        >
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <NavLink to={link.path} className={getLinkClass}>
                                        {link.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Main Branding Logo Link */}
                <Link to={isAuth ? "/chat" : "/login"} className="flex items-center gap-2 group">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary group-hover:scale-105 transition-transform">
                        <MessageSquareCode className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-lg tracking-tight hidden sm:block bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                        MoonChat
                    </span>
                </Link>
            </div>

            {/* CENTER PORTION: Desktop Links (Only shown when authenticated) */}
            <div className="navbar-center hidden lg:flex">
                {isAuth && (
                    <ul className="menu menu-horizontal px-1 gap-2">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink to={link.path} className={getLinkClass}>
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* RIGHT PORTION: Dynamic Action Elements (Profile/Logout vs Login/Register) */}
            <div className="navbar-end gap-2">
                {isAuth ? (
                    /* IF USER IS AUTHENTICATED: Show Profile menu with Logout */
                    <div className="dropdown dropdown-end">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost btn-circle avatar placeholder bg-neutral border border-base-300 shadow-sm"
                        >
                            <div className="w-10 rounded-full text-neutral-content font-bold">
                                
                                {
                                    user?.profilePic ? <span><img src={user?.profilePic} alt="Profile" /></span> : <User className="w-5 h-5 mx-auto" />
                                }

                            </div>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-1 p-2 shadow-2xl bg-base-200 border border-base-300 rounded-xl w-52 gap-1 animate-fade-in"
                        >
                            <li className="menu-title px-4 py-2 border-b border-base-300 mb-1">
                                <span className="text-xs font-semibold tracking-wider uppercase opacity-50 p-0">Account</span>
                            </li>
                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="text-error hover:bg-error/10 font-medium flex items-center gap-2 mt-1"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Sign Out
                                </button>
                            </li>
                        </ul>
                    </div>
                ) : (
                    /* IF GUEST SESSION: Show Auth Actions Link Elements */
                    <div className="flex items-center gap-2">
                        <Link
                            to="/login"
                            className="btn btn-ghost btn-sm sm:btn-md rounded-xl font-medium"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/signup"
                            className="btn btn-primary btn-sm sm:btn-md text-white font-medium shadow-md shadow-primary/10 rounded-xl active:scale-[0.98] transition-all"
                        >
                            Get Started
                        </Link>
                    </div>
                )}
            </div>

        </div>
    );
};

export default Header;