import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, Lock, Mail, User } from 'lucide-react';
import MarketingNav from '../components/marketing/MarketingNav';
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
    <div className="min-h-screen flex flex-col marketing-page">
      <MarketingNav />

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <img src={taraLogo} alt="TARA" className="h-12 mx-auto mb-6" draggable={false} />
            <h1 className="text-2xl font-bold mb-2">Create your account</h1>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Get started with TARA in minutes — no credit card required
            </p>
          </div>

          <form onSubmit={handleSubmit} className="card p-8 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Alex Morgan"
                  className="form-input pl-10 w-full"
                  autoComplete="name"
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium mb-1.5">Work email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  id="signup-email"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@company.com"
                  className="form-input pl-10 w-full"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="company" className="block text-sm font-medium mb-1.5">Organization</label>
              <div className="relative">
                <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={update('company')}
                  placeholder="Your bank or institution"
                  className="form-input pl-10 w-full"
                  autoComplete="organization"
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }} />
                <input
                  id="signup-password"
                  type="password"
                  value={form.password}
                  onChange={update('password')}
                  placeholder="Min. 8 characters"
                  className="form-input pl-10 w-full"
                  autoComplete="new-password"
                />
              </div>
            </div>

            <label className="flex items-start gap-2 text-xs cursor-pointer pt-1" style={{ color: 'var(--color-text-secondary)' }}>
              <input type="checkbox" className="rounded border-neutral-300 mt-0.5" required />
              I agree to the Terms of Service and Privacy Policy
            </label>

            <button type="submit" className="btn-primary w-full justify-center py-2.5 mt-2">
              Create account
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: 'var(--color-text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
