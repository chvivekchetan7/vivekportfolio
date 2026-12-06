import React from 'react';
import { Braces, MousePointer2 } from 'lucide-react';

function BrowserWindow() {
  return (
    <div className="build-model build-model--website">
      <div className="model-window">
        <div className="model-window__bar"><i /><i /><i /></div>
        <div className="model-window__layout">
          <div className="model-window__intro"><i /><i /><i /></div>
          <div className="model-window__preview"><i /><i /></div>
          <div className="model-window__modules"><i /><i /><i /></div>
        </div>
      </div>
      <MousePointer2 className="model-pointer" size={31} strokeWidth={1.65} fill="currentColor" />
    </div>
  );
}

function AppInterface() {
  return (
    <div className="build-model build-model--app">
      <div className="model-editor"><Braces size={46} strokeWidth={1.45} /><i /><i /><i /></div>
      <div className="model-handset">
        <i className="model-handset__camera" />
        <div className="model-handset__screen"><i /><i /><i /><i /></div>
        <i className="model-handset__home" />
      </div>
    </div>
  );
}

function DataSystem() {
  return (
    <div className="build-model build-model--data">
      <div className="model-rack">
        {[0, 1, 2].map((index) => (
          <div className="model-rack__unit" key={index} style={{ '--unit': index }}>
            <span className="model-rack__slot" /><i /><i /><i />
          </div>
        ))}
      </div>
      <div className="model-signal"><i /><i /><i /></div>
    </div>
  );
}

function MotionLayers() {
  return (
    <div className="build-model build-model--motion">
      {[0, 1, 2].map((index) => (
        <div className="model-frame" key={index} style={{ '--frame': index }}><i /><i /><i /></div>
      ))}
      <span className="model-light" />
    </div>
  );
}

const artwork = { website: BrowserWindow, app: AppInterface, data: DataSystem, motion: MotionLayers };

export default function DisciplineArtwork({ kind }) {
  const Model = artwork[kind];
  return <div className="discipline-art" aria-hidden="true"><Model /></div>;
}
