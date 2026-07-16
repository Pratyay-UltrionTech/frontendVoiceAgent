import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import taraLogo from '../../images/tara.png';

export default function MarketingNav({ variant = 'default' }) {
  const { pathname } = useLocation();
  const onAuthPage = pathname === '/login' || pathname === '/signup';
  const glassNav = variant === 'auth' || onAuthPage || pathname === '/';

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        glassNav
          ? 'bg-black/20 border-white/10'
          : 'bg-surface/90'
      }`}
      style={glassNav ? undefined : { borderColor: 'var(--color-border)' }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img src={taraLogo} alt="TARA" className="h-9 w-auto object-contain" draggable={false} />
        </Link>

        {!onAuthPage && (
          <nav
            className={`hidden md:flex items-center gap-8 text-sm font-medium ${
              glassNav ? 'text-white/70' : ''
            }`}
            style={glassNav ? undefined : { color: 'var(--color-text-secondary)' }}
          >
            <a href="#platform" className="hover:text-primary-300 transition-colors">Platform</a>
            <a href="#capabilities" className="hover:text-primary-300 transition-colors">Capabilities</a>
            <a href="#workflow" className="hover:text-primary-300 transition-colors">How it works</a>
            <a href="#modules" className="hover:text-primary-300 transition-colors">Modules</a>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {pathname !== '/login' && (
            <Link
              to="/login"
              className={`btn-sm hidden sm:inline-flex px-4 py-2 rounded-lg font-medium transition-colors ${
                glassNav
                  ? 'text-white/90 hover:bg-white/10'
                  : 'btn-ghost'
              }`}
            >
              Log in
            </Link>
          )}
          {pathname !== '/signup' && (
            <Link
              to="/signup"
              className={`btn-sm px-4 py-2 rounded-lg font-medium transition-colors ${
                glassNav
                  ? 'bg-white text-primary-700 hover:bg-primary-50'
                  : 'btn-primary'
              }`}
            >
              Get started
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
