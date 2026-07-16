import React from 'react';
import SilkHeroBackground from './SilkHeroBackground';
import MarketingNav from './MarketingNav';

export default function AuthShell({ children }) {
  return (
    <SilkHeroBackground fullPage className="flex flex-col">
      <MarketingNav variant="auth" />
      <div className="flex-1 flex items-center justify-center px-6 py-10">
        {children}
      </div>
    </SilkHeroBackground>
  );
}
