import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, Brain, MessageSquare, Phone, Shield,
  Sparkles, Target, Users, Zap, CheckCircle2, LineChart,
} from 'lucide-react';
import MarketingNav from '../components/marketing/MarketingNav';
import MarketingFooter from '../components/marketing/MarketingFooter';
import Silk from '../components/marketing/Silk';

const STATS = [
  { value: '360°', label: 'Unified customer view' },
  { value: '4+', label: 'Engagement channels' },
  { value: 'ML', label: 'Conversion & repayment models' },
  { value: '24/7', label: 'Voice agent readiness' },
];

const CAPABILITIES = [
  {
    icon: Users,
    title: 'Customer 360 Registry',
    desc: 'Consolidate core banking, leads, and behavioural signals into one trusted profile per customer.',
  },
  {
    icon: Brain,
    title: 'Predictive Intelligence',
    desc: 'Conversion scoring, repayment capacity, and product recommendations powered by explainable ML.',
  },
  {
    icon: MessageSquare,
    title: 'Omnichannel Outreach',
    desc: 'Orchestrate SMS, email, WhatsApp, and voice campaigns with governance and audit trails.',
  },
  {
    icon: Shield,
    title: 'Governance & Compliance',
    desc: 'Full interaction history, audit logs, and policy controls for regulated financial services.',
  },
];

const STEPS = [
  { step: '01', title: 'Ingest & unify', desc: 'Import customer master, transactions, and external leads into a single data layer.' },
  { step: '02', title: 'Score & prioritize', desc: 'ML models rank prospects by conversion likelihood and repayment capacity.' },
  { step: '03', title: 'Engage & convert', desc: 'Launch personalized outreach across channels with real-time monitoring and voice AI.' },
];

const MODULES = [
  { icon: BarChart3, label: 'Ops Dashboard', color: 'text-primary-500 bg-primary-50 dark:bg-primary-500/10' },
  { icon: Phone, label: 'Voice Console', color: 'text-success-500 bg-success-50 dark:bg-success-500/10' },
  { icon: LineChart, label: 'ML Monitoring', color: 'text-warning-500 bg-warning-50 dark:bg-warning-500/10' },
  { icon: Sparkles, label: 'Explainable AI', color: 'text-purple-500 bg-purple-50 dark:bg-purple-500/10' },
];

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col marketing-page">
      <MarketingNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Silk
            speed={1.9}
            scale={0.7}
            color="#3920a0"
            noiseIntensity={3.1}
            rotation={0}
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#3920a0]/40 via-[#1a0f3d]/60 to-[var(--color-app-bg)] pointer-events-none" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6 bg-white/10 text-white border border-white/20 backdrop-blur-sm">
              <Zap size={12} />
              Enterprise Customer Intelligence Platform
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6 text-white">
              Turn customer data into{' '}
              <span className="text-primary-300">targeted growth</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed mb-8 max-w-2xl text-white/80">
              TARA helps relationship managers identify high-value prospects, personalize outreach,
              and close with confidence — across voice, messaging, and AI-driven insights.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/signup" className="btn-primary px-6 py-3 text-base">
                Start free trial
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium rounded border border-white/30 text-white hover:bg-white/10 transition-colors"
              >
                Log in to dashboard
              </Link>
            </div>
          </div>

          {/* Dashboard preview mock */}
          <div className="mt-16 marketing-preview rounded-xl border shadow-panel overflow-hidden relative z-10">
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface-elevated)' }}>
              <span className="w-3 h-3 rounded-full bg-danger-400" />
              <span className="w-3 h-3 rounded-full bg-warning-400" />
              <span className="w-3 h-3 rounded-full bg-success-400" />
              <span className="ml-4 text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>TARA Dashboard</span>
            </div>
            <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4" style={{ backgroundColor: 'var(--color-app-bg)' }}>
              {['Active campaigns', 'Conversion rate', 'Voice sessions', 'ML score avg'].map((label, i) => (
                <div key={label} className="card p-4">
                  <p className="text-xs mb-1" style={{ color: 'var(--color-text-muted)' }}>{label}</p>
                  <p className="text-2xl font-bold text-primary-500">{['24', '18.4%', '156', '0.82'][i]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="platform" className="border-y" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-primary-500 mb-1">{value}</p>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for modern lending teams</h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Everything you need to acquire, engage, and convert customers — in one unified workspace.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {CAPABILITIES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 hover:shadow-panel transition-shadow">
                <div className="w-11 h-11 rounded-lg bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-primary-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="workflow" className="py-20 md:py-28" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How TARA works</h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              From raw data to closed deals in three streamlined stages.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <span className="text-5xl font-bold text-primary-500/20 dark:text-primary-500/30">{step}</span>
                <h3 className="text-xl font-semibold mt-2 mb-3">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">One platform, every module</h2>
              <p className="mb-8 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                Navigate seamlessly between operations, voice AI, ML monitoring, and governance —
                without switching tools or losing context.
              </p>
              <ul className="space-y-3">
                {['Real-time contact monitoring', 'Interaction history & audit trail', 'Explainable AI reports', 'Campaign orchestration'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={18} className="text-success-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {MODULES.map(({ icon: Icon, label, color }) => (
                <div key={label} className="card p-5 flex flex-col items-center text-center gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon size={24} />
                  </div>
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="marketing-cta rounded-2xl p-10 md:p-14 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 marketing-cta-pattern pointer-events-none" />
            <div className="relative">
              <Target size={40} className="mx-auto mb-6 opacity-90" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to transform your outreach?</h2>
              <p className="text-primary-100 mb-8 max-w-lg mx-auto">
                Join relationship managers using TARA to prioritize leads, personalize engagement, and drive measurable conversion.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/signup" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-primary-50 transition-colors">
                  Create account
                  <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 font-semibold rounded-lg hover:bg-white/10 transition-colors">
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
