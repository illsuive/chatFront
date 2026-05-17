import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight, MessageSquareCode } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { axiosInstance } from '../lib/axios.js'
import { useAuthStore } from '../store/useAuthstore.js';

const LoginPage = () => {
  const navigate = useNavigate();
  const { LogInUser} = useAuthStore();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email.trim() || !password.trim()) {
      toast.error('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await LogInUser({ email, password });
      if (response.data.success) {
        toast.success('Welcome back to your workspace!');
        setFormData({ email: '', password: '' });
        navigate('/chat');
        return;
      } else {
        toast.error(response.data.message || 'Login failed.');
      }

    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Invalid credentials. Please try again.';
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen grid lg:grid-cols-2 bg-base-100 relative overflow-hidden font-sans">

      <div className="absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-primary/10 blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 rounded-full bg-secondary/10 blur-[120px] pointer-events-none animate-pulse duration-4000" />

      <div className="hidden lg:flex flex-col items-center justify-center bg-base-200/50 backdrop-blur-md p-12 border-r border-base-300 relative z-10">
        <div className="max-w-md text-center space-y-6 animate-fade-in duration-700">
          <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary border border-primary/20 shadow-inner group hover:scale-105 transition-transform duration-300">
            <MessageSquareCode className="w-12 h-12 group-hover:rotate-6 transition-transform" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            Welcome Back.
          </h1>
          <p className="text-base-content/60 leading-relaxed">
            Pick up right where you left off. Log in to catch up on your direct messages, secure servers, and active chat channels.
          </p>

          {/* Active Status indicator widget */}
          <div className="flex items-center justify-center gap-2 pt-4 opacity-80">
            <span className="text-xs font-semibold text-success flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-success animate-ping" />
              All systems operational
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-4 sm:p-8 relative z-10">
        <div className="card w-full max-w-md bg-base-200/40 backdrop-blur-xl shadow-2xl border border-base-300/60 p-2 sm:p-4 hover:border-base-300/90 transition-all duration-300 animate-fade-in-up">
          <div className="card-body gap-6">

            <div className="text-center space-y-2">
              <div className="lg:hidden inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-2">
                <MessageSquareCode className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-base-content">
                Account Login
              </h2>
              <p className="text-sm text-base-content/60">
                Sign in to access your chat profile
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-xs uppercase tracking-wider opacity-70">Email Address</span>
                </label>
                <div className="input input-bordered flex items-center gap-3 bg-base-100/70 backdrop-blur-sm border-base-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 focus-within:outline-none transition-all duration-200 rounded-xl">
                  <Mail className="w-5 h-5 opacity-40 text-primary" />
                  <input
                    type="email"
                    name="email"
                    className="grow text-sm placeholder:opacity-50"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-control">
                <div className="flex justify-between items-center px-1">
                  <label className="label p-0">
                    <span className="label-text font-semibold text-xs uppercase tracking-wider opacity-70">Password</span>
                  </label>
                  <Link to={'/forgot-password'} href="#" className="text-xs font-medium text-primary/80 hover:text-primary hover:underline transition-all">
                    Forgot?
                  </Link>
                </div>

                <div className="input input-bordered flex items-center gap-3 bg-base-100/70 backdrop-blur-sm border-base-300 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 focus-within:outline-none transition-all duration-200 rounded-xl mt-2">
                  <Lock className="w-5 h-5 opacity-40 text-primary" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="grow text-sm placeholder:opacity-50 tracking-wide"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="btn btn-ghost btn-xs btn-circle opacity-50 hover:opacity-100 transition-opacity"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Form Submission Controller */}
              <div className="form-control mt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary w-full gap-2 text-white font-medium shadow-lg shadow-primary/20 active:scale-[0.98] transition-all duration-150 rounded-xl"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Authenticating session...
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="w-4 h-4 dynamic-arrow transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Bottom Routing Segment */}
            <div className="text-center text-sm text-base-content/60 mt-2">
              New to the platform?{' '}
              <Link to="/signup" className="font-semibold text-primary hover:text-primary-focus underline decoration-primary/30 underline-offset-4 hover:decoration-primary transition-all">
                Create an account
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;