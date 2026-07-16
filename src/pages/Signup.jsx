import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, Lock, Mail, User } from 'lucide-react';
import AuthShell from '../components/marketing/AuthShell';
import taraLogo from '../images/tara.png';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', company: '', password: '' });

  const update = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <AuthShell>
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <img src={taraLogo} alt="TARA" className="h-12 mx-auto mb-6 drop-shadow-lg" draggable={false} />
          <h1 className="text-2xl font-bold mb-2 text-white">Create your account</h1>
          <p className="text-sm text-white/70">
            Get started with TARA in minutes — no credit card required
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-glass-card p-8 space-y-4">
          <div>
            <label htmlFor="name" className="auth-label">Full name</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={update('name')}
                placeholder="Alex Morgan"
                className="auth-input pl-10"
                autoComplete="name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-email" className="auth-label">Work email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="signup-email"
                type="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@company.com"
                className="auth-input pl-10"
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label htmlFor="company" className="auth-label">Organization</label>
            <div className="relative">
              <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="company"
                type="text"
                value={form.company}
                onChange={update('company')}
                placeholder="Your bank or institution"
                className="auth-input pl-10"
                autoComplete="organization"
              />
            </div>
          </div>

          <div>
            <label htmlFor="signup-password" className="auth-label">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                id="signup-password"
                type="password"
                value={form.password}
                onChange={update('password')}
                placeholder="Min. 8 characters"
                className="auth-input pl-10"
                autoComplete="new-password"
              />
            </div>
          </div>

          <label className="flex items-start gap-2 text-xs cursor-pointer pt-1 text-white/70">
            <input type="checkbox" className="rounded border-white/30 bg-white/10 mt-0.5" required />
            I agree to the Terms of Service and Privacy Policy
          </label>

          <button type="submit" className="btn-primary w-full justify-center py-3 mt-2 rounded-xl shadow-glow">
            Create account
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-white/70">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-300 font-medium hover:text-white transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
