import React from 'react';
import Silk from './Silk';

export const SILK_DEFAULTS = {
  speed: 3.8,
  scale: 0.7,
  color: '#3920a0',
  noiseIntensity: 3.1,
  rotation: 0,
};

/** Fills the chrome backdrop layer (used inside AppChrome only). */
export default function AppChromeSilk() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Silk {...SILK_DEFAULTS} />
    </div>
  );
}
