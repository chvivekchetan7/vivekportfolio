import React from 'react';
import { Database, LockKeyhole, MonitorSmartphone } from 'lucide-react';

function ProjectScreen({ image }) {
  return <img className="build-screen" src={`/portfolio/${image}.webp`} alt="" />;
}

function WebsiteDesign() {
  return (
    <div className="build-model build-model--website">
      <div className="model-window">
        <ProjectScreen image="vivek-studio-desktop" />
      </div>
      <div className="model-design-mobile">
        <ProjectScreen image="vivek-studio-mobile" />
      </div>
    </div>
  );
}

function AppInterface() {
  return (
    <div className="build-model build-model--app">
      <div className="model-editor"><ProjectScreen image="learning-desktop" /></div>
      <div className="model-handset"><ProjectScreen image="learning-mobile" /></div>
    </div>
  );
}

const dataLayers = [
  { label: 'Web interface', detail: 'Forms · dashboards', Icon: MonitorSmartphone },
  { label: 'Access and integrations', detail: 'Authentication · APIs', Icon: LockKeyhole },
  { label: 'Application data', detail: 'Supabase · PostgreSQL', Icon: Database },
];

function DataSystem() {
  return (
    <div className="build-model build-model--data">
      <div className="model-rack">
        {dataLayers.map(({ label, detail, Icon }, index) => (
          <div className="model-rack__unit" key={label} style={{ '--unit': index }}>
            <span className="model-rack__icon"><Icon size={20} strokeWidth={1.6} /></span>
            <div><strong>{label}</strong><small>{detail}</small></div>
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
      <div className="model-frame model-frame--behind"><ProjectScreen image="vivek-studio-desktop" /></div>
      <div className="model-frame model-frame--front"><ProjectScreen image="portfolio-work" /></div>
      <div className="model-path"><span /><span /><span /></div>
    </div>
  );
}

const artwork = { website: WebsiteDesign, app: AppInterface, data: DataSystem, motion: MotionLayers };

export default function DisciplineArtwork({ kind }) {
  const Model = artwork[kind];
  return <div className="discipline-art" aria-hidden="true"><Model /></div>;
}
