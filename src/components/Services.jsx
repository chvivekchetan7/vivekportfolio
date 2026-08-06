import React, { useState } from 'react';
import { Palette, Code, Cpu, Layout, GraduationCap, Database, Flame, Smartphone, Sparkles, ArrowUpRight } from 'lucide-react';

export default function Services() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const services = [
    {
      title: 'UI/UX Design',
      desc: 'Crafting pixel-perfect, luxury visual interfaces with design systems, wireframing, and micro-interactions.',
      icon: Palette,
      badge: 'Figma & Design Systems'
    },
    {
      title: 'Website Development',
      desc: 'Building high-performance, 60 FPS 3D websites powered by Three.js, React, GSAP, and WebGL shaders.',
      icon: Code,
      badge: 'Three.js & React'
    },
    {
      title: 'AI Websites',
      desc: 'Integrating intelligent agent capabilities, neural network APIs, dynamic prompts, and personalized UX.',
      icon: Cpu,
      badge: 'AI Agents & LLMs'
    },
    {
      title: 'Landing Pages',
      desc: 'Conversion-focused, high-impact interactive landing pages designed to captivate and wow users instantly.',
      icon: Layout,
      badge: 'Awwwards Styling'
    },
    {
      title: 'Educational Platforms',
      desc: 'Engaging EdTech portals with interactive video rooms, progress dashboards, and interactive learning tools.',
      icon: GraduationCap,
      badge: 'EdTech Architect'
    },
    {
      title: 'ERP Systems',
      desc: 'Enterprise institute management systems automating finance, attendance, student databases, and workflow.',
      icon: Database,
      badge: 'Full Automation'
    },
    {
      title: 'Brand Identity',
      desc: 'Complete digital branding, custom typography, luxury monograms, color theory, and motion guidelines.',
      icon: Flame,
      badge: 'Brand Strategy'
    },
    {
      title: 'Responsive Design',
      desc: 'Flawless adaptation across desktop, tablet, and mobile with hardware-accelerated touch physics.',
      icon: Smartphone,
      badge: 'Multi-Device 60fps'
    }
  ];

  return (
    <section
      id="services"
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
          <span>CAPABILITIES</span>
        </div>

        <h2
          className="font-heading text-gradient-cyan"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 700,
            letterSpacing: '-1px'
          }}
        >
          Holographic Services
        </h2>
        <p style={{ color: '#C0C0C0', fontSize: '1.1rem', maxWidth: '600px', margin: '16px auto 0 auto' }}>
          Floating holographic glass cards engineered for premium digital transformation.
        </p>
      </div>

      {/* Services Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '28px',
          maxWidth: '1300px',
          margin: '0 auto'
        }}
      >
        {services.map((service, idx) => {
          const IconComponent = service.icon;
          const isHovered = hoveredIdx === idx;

          return (
            <div
              key={service.title}
              className="glass-panel"
              data-cursor="SERVICE"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '320px',
                transform: isHovered ? 'translateY(-10px) rotateX(4deg) rotateY(-4deg)' : 'none',
                border: isHovered ? '1px solid rgba(0, 229, 255, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: isHovered ? '0 20px 40px rgba(0, 229, 255, 0.25), inset 0 0 20px rgba(0, 229, 255, 0.1)' : 'none',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Card Header */}
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '24px'
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '16px',
                      background: isHovered
                        ? 'linear-gradient(135deg, #2563EB, #00E5FF)'
                        : 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isHovered ? '0 0 20px #00E5FF' : 'none',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <IconComponent size={26} color={isHovered ? '#FFFFFF' : '#00E5FF'} />
                  </div>

                  <ArrowUpRight
                    size={22}
                    color={isHovered ? '#00E5FF' : 'rgba(255,255,255,0.3)'}
                    style={{
                      transform: isHovered ? 'translate(3px, -3px)' : 'none',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                </div>

                <h3
                  className="font-heading"
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginBottom: '12px'
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: '#C0C0C0',
                    lineHeight: 1.6
                  }}
                >
                  {service.desc}
                </p>
              </div>

              {/* Card Footer Badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignSelf: 'flex-start',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  fontSize: '0.72rem',
                  fontFamily: 'Space Grotesk, sans-serif',
                  color: isHovered ? '#00E5FF' : '#A0A0A0',
                  fontWeight: 600
                }}
              >
                {service.badge}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
