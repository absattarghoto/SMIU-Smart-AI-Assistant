
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Mail, Lock, AlertCircle, Bot, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Artificial delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    const success = login(email, password);
    if (success) {
      navigate('/admin');
    } else {
      setError('Invalid email or password. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-white dark:bg-dark-900 overflow-hidden transition-colors duration-300">
      {/* Background Decorative Elements - Inspired by Home page */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.05]"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {/* Left Side: Branding/Inspiration */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hidden lg:block flex-1 space-y-6"
        >
          <div className="inline-flex items-center space-x-2 px-5 py-1.5 rounded-full bg-primary-600/10 dark:bg-primary-600/20 backdrop-blur-md border border-primary-400/30 text-primary-700 dark:text-primary-300 font-bold text-xs">
            <ShieldCheck size={16} />
            <span>SMIU Administrative Portal</span>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-black text-neutral-900 dark:text-white leading-[1.1] tracking-tighter">
            Manage your <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-500">
              AI Intelligence
            </span>
          </h1>
          
          <p className="text-lg text-neutral-500 dark:text-gray-400 font-medium leading-relaxed max-w-sm">
            Securely access the command center to train, monitor, and refine the SMIU Smart AI Assistant.
          </p>

          <div className="flex items-center space-x-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-4 border-white dark:border-dark-900 bg-neutral-100 dark:bg-dark-800 flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Admin" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-[10px] font-bold text-neutral-400 dark:text-gray-500 uppercase tracking-widest">Authorized Access Only</p>
          </div>
        </motion.div>

        {/* Right Side: Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="w-full max-w-md"
        >
          <div className="bg-white/80 dark:bg-dark-800/80 backdrop-blur-2xl rounded-[2.5rem] border border-neutral-200/50 dark:border-white/10 shadow-2xl shadow-primary-500/10 overflow-hidden">
            <div className="p-6 sm:p-10">
              <div className="flex flex-col items-center mb-8 text-center">
                <div className="relative mb-4">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full blur-xl opacity-20 animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-primary-600 to-secondary-600 p-4 rounded-2xl shadow-lg">
                    <Bot className="text-white w-6 h-6" />
                  </div>
                </div>
                <h2 className="text-2xl font-black text-neutral-900 dark:text-white tracking-tight">Welcome Back</h2>
                <p className="text-sm text-neutral-500 dark:text-gray-400 mt-1.5 font-medium">Please enter your admin credentials</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-neutral-400 dark:text-gray-500 uppercase tracking-[0.2em] ml-1">
                    Email Address
                  </label>
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-primary-600 transition-colors" size={16} />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-6 py-4 bg-neutral-50/50 dark:bg-dark-900/50 border border-neutral-200 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 dark:focus:ring-primary-900/10 focus:border-primary-600/30 dark:focus:border-primary-500 transition-all font-bold text-xs"
                      placeholder="admin@smiu.edu.pk"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-neutral-400 dark:text-gray-500 uppercase tracking-[0.2em] ml-1">
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-primary-600 transition-colors" size={16} />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-12 pr-6 py-4 bg-neutral-50/50 dark:bg-dark-900/50 border border-neutral-200 dark:border-dark-700 rounded-2xl dark:text-gray-100 focus:outline-none focus:ring-4 focus:ring-primary-600/5 dark:focus:ring-primary-900/10 focus:border-primary-600/30 dark:focus:border-primary-500 transition-all font-bold text-xs"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center space-x-3 text-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-2xl border border-red-100 dark:border-red-900/30"
                  >
                    <AlertCircle size={18} className="flex-shrink-0" />
                    <span className="text-[11px] font-bold">{error}</span>
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  type="submit"
                  className="relative group w-full overflow-hidden py-4 bg-neutral-950 dark:bg-white text-white dark:text-dark-900 rounded-2xl font-black shadow-xl hover:shadow-2xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-5 transition-opacity"></div>
                  <div className="relative flex items-center justify-center space-x-2">
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <LogIn size={18} />
                        <span className="text-sm">Access Dashboard</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </div>
                </motion.button>
              </form>

              <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-dark-700 flex flex-col items-center">
                <div className="flex items-center space-x-2 text-neutral-400 dark:text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                  <Sparkles size={12} />
                  <span>Powered by SMIU Smart AI</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
