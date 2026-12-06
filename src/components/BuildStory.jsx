import React, { useEffect, useRef, useState } from 'react';
import { Braces, Database, Layers3, Monitor, Smartphone } from 'lucide-react';

const disciplines = [
  {
    title: 'Website design',
    description: 'I design portfolio sites, landing pages and storefronts around what visitors need to find or do. I work through the page hierarchy, typography and mobile layout before adding motion to transitions and interactions.',
    details: ['Page structure and responsive layouts', 'Visual design and reusable components', 'Scroll animation and interactive 3D'],
    icon: Monitor,
    accent: '#8db8ff',
  },
  {
    title: 'Web and app development',
    description: 'I build web apps that take people from an input to a result, whether they’re looking up a product, submitting a form or working through a list of calls. I design for loading, empty and error states as part of the workflow.',
    details: ['React interfaces and forms', 'Dashboards and workflow navigation', 'Mobile-friendly web applications'],
    icon: Smartphone,
    accent: '#91e5ec',
  },
  {
    title: 'Data and integrations',
    description: 'I connect interfaces to the systems that make them useful. In BILLINGHACKS Business OS, that means bringing billing, inventory and staff access into one workflow, with clear rules for who can access each record.',
    details: ['Supabase and PostgreSQL', 'Authentication and permissions', 'External APIs and payment integrations'],
    icon: Database,
    accent: '#b6a8ff',
  },
  {
    title: 'Interactive experiences',
    description: 'I use depth, lighting and movement to guide attention through a page. I care about how the experience works on a smaller screen and with reduced motion enabled, where the content still needs to stand on its own.',
    details: ['Three.js and WebGL lighting', 'CSS perspective and scroll reveals', 'Keyboard and reduced-motion support'],
    icon: Layers3,
    accent: '#a8d2ff',
  },
];

export default function BuildStory() {
  const steps = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting);
      if (active) setCurrent(Number(active.target.dataset.step));
    }, { rootMargin: '-35% 0px -42% 0px' });
    steps.current.querySelectorAll('[data-step]').forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const { title, icon: CurrentIcon, accent } = disciplines[current];

  return (
    <section className="section shell" id="services" aria-labelledby="build-title">
      <div className="section-header build-header">
        <div>
          <h2 id="build-title">What I build</h2>
          <p className="section-intro">From the first page layout to the data behind it, I design and develop websites and apps people can use day to day.</p>
        </div>
      </div>
      <div className="build-layout">
        <div className="build-stage" style={{ '--stage-color': accent }} aria-hidden="true">
          <div className="build-stage__grid" />
          <div className="build-stage__halo" />
          <div className="build-stage__object" key={title}>
            <span className="build-stage__plate build-stage__plate--back" />
            <span className="build-stage__plate build-stage__plate--middle" />
            <span className="build-stage__plate build-stage__plate--front"><CurrentIcon size={64} strokeWidth={1.25} /></span>
          </div>
          <p className="build-stage__caption">{title}</p>
        </div>
        <div className="build-steps" ref={steps}>
          {disciplines.map(({ title: name, description, details, icon: Icon, accent: color }, index) => (
            <article className="panel build-card" key={name} data-step={index} data-reveal style={{ '--stage-color': color }}>
              <Icon size={27} aria-hidden="true" />
              <h3>{name}</h3>
              <p>{description}</p>
              <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  { icon: Monitor, name: 'Design & frontend', description: 'Responsive websites, reusable UI components, dashboards and checkout flows.', tools: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS'] },
  { icon: Layers3, name: '3D & motion', description: 'Interactive scenes, lighting and scroll-driven layouts that keep the text readable.', tools: ['Three.js', 'WebGL', 'CSS 3D'] },
  { icon: Database, name: 'Backend & data', description: 'User accounts, role permissions and data storage for business workflows.', tools: ['Supabase', 'PostgreSQL', 'REST APIs'] },
  { icon: Braces, name: 'Hosting & deployment', description: 'Publishing and maintaining websites and web apps on the platforms I use for my projects.', tools: ['Cloudflare Workers', 'Cloudflare Pages', 'Vercel', 'Git'] },
];

export function Skills() {
  return (
    <section className="section shell" id="skills" aria-labelledby="skills-title">
      <div className="section-header">
        <div>
          <h2 id="skills-title">Skills &amp; tools</h2>
          <p className="section-intro">The technologies I use across design, development and deployment.</p>
        </div>
      </div>
      <div className="skills-grid">
        {skillGroups.map(({ icon: Icon, name, description, tools }) => (
          <article className="panel skill-card" key={name} data-reveal>
            <Icon size={26} aria-hidden="true" />
            <h3>{name}</h3>
            <p>{description}</p>
            <ul className="tags" aria-label="Technologies">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
