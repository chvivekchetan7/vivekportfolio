import React from 'react';

function InterfacePreview() {
  return (
    <div className="device-ui">
      <div className="device-ui__toolbar"><span /><span /><span /></div>
      <div className="device-ui__feature">
        <div className="device-ui__copy"><span /><span /><span /><span /></div>
        <div className="device-ui__art"><span /><span /><span /></div>
      </div>
      <div className="device-ui__grid"><span /><span /><span /></div>
    </div>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="hero-scene__grid" />
      <div className="hero-scene__floor" />
      <div className="hero-scene__devices">
        <div className="scene-desktop">
          <div className="scene-desktop__panel"><InterfacePreview /></div>
          <div className="scene-desktop__base" />
        </div>
        <div className="scene-phone"><InterfacePreview /></div>
      </div>
    </div>
  );
}
