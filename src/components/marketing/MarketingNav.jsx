import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import taraLogo from '../../images/tara.png';

export default function MarketingNav() {
  const { pathname } = useLocation();
  const onAuth = pathname === '/login' || pathname === '/signup';

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md bg-surface/90"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img src={taraLogo} alt="TARA" className="h-9 w-auto object-contain" draggable={false} />
        </Link>

        {!onAuth && (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
            <a href="#platform" className="hover:text-primary-500 transition-colors">Platform</a>
            <a href="#capabilities" className="hover:text-primary-500 transition-colors">Capabilities</a>
            <a href="#workflow" className="hover:text-primary-500 transition-colors">How it works</a>
            <a href="#modules" className="hover:text-primary-500 transition-colors">Modules</a>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {pathname !== '/login' && (
            <Link to="/login" className="btn-ghost btn-sm hidden sm:inline-flex">
              Log in
            </Link>
          )}
          {pathname !== '/signup' && (
            <Link to="/signup" className="btn-primary btn-sm">
              Get started
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
