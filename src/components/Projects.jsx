import React, { useState } from 'react';
import { ExternalLink, Sparkles, X, Maximize2, Layers, Cpu, Globe, GraduationCap, Store } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 5,
      title: 'BILLINGHACKS Business OS',
      subtitle: 'A product of Codistack',
      url: 'https://billinghacks.codistack.com/product/',
      linkLabel: 'Visit BILLINGHACKS',
      category: 'Retail Software',
      icon: Store,
      color: '#60A5FA',
      description: 'I developed BILLINGHACKS Business OS at Codistack to help Indian retailers manage point-of-sale billing, GST invoices, and inventory in one place.',
      tech: ['Point of Sale', 'GST Invoicing', 'Inventory Management'],
      stats: { Product: 'Codistack', Role: 'Software Developer' },
      previewBg: 'linear-gradient(135deg, #0B253E, #173C68, #050505)'
    },
    {
      id: 1,
      title: 'Vivek Web Studio',
      subtitle: 'Premium Digital Agency',
      url: 'https://vivek-web-studio.ai.studio',
      category: 'Agency & 3D Web',
      icon: Globe,
      color: '#00E5FF',
      description: 'High-end agency showcase crafted for ultra-luxury brands. Features fluid Three.js webgl experiences, custom shaders, smooth momentum scroll, and award-winning layout aesthetics.',
      tech: ['Three.js', 'React', 'GSAP', 'WebGL Shaders', 'CSS Glassmorphism'],
      stats: { Speed: '99/100', FPS: '60 Smooth', Rating: 'Awwwards Nominee' },
      previewBg: 'linear-gradient(135deg, rgba(0, 229, 255, 0.2), rgba(37, 99, 235, 0.4), #050505)'
    },
    {
      id: 2,
      title: 'Vivek AI World',
      subtitle: 'AI Platform',
      url: 'https://vivek-ai-world-dj5b.arcada.app',
      category: 'Artificial Intelligence',
      icon: Cpu,
      color: '#2563EB',
      description: 'Next-generation AI Web Platform featuring interactive neural node visualizer, real-time prompt generation interface, intelligent model analytics dashboard, and cybernetic aesthetic.',
      tech: ['AI Integration', 'React', 'Node.js', 'Tailwind', 'Canvas FX'],
      stats: { Latency: '< 50ms', Models: 'LLMs & Vision', Security: 'Enterprise' },
      previewBg: 'linear-gradient(135deg, rgba(37, 99, 235, 0.3), rgba(120, 0, 255, 0.4), #050505)'
    },
    {
      id: 3,
      title: 'Vivek Pro Learning Hub',
      subtitle: 'Learning Platform',
      url: 'https://vivek-pro-learning-hub-0zra.arcada.app',
      category: 'EdTech & Interactive',
      icon: Layers,
      color: '#00E5FF',
      description: 'Immersive EdTech ecosystem featuring interactive video modules, real-time code playgrounds, gamified progress tracking, and AI tutoring assistant.',
      tech: ['React', 'EdTech Suite', 'Framer Motion', 'REST API', 'Analytics'],
      stats: { Courses: '100+', Active: '10k+ Users', Completion: '94%' },
      previewBg: 'linear-gradient(135deg, rgba(0, 229, 255, 0.15), rgba(37, 99, 235, 0.3), #050505)'
    },
    {
      id: 4,
      title: 'Tuition Point ERP',
      subtitle: 'Institute Management System',
      url: 'https://tuition-point-erp-fvfu.arcada.app',
      category: 'Enterprise ERP System',
      icon: GraduationCap,
      color: '#C0C0C0',
      description: 'Full-featured enterprise educational ERP platform designed to automate student admissions, fee tracking, attendance, timetable scheduling, and faculty management.',
      tech: ['React', 'Enterprise ERP', 'Database Design', 'Auth Protocol', 'Cloud'],
      stats: { Automation: '90%', Modules: '18 Systems', Security: 'Bank Grade' },
      previewBg: 'linear-gradient(135deg, rgba(192, 192, 192, 0.2), rgba(37, 99, 235, 0.3), #050505)'
    }
  ];

  return (
    <section
      id="projects"
      style={{
        position: 'relative',
        width: '100%',
        padding: '120px 6%',
        zIndex: 10
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '20px',
            background: 'rgba(0, 229, 255, 0.08)',
            border: '1px solid rgba(0, 229, 255, 0.25)',
            color: '#00E5FF',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.8rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '16px'
          }}
        >
          <Sparkles size={14} />
          <span>FEATURED SHOWCASE</span>
        </div>

        <h2
          className="font-heading text-gradient-cyan"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 700,
            letterSpacing: '-1px',
            lineHeight: 1.15
          }}
        >
          Floating 3D Projects
        </h2>
        <p style={{ color: '#C0C0C0', fontSize: '1.1rem', maxWidth: '600px', margin: '16px auto 0 auto' }}>
          Explore digital masterpieces floating in 3D perspective space.
        </p>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '36px',
          maxWidth: '1300px',
          margin: '0 auto'
        }}
      >
        {projectsData.map((project, idx) => {
          const IconComp = project.icon;
          return (
            <div
              key={project.id}
              className="glass-panel"
              data-cursor="EXPAND"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                padding: '24px',
                animation: `floatSlow ${6 + idx}s ease-in-out infinite`,
                animationDelay: `${idx * 0.4}s`,
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Project Preview Mockup Header */}
              <div
                onClick={() => setSelectedProject(project)}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '210px',
                  borderRadius: '14px',
                  background: project.previewBg,
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  marginBottom: '24px'
                }}
              >
                {/* Abstract Visual Design inside Mockup */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.25,
                    backgroundImage: 'radial-gradient(circle at 50% 50%, #00E5FF 0%, transparent 60%)'
                  }}
                />

                <div
                  style={{
                    textAlign: 'center',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      background: 'rgba(5, 5, 5, 0.6)',
                      backdropFilter: 'blur(8px)',
                      border: `1px solid ${project.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 0 25px ${project.color}`
                    }}
                  >
                    <IconComp size={28} color={project.color} />
                  </div>
                  <span
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontWeight: 700,
                      fontSize: '1.2rem',
                      color: '#FFFFFF',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {project.title}
                  </span>
                </div>

                {/* Expand Overlay Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(5, 5, 5, 0.7)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#FFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <Maximize2 size={16} />
                </button>
              </div>

              {/* Title & Category */}
              <div style={{ marginBottom: '14px' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'Space Grotesk, sans-serif',
                    color: project.color,
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    fontWeight: 600
                  }}
                >
                  {project.category}
                </span>
                <h3
                  className="font-heading"
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginTop: '4px'
                  }}
                >
                  {project.title}
                </h3>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: '0.92rem',
                  color: '#C0C0C0',
                  lineHeight: 1.6,
                  marginBottom: '20px',
                  flexGrow: 1
                }}
              >
                {project.description}
              </p>

              {/* Tech Badges */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '24px'
                }}
              >
                {project.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: '0.72rem',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#E0E0E0'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Card Footer with Live Demo Button */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#C0C0C0',
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    fontWeight: 600
                  }}
                >
                  Quick Details
                </button>

                {/* MUST OPEN IN NEW TAB KEEPING PORTFOLIO OPEN */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  data-cursor="LIVE DEMO"
                  style={{
                    padding: '10px 20px',
                    fontSize: '0.85rem'
                  }}
                >
                  <span>{project.linkLabel ?? 'Live Demo'}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Fullscreen Showcase Modal */}
      {selectedProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(5, 5, 5, 0.85)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '850px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '36px',
              border: `1px solid ${selectedProject.color}`,
              boxShadow: `0 0 50px ${selectedProject.color}40`
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '24px'
              }}
            >
              <div>
                <span style={{ color: selectedProject.color, fontSize: '0.8rem', letterSpacing: '2px', fontWeight: 600 }}>
                  {selectedProject.category}
                </span>
                <h2 className="font-heading" style={{ fontSize: '2rem', color: '#FFF' }}>
                  {selectedProject.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  color: '#FFF',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Banner */}
            <div
              style={{
                width: '100%',
                height: '240px',
                borderRadius: '16px',
                background: selectedProject.previewBg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '28px',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <Globe size={48} color={selectedProject.color} style={{ margin: '0 auto 12px auto' }} />
                <h3 className="font-heading" style={{ fontSize: '1.5rem', color: '#FFF' }}>
                  {selectedProject.subtitle}
                </h3>
              </div>
            </div>

            {/* Description */}
            <p style={{ fontSize: '1.05rem', color: '#E0E0E0', lineHeight: 1.7, marginBottom: '28px' }}>
              {selectedProject.description}
            </p>

            {/* Project Key Metrics */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
                marginBottom: '28px',
                padding: '20px',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              {Object.entries(selectedProject.stats).map(([k, v]) => (
                <div key={k} style={{ textAlign: 'center' }}>
                  <div style={{ color: '#00E5FF', fontWeight: 700, fontSize: '1.1rem' }}>{v}</div>
                  <div style={{ color: '#C0C0C0', fontSize: '0.75rem', marginTop: '2px' }}>{k}</div>
                </div>
              ))}
            </div>

            {/* CTA Modal Footer */}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setSelectedProject(null)}
                className="btn-secondary"
                style={{ padding: '12px 24px' }}
              >
                Close View
              </button>
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '12px 28px' }}
              >
                <span>{selectedProject.linkLabel ?? 'Launch Live Application'}</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
