import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import AuthShell from '../components/marketing/AuthShell';
import taraLogo from '../images/tara.png';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <AuthShell>
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <img src={taraLogo} alt="TARA" className="h-12 mx-auto mb-6 drop-shadow-lg" draggable={false} />
          <h1 className="text-2xl font-bold mb-2 text-white">Welcome back</h1>
          <p className="text-sm text-white/70">
            Sign in to access your TARA dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-glass-card p-8 space-y-5">
          <div>
            <label htmlFor="email" className="auth-label">Work email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="auth-input pl-10"
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="password" className="auth-label mb-0">Password</label>
              <button type="button" className="text-xs text-primary-300 hover:text-white transition-colors">
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="auth-input pl-10"
                autoComplete="current-password"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm cursor-pointer text-white/70">
            <input type="checkbox" className="rounded border-white/30 bg-white/10" defaultChecked />
            Keep me signed in
          </label>

          <button type="submit" className="btn-primary w-full justify-center py-3 rounded-xl shadow-glow">
            Sign in
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-white/70">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-primary-300 font-medium hover:text-white transition-colors">
            Create one
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
