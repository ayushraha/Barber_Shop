import React, { useState } from 'react';
import { Role, User as UserType } from '../types';
import { User, Lock, Mail, Scissors, ArrowRight, UserCircle, KeyRound, CheckCircle2 } from 'lucide-react';
import Logo from './Logo';

interface AuthProps {
  onLogin: (user: UserType) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<Role>('CUSTOMER');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [adminCode, setAdminCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin && !formData.name) {
      setError('Please enter your name');
      return;
    }

    if (role === 'ADMIN' && adminCode !== 'BARBER123') {
      setError('Invalid Admin Access Code. Access Denied.');
      return;
    }

    const user: UserType = {
      name: isLogin ? (role === 'ADMIN' ? 'Admin User' : 'Returning Customer') : formData.name,
      email: formData.email,
      role: role
    };

    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Left Side - Image (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
          alt="Barber Shop Interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 flex flex-col justify-between h-full p-12 text-white">
            <Logo size="lg" />
            <div>
                <h2 className="text-5xl font-bold font-display mb-6 leading-tight">Mastering the Art of<br/>the Modern Gentleman.</h2>
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-amber-500" />
                        <span className="text-lg text-zinc-200">Premium Cuts & Styles</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-amber-500" />
                        <span className="text-lg text-zinc-200">Expert Beard Grooming</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-amber-500" />
                        <span className="text-lg text-zinc-200">Easy Online Booking</span>
                    </div>
                </div>
            </div>
            <div className="text-sm text-zinc-400">
                &copy; 2024 Trim & Trend. All rights reserved.
            </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="absolute top-0 right-0 p-8 hidden lg:block">
            {/* Optional top right element */}
        </div>

        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <div className="lg:hidden mb-6 flex justify-center">
                <Logo size="lg" />
            </div>
            <h2 className="text-3xl font-bold text-white font-display mb-2">
              {isLogin ? 'Welcome Back' : 'Join the Club'}
            </h2>
            <p className="text-zinc-400">
              {isLogin ? 'Enter your details to access your account.' : 'Start your journey to a better look today.'}
            </p>
          </div>

          <div className="flex bg-zinc-900 p-1.5 rounded-xl border border-zinc-800">
            <button
              onClick={() => { setRole('CUSTOMER'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                role === 'CUSTOMER'
                  ? 'bg-zinc-800 text-white shadow-lg border border-zinc-700'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <UserCircle size={18} />
              Customer
            </button>
            <button
              onClick={() => { setRole('ADMIN'); setError(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                role === 'ADMIN'
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <Scissors size={18} />
              Barber Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-3 top-3.5 text-zinc-500 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-zinc-700"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-3.5 text-zinc-500 group-focus-within:text-amber-500 transition-colors" size={18} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-zinc-700"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-3.5 text-zinc-500 group-focus-within:text-amber-500 transition-colors" size={18} />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-zinc-700"
                />
              </div>
            </div>

            {role === 'ADMIN' && (
               <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300 pt-2">
                  <label className="text-xs font-bold text-amber-500 uppercase tracking-wider ml-1 flex items-center gap-1">
                    <KeyRound size={12} />
                    Admin Access Code
                  </label>
                  <div className="relative group">
                    <KeyRound className="absolute left-3 top-3.5 text-amber-500" size={18} />
                    <input
                      type="password"
                      value={adminCode}
                      onChange={(e) => setAdminCode(e.target.value)}
                      placeholder="Access Code (BARBER123)"
                      className="w-full bg-zinc-900 border border-amber-500/30 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all placeholder:text-zinc-700"
                    />
                  </div>
               </div>
            )}

            {error && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium flex items-center gap-2 animate-in fade-in">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold font-display uppercase tracking-widest py-4 rounded-xl shadow-lg shadow-amber-900/20 transition-all transform active:scale-[0.99] hover:shadow-amber-500/20 flex items-center justify-center gap-2 mt-4"
            >
              <span>{isLogin ? 'Login Access' : 'Create Account'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="text-center pt-4">
            <p className="text-zinc-500 text-sm">
              {isLogin ? "New to Trim & Trend?" : "Already a member?"}{' '}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                  setFormData({ name: '', email: '', password: '' });
                  setAdminCode('');
                }}
                className="text-amber-500 hover:text-amber-400 font-bold transition-colors ml-1"
              >
                {isLogin ? 'Sign up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;