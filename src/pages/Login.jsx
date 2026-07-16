import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import MarketingNav from '../components/marketing/MarketingNav';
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
    <div className="min-h-screen flex flex-col marketing-page">
      <MarketingNav />

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <img src={taraLogo} alt="TARA" className="h-12 mx-auto mb-6" draggable={false} />
            <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Sign in to access your TARA dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card p-8 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1.5">Work email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="form-input pl-10 w-full"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="password" className="text-sm font-medium">Password</label>
                <button type="button" className="text-xs text-primary-500 hover:underline">Forgot password?</button>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="form-input pl-10 w-full"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: 'var(--color-text-secondary)' }}>
              <input type="checkbox" className="rounded border-neutral-300" defaultChecked />
              Keep me signed in
            </label>

            <button type="submit" className="btn-primary w-full justify-center py-2.5">
              Sign in
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--color-text-secondary)' }}>
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-primary-500 font-medium hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
