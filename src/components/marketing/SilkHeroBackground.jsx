import React from 'react';
import Silk from './Silk';
import { SILK_DEFAULTS } from './AppSilkBackground';

export default function SilkHeroBackground({
  children,
  className = '',
  fullPage = false,
  fadeToApp = false,
}) {
  return (
    <div className={`relative overflow-hidden ${fullPage ? 'min-h-screen' : ''} ${className}`}>
      <div className="absolute inset-0 z-0">
        <Silk {...SILK_DEFAULTS} />
      </div>
      <div
        className={`absolute inset-0 z-[1] pointer-events-none ${
          fadeToApp
            ? 'bg-gradient-to-b from-[#3920a0]/40 via-[#1a0f3d]/60 to-[var(--color-app-bg)]'
            : 'bg-gradient-to-b from-[#3920a0]/45 via-[#1a0f3d]/75 to-[#0a0618]/95'
        }`}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
