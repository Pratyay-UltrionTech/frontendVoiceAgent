import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Brain, Lightbulb, MessageSquare, Phone,
  ChevronRight, Megaphone, Radio, History, Shield, LogOut,
  Bell, RefreshCw, Wifi, WifiOff, Sun, Moon,
} from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import api from '../../api/client';
import { useTheme } from '../../context/ThemeContext';
import AppChromeSilk from '../marketing/AppSilkBackground';
import taraLogo from '../../images/tara.png';

const TOPBAR_H = 60;
const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/registry', icon: Users, label: 'Customer Registry' },
  { to: '/outreach', icon: Megaphone, label: 'Outreach Programs' },
  { to: '/ml', icon: Brain, label: 'ML Monitoring' },
  { to: '/explainability', icon: Lightbulb, label: 'Explainable AI' },
  { to: '/engagement', icon: MessageSquare, label: 'Engagement Center' },
  { to: '/voice', icon: Phone, label: 'Voice Console' },
  { to: '/monitor', icon: Radio, label: 'Live Contact Monitor' },
  { to: '/history', icon: History, label: 'Interaction History' },
  { to: '/governance', icon: Shield, label: 'Governance & Audit' },
];

function useApiHealth() {
  const [online, setOnline] = useState(null);
  useEffect(() => {
    let mounted = true;
    const check = () =>
      api.get('/health')
        .then(() => { if (mounted) setOnline(true); })
        .catch(() => { if (mounted) setOnline(false); });
    check();
    const id = setInterval(check, 30000);
    return () => { mounted = false; clearInterval(id); };
  }, []);
  return online;
}

export default function AppChrome({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const qc = useQueryClient();
  const online = useApiHealth();
  const { isDark, theme, toggleTheme } = useTheme();
  const sidebarW = collapsed ? 64 : 256;

  return (
    <div
      className="relative h-screen overflow-hidden app-shell-bg"
      style={{
        '--chrome-sidebar-w': `${sidebarW}px`,
        '--chrome-topbar-h': `${TOPBAR_H}px`,
      }}
    >
      {/* One backdrop: silk + glass for the full L-shaped chrome */}
      <div className="app-chrome-backdrop" aria-hidden>
        {isDark && <AppChromeSilk />}
        <div className="app-chrome-backdrop-glass" />
      </div>

      <div
        className="app-chrome-grid relative z-10 h-full"
        style={{ gridTemplateColumns: `${sidebarW}px 1fr` }}
      >
        {/* ── Top row: brand + topbar (one continuous strip) ── */}
        <div
          className={`app-chrome-cell flex items-center shrink-0 border-b border-r ${
            collapsed ? 'justify-center px-2' : 'px-3'
          }`}
          style={{ height: TOPBAR_H, borderColor: 'var(--color-border-subtle)' }}
        >
          <img
            src={taraLogo}
            alt="TARA"
            className={
              collapsed
                ? 'h-9 w-9 object-cover object-left rounded-md shrink-0'
                : 'h-11 w-full object-contain object-left'
            }
            draggable={false}
          />
        </div>

        <header
          className="app-chrome-cell flex items-center justify-between px-6 border-b shrink-0"
          style={{ height: TOPBAR_H, borderColor: 'var(--color-border-subtle)' }}
        >
          <div className="text-xs font-medium hidden sm:block" style={{ color: 'var(--color-text-muted)' }}>
            TARA Intelligence Console
          </div>
          <div className="flex items-center gap-2">
            {online !== null && (
              <div
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border ${
                  online
                    ? 'border-success-500/30 bg-success-500/10 text-success-500'
                    : 'border-danger-500/30 bg-danger-500/10 text-danger-500'
                }`}
              >
                {online ? (
                  <><Wifi size={13} /><span className="font-medium">Online</span></>
                ) : (
                  <><WifiOff size={13} /><span className="font-medium">Offline</span></>
                )}
              </div>
            )}
            <div className="w-px h-6 mx-1 hidden sm:block" style={{ backgroundColor: 'var(--color-border)' }} />
            <button
              type="button"
              className="btn-ghost btn-sm rounded-lg"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button type="button" className="btn-ghost btn-sm rounded-lg" onClick={() => qc.invalidateQueries()} title="Refresh all data">
              <RefreshCw size={15} />
            </button>
            <button type="button" className="btn-ghost btn-sm rounded-lg" title="Notifications">
              <Bell size={15} />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-xs font-bold shadow-glow ml-1">
              RM
            </div>
          </div>
        </header>

        {/* ── Sidebar nav ── */}
        <aside className="app-chrome-cell flex flex-col border-r min-h-0 overflow-hidden" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <nav className="flex-1 px-2.5 py-4 flex flex-col gap-1 overflow-y-auto">
            {!collapsed && (
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>
                Workspace
              </p>
            )}
            {NAV.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/dashboard'}
                className={({ isActive }) =>
                  `sidebar-item ${isActive ? 'sidebar-item-active' : ''} ${collapsed ? 'justify-center px-2' : ''}`
                }
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </NavLink>
            ))}
          </nav>
          <div className="px-2 py-3 flex flex-col gap-0.5" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className={`sidebar-item w-full text-danger-500 hover:text-danger-600 dark:hover:text-danger-400 ${collapsed ? 'justify-center px-2' : ''}`}
              title="Log out"
            >
              <LogOut size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">Log out</span>}
            </button>
            <button
              type="button"
              onClick={() => setCollapsed(c => !c)}
              className="sidebar-item w-full justify-center"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <ChevronRight size={16} className={`transition-transform ${collapsed ? '' : 'rotate-180'}`} />
            </button>
          </div>
        </aside>

        {/* ── Main content (solid, no silk) ── */}
        <main className="app-main-area overflow-y-auto p-6 md:p-8 min-h-0 min-w-0">
          <div className="max-w-[1600px] mx-auto space-y-6 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
