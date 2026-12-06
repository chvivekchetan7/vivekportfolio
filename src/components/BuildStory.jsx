import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Database, Layers3, Monitor, Server, Smartphone } from 'lucide-react';
import DisciplineArtwork from './DisciplineArtwork';

const disciplines = [
  {
    title: 'Website design',
    kind: 'website',
    examples: [{ name: 'Vivek Web Studio', href: 'https://vivek-web-studio.ai.studio/' }],
    description: 'I design portfolio sites, landing pages and storefronts around what visitors need to find or do. I work through the page hierarchy, typography and mobile layout before adding motion to transitions and interactions.',
    details: ['Page structure and responsive layouts', 'Visual design and reusable components', 'Scroll animation and interactive 3D'],
    icon: Monitor,
    accent: '#8db8ff',
  },
  {
    title: 'Web and app development',
    kind: 'app',
    examples: [{ name: 'Vivek Pro Learning Hub', href: 'https://vivek-pro-learning-hub-0zra.arcada.app/' }],
    description: 'I build web apps around what people need to do on the site. Vivek Pro Learning Hub is an example of presenting learning paths and resources in a layout that works on desktop and mobile.',
    details: ['React interfaces and forms', 'Dashboards and workflow navigation', 'Mobile-friendly web applications'],
    icon: Smartphone,
    accent: '#91e5ec',
  },
  {
    title: 'Data and integrations',
    kind: 'data',
    description: 'I build the systems behind the interface, including sign-in, permissions and the data the app needs to save. I map who can read or change each record and how the app communicates with other services.',
    details: ['Supabase and PostgreSQL', 'Authentication and permissions', 'External APIs and payment integrations'],
    icon: Database,
    accent: '#b6a8ff',
  },
  {
    title: 'Interactive experiences',
    kind: 'motion',
    examples: [
      { name: 'Portfolio projects', href: '#projects' },
      { name: 'Vivek Web Studio', href: 'https://vivek-web-studio.ai.studio/' },
    ],
    description: 'I use depth, lighting and movement to guide attention through a page. These previews show two examples from my work: a responsive website and the project cards on this portfolio. The content stays accessible on smaller screens and with reduced motion enabled.',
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

  const { title, kind, accent } = disciplines[current];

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
          <DisciplineArtwork kind={kind} key={kind} />
          <p className="build-stage__caption">{title}</p>
        </div>
        <div className="build-steps" ref={steps}>
          {disciplines.map(({ title: name, kind: art, description, details, examples, icon: Icon, accent: color }, index) => (
            <article className="panel build-card" key={name} data-step={index} data-reveal style={{ '--stage-color': color }}>
              <div className="build-card__art"><DisciplineArtwork kind={art} /></div>
              <Icon size={27} aria-hidden="true" />
              <h3>{name}</h3>
              <p>{description}</p>
              <ul>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              {examples && <div className="build-card__examples">
                {examples.map(({ name, href }) => (
                  <a className="text-link" key={href} href={href}>{name} <ArrowUpRight size={15} aria-hidden="true" /></a>
                ))}
              </div>}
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
  { icon: Server, name: 'Hosting & deployment', description: 'Publishing and maintaining websites and web apps on the platforms I use for my projects.', tools: ['Cloudflare Workers', 'Cloudflare Pages', 'Vercel', 'Git'] },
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
      <div className="panel skills-list">
        {skillGroups.map(({ icon: Icon, name, description, tools }) => (
          <article className="skill-row" key={name} data-reveal>
            <div className="skill-row__header">
              <span className="skill-row__icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            </div>
            <ul className="skill-row__tools" aria-label={`${name} technologies`}>
              {tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
