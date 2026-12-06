import React, { useEffect } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, Cpu, GraduationCap, Instagram, Layers3, Linkedin, Mail, Monitor, PhoneCall, Store } from 'lucide-react';
import HeroScene from './components/HeroScene';
import BuildStory, { Skills } from './components/BuildStory';

const studioUrl = 'https://vivek-web-studio.ai.studio';

const projects = [
  {
    name: 'BILLINGHACKS Business OS',
    category: 'Retail operations',
    description: 'I developed this Codistack product for Indian retailers, bringing point-of-sale billing, GST invoicing and inventory together.',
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
  {
    name: 'Vivek Web Studio',
    category: 'Website design',
    description: 'A portfolio-style web studio concept that explores visual identity, immersive layouts and interactive motion.',
    features: ['Responsive design', '3D web design'],
    href: studioUrl,
    action: 'Visit Web Studio',
    icon: Monitor,
  },
  {
    name: 'Vivek AI World',
    category: 'AI web app',
    description: 'An AI web project that explores how people discover and use AI tools through a single interface.',
    features: ['AI interface', 'Web app'],
    href: 'https://vivek-ai-world-dj5b.arcada.app/',
    action: 'Open Vivek AI World',
    icon: Cpu,
  },
  {
    name: 'Vivek Pro Learning Hub',
    category: 'Learning website',
    description: 'A learning portal that presents resources and learning paths for building digital skills.',
    features: ['Learning content', 'Education'],
    href: 'https://vivek-pro-learning-hub-0zra.arcada.app/',
    action: 'Visit Learning Hub',
    icon: Layers3,
  },
  {
    name: 'Tuition Point ERP',
    category: 'Education software',
    description: 'An education project exploring how tuition centres can organise admissions, attendance and fee records.',
    features: ['Student records', 'Tuition workflows'],
    href: 'https://tuition-point-erp-fvfu.arcada.app/',
    action: 'View academy website',
    icon: GraduationCap,
  },
];

const contactLinks = [
  { name: 'Email', href: 'mailto:chvivekchetan@gmail.com', icon: Mail },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/Vivekchetan', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/vivek998_/', icon: Instagram },
];

function setCardLight(event) {
  if (event.pointerType === 'touch') return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--light-x', `${(event.clientX - box.left) / box.width * 100}%`);
  card.style.setProperty('--light-y', `${(event.clientY - box.top) / box.height * 100}%`);
}

function ProjectCard({ project, featured }) {
  const Icon = project.icon;
  const visualStyle = project.image ? 'image' : project.artwork ?? 'icon';
  return (
    <article className={featured ? 'project-card project-card--featured' : 'project-card'} data-reveal onPointerMove={setCardLight}>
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
            <a href="#services" aria-label="What I build">Build</a>
            <a href="#skills">Skills</a>
          </nav>
          <a className="header-contact" href="#contact">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </header>

      <main id="main">
        <div className="ambient-light" aria-hidden="true" />
        <section className="hero shell" id="top" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow hero__role"><span aria-hidden="true" /> Website Designer &amp; App Developer</p>
            <h1 id="hero-title">CH Vivek Chetan</h1>
            <p className="hero__summary">I design websites and develop web apps, from interactive portfolios and storefronts to tools that support everyday work.</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="button button--secondary" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <HeroScene href={studioUrl} />
        </section>

        <section className="work section shell" id="projects" aria-labelledby="work-title">
          <div className="section-header">
            <div>
              <h2 id="work-title">Selected work</h2>
              <p className="section-intro">A collection of websites, web apps and business tools I’ve worked on.</p>
            </div>
            <p>{projects.length} projects featured</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => <ProjectCard key={project.name} project={project} featured={index === 0} />)}
          </div>
        </section>

        <section className="section shell about" id="about" aria-labelledby="about-title">
          <div className="about__profile panel" data-reveal>
            <h2 id="about-title">About me</h2>
            <p>I’m CH Vivek Chetan, a website designer and app developer. I like working on both sides of a project: how the interface feels and how the application handles the work behind it.</p>
            <p>My projects range from learning websites and storefronts to billing and calling systems. Working across those projects has taught me to start with the main task, then design the pages, data and interactions around it.</p>
            <p className="family-note">My parents are Chittymalli Sridhar and Chittymalli Shylaja.</p>
            <a className="text-link" href="/about">Read my full bio <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="about__purpose panel" data-reveal>
            <Layers3 size={28} aria-hidden="true" />
            <h3>Why I build</h3>
            <p>I want to make software that people can pick up quickly and rely on every day. That means giving the important actions space, making feedback clear, and keeping the experience usable on a phone.</p>
            <p>I use 3D and animation to make a site memorable and to guide attention from one section to the next. My goal is for the interaction to feel as considered as the visual design.</p>
          </div>
        </section>

        <BuildStory />
        <Skills />

        <section className="section shell contact" id="contact" aria-labelledby="contact-title">
          <div className="contact__panel panel" data-reveal>
            <div>
              <h2 id="contact-title">Let’s talk.</h2>
              <p className="section-intro">Have a website or app in mind? Tell me who it’s for, what it needs to do, and where you are in the process.</p>
            </div>
            <div className="contact__links">
              {contactLinks.map(({ name, href, icon: Icon }) => (
                <a key={name} className={name === 'Email' ? 'button button--primary' : 'button button--secondary'} href={href}>
                  <Icon size={17} aria-hidden="true" /> {name} {name === 'Email' ? <ArrowRight size={17} aria-hidden="true" /> : <ArrowUpRight size={17} aria-hidden="true" />}
                </a>
              ))}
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
