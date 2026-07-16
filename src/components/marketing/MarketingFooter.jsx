import React from 'react';
import { Link } from 'react-router-dom';
import taraLogo from '../../images/tara.png';

export default function MarketingFooter() {
  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <img src={taraLogo} alt="TARA" className="h-10 w-auto mb-4" draggable={false} />
            <p className="text-sm max-w-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              Targeted Acquisition &amp; Reach Agent — an enterprise customer intelligence and
              engagement platform for relationship managers and growth teams.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <li><a href="#platform" className="hover:text-primary-500">Platform</a></li>
              <li><a href="#capabilities" className="hover:text-primary-500">Capabilities</a></li>
              <li><a href="#modules" className="hover:text-primary-500">Modules</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Access</h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              <li><Link to="/login" className="hover:text-primary-500">Log in</Link></li>
              <li><Link to="/signup" className="hover:text-primary-500">Sign up</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-500">Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div
          className="mt-10 pt-6 border-t flex flex-col sm:flex-row justify-between gap-2 text-xs"
          style={{ borderColor: 'var(--color-border-subtle)', color: 'var(--color-text-muted)' }}
        >
          <span>&copy; {new Date().getFullYear()} Ultrion Tech. All rights reserved.</span>
          <span>Built for enterprise banking &amp; lending operations</span>
        </div>
      </div>
    </footer>
  );
}
