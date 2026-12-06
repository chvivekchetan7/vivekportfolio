import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function HeroScene({ href }) {
  return (
    <a className="hero-scene" href={href} aria-label="Visit Vivek Web Studio">
      <div className="hero-scene__grid" aria-hidden="true" />
      <div className="hero-scene__floor" aria-hidden="true" />
      <div className="hero-scene__devices" aria-hidden="true">
        <div className="scene-desktop">
          <div className="scene-desktop__panel">
            <img className="scene-screen" src="/portfolio/vivek-studio-desktop.webp" alt="" width="760" height="489" fetchPriority="high" />
          </div>
          <div className="scene-desktop__base" />
        </div>
        <div className="scene-phone">
          <img className="scene-screen" src="/portfolio/vivek-studio-mobile.webp" alt="" width="340" height="680" />
        </div>
      </div>
      <span className="hero-scene__label">Vivek Web Studio <ArrowUpRight size={15} aria-hidden="true" /></span>
    </a>
  );
}
