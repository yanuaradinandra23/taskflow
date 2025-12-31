
import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, Sparkles, CheckCircle2, Layout, Shield, User } from 'lucide-react';
import { UserRole } from '../types';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');

  const handleDemoLogin = () => {
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      onLogin(selectedRole);
    }, 800);
  };

  const handleRegularLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    setTimeout(() => {
      onLogin(selectedRole);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex w-full bg-white dark:bg-[#121212] animate-fade-in">
      
      {/* LEFT SIDE - Branding & Info */}
      <div className="hidden lg:flex w-1/2 bg-slate-50 dark:bg-[#1a1a1a] border-r border-slate-200 dark:border-[#2f2f2f] flex-col justify-between p-12 relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Logo Area - LOGO REMOVED */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            {/* Logo Icon removed as requested */}
            <span className="font-bold text-2xl text-slate-900 dark:text-white tracking-tight">TaskFlow</span>
          </div>

          <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-[1.15]">
            Master your workflow,<br />
            <span className="text-primary-600">amplify your impact.</span>
          </h1>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
            The intelligent workspace that combines tasks, goals, habits, and finances into one seamless experience.
          </p>
        </div>

        {/* Feature List */}
        <div className="relative z-10 space-y-5">
           <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-[#252525] border border-slate-200 dark:border-[#333] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                 <Layout className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                 <p className="font-bold text-slate-900 dark:text-white">All-in-One Dashboard</p>
                 <p className="text-sm text-slate-500 dark:text-slate-500">Tasks, Calendar, and Wiki in one place.</p>
              </div>
           </div>
           
           <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-[#252525] border border-slate-200 dark:border-[#333] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                 <Shield className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                 <p className="font-bold text-slate-900 dark:text-white">Admin Controls</p>
                 <p className="text-sm text-slate-500 dark:text-slate-500">Manage team access and visibility.</p>
              </div>
           </div>
        </div>

        <div className="relative z-10 text-xs text-slate-400 font-medium">
          © 2024 TaskFlow AI. Designed for productivity.
        </div>
      </div>

      {/* RIGHT SIDE - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-[#121212]">
        <div className="max-w-[400px] w-full">
          
          {/* Mobile Header (Only visible on small screens) */}
          <div className="lg:hidden mb-8 text-center">
             {/* Logo Icon removed as requested */}
             <h2 className="text-2xl font-bold text-slate-900 dark:text-white">TaskFlow</h2>
          </div>

          <div className="text-center lg:text-left mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Welcome back</h2>
            <p className="text-slate-500 dark:text-slate-400">Please enter your details to sign in.</p>
          </div>

          {/* Role Selection Tabs */}
          <div className="flex p-1 bg-slate-100 dark:bg-[#1a1a1a] rounded-xl mb-8">
            <button
              onClick={() => setSelectedRole('admin')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${selectedRole === 'admin' ? 'bg-white dark:bg-[#333] shadow-sm text-slate-900 dark:text-white' : 'text-slate-500'}`}
            >
              <Shield className="w-4 h-4" /> Admin
            </button>
            <button
              onClick={() => setSelectedRole('user')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${selectedRole === 'user' ? 'bg-white dark:bg-[#333] shadow-sm text-slate-900 dark:text-white' : 'text-slate-500'}`}
            >
              <User className="w-4 h-4" /> User
            </button>
          </div>

          <form onSubmit={handleRegularLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email</label>
              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-[#333] rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium shadow-sm"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                 <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
                 <a href="#" className="text-xs font-semibold text-primary-600 hover:text-primary-700">Forgot password?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-[#333] rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium shadow-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm hover:shadow-lg hover:translate-y-[-1px] active:translate-y-[1px] transition-all flex items-center justify-center gap-2"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : `Sign In as ${selectedRole === 'admin' ? 'Admin' : 'User'}`}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-[#2f2f2f]"></div></div>
            <div className="relative flex justify-center text-xs uppercase font-bold tracking-wider"><span className="bg-white dark:bg-[#121212] px-4 text-slate-400">Or continue with</span></div>
          </div>

          <button 
            onClick={handleDemoLogin}
            className="w-full py-3.5 bg-slate-50 dark:bg-[#1a1a1a] text-slate-700 dark:text-white border border-slate-200 dark:border-[#333] rounded-xl font-bold text-sm hover:bg-slate-100 dark:hover:bg-[#252525] transition-all flex items-center justify-center gap-2 group"
          >
             {isLoading ? 'Loading...' : (
                <>
                  Enter Demo Mode <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
             )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;