import React, { useEffect } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Boxes, Github, Layers3, PhoneCall, Store } from 'lucide-react';
import HeroScene from './components/HeroScene';

const projects = [
  {
    name: 'BILLINGHACKS Business OS',
    category: 'Retail operations',
    description: 'A Codistack product for Indian retailers that brings point-of-sale billing, GST invoicing and inventory together.',
    features: ['Point of sale', 'GST invoicing', 'Inventory'],
    href: 'https://billinghacks.codistack.com/product/',
    action: 'Visit BILLINGHACKS',
    image: '/portfolio/billinghacks.webp',
    imageAlt: 'BILLINGHACKS logo',
    imageWidth: 400,
    imageHeight: 400,
    icon: Store,
  },
  {
    name: 'PIXO Artworks',
    category: 'E-commerce',
    description: 'An online poster storefront with curated collections, product previews and a shopping flow.',
    features: ['Product catalog', 'Collections'],
    href: 'https://www.pixoartworksco.shop/',
    action: 'Visit PIXO',
    icon: Boxes,
    artwork: 'posters',
  },
  {
    name: 'Aadhya Task Manager',
    category: 'Team operations',
    description: 'A calling workflow that brings assignments, follow-ups, attendance and reporting together for interns and administrators.',
    features: ['Assignments', 'Follow-ups'],
    href: 'https://aadhyataskmanager.pages.dev/',
    action: 'Open Aadhya',
    icon: Layers3,
  },
  {
    name: 'DOO Calling System',
    category: 'Team operations',
    description: 'A separate calling workspace for assigning contacts and reviewing team activity and reports.',
    features: ['Contact assignment', 'Team reports'],
    href: 'https://doocallingsystem.chvivekchetan.workers.dev/',
    action: 'Open DOO',
    icon: PhoneCall,
  },
];

const services = [
  { icon: Store, name: 'Business software', description: 'Billing, inventory and workflow tools designed around the people who use them each day.' },
  { icon: Boxes, name: 'Websites & storefronts', description: 'Responsive websites and product catalogs that make it easy to find information and take the next step.' },
  { icon: Braces, name: 'Full-stack development', description: 'Web applications with clear interfaces, role-based access, and the data and integrations behind them.' },
];

const github = 'https://github.com/chvivekchetan7';

function ProjectCard({ project, featured }) {
  const Icon = project.icon;
  const visualStyle = project.image ? 'image' : project.artwork ?? 'icon';
  return (
    <article className={featured ? 'project-card project-card--featured' : 'project-card'} data-reveal>
      <div className={`project-visual project-visual--${visualStyle}`}>
        {project.image ? (
          <img src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} loading="lazy" decoding="async" />
        ) : project.artwork === 'posters' ? (
          <div className="poster-display" aria-hidden="true"><span /><span /><span /></div>
        ) : (
          <div className="project-object" aria-hidden="true">
            <span className="project-object__rear" />
            <span className="project-object__middle" />
            <span className="project-object__face"><Icon size={40} strokeWidth={1.45} /></span>
          </div>
        )}
      </div>
      <div className="project-content">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="tags" aria-label="Project capabilities">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <a className="text-link" href={project.href}>
          {project.action} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('is-visible');
        observer.unobserve(target);
      });
    }, { threshold: 0.08 });
    const panels = [...document.querySelectorAll('[data-reveal]')];
    panels.forEach((panel) => {
      panel.classList.add('will-reveal');
      observer.observe(panel);
    });
    return () => {
      observer.disconnect();
      panels.forEach((panel) => panel.classList.remove('will-reveal'));
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell site-header__inner">
          <a href="#top" className="identity" aria-label="CH Vivek Chetan home">
            <span className="identity__mark" aria-hidden="true">VC</span>
            <span>CH Vivek Chetan</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
          </nav>
          <a className="header-contact" href="#contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </header>

      <main id="main">
        <section className="hero shell" id="top" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow hero__role"><span aria-hidden="true" /> Co-Founder &amp; Software Developer at Codistack</p>
            <h1 id="hero-title">CH Vivek Chetan</h1>
            <p className="hero__summary">I build software for retail and teams, including BILLINGHACKS Business OS.</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="button button--secondary" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <HeroScene />
        </section>

        <section className="work section shell" id="projects" aria-labelledby="work-title">
          <div className="section-header">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 id="work-title">Selected work</h2>
            </div>
            <p>{projects.length} projects featured</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => <ProjectCard key={project.name} project={project} featured={index === 0} />)}
          </div>
        </section>

        <section className="section shell about" id="about" aria-labelledby="about-title">
          <div className="about__profile panel" data-reveal>
            <p className="eyebrow">About</p>
            <h2 id="about-title">CH Vivek Chetan</h2>
            <p>I’m a co-founder of <a href="https://codistack.com/">Codistack</a> and the developer of BILLINGHACKS Business OS. My parents are Chittymalli Sridhar and Chittymalli Shylaja.</p>
          </div>
          <div className="about__purpose panel" data-reveal>
            <Layers3 size={28} aria-hidden="true" />
            <h3>Why I build</h3>
            <p>I want software to make everyday work easier. I focus on the tasks people repeat every day, from making a bill at the counter to keeping track of who needs a follow-up.</p>
          </div>
        </section>

        <section className="section shell" id="services" aria-labelledby="services-title">
          <div className="section-header">
            <div>
              <p className="eyebrow">Services</p>
              <h2 id="services-title">What I build</h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, name, description }) => (
              <article className="panel service-card" data-reveal key={name}>
                <Icon size={27} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section shell contact" id="contact" aria-labelledby="contact-title">
          <div className="contact__panel panel" data-reveal>
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Let’s talk about your project.</h2>
            </div>
            <div className="contact__links">
              <a className="button button--primary" href="https://codistack.com/contact">Contact Codistack <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="button button--secondary" href={github}><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer shell">
        <span>© {new Date().getFullYear()} CH Vivek Chetan</span>
        <a className="text-link" href="#top">Back to top <ArrowUpRight size={16} aria-hidden="true" /></a>
      </footer>
    </>
  );
}
