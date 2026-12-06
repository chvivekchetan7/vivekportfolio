import React, { useState } from 'react';
import { Award, Zap, Cpu, Sparkles, Terminal, Code2, Globe } from 'lucide-react';

export default function About() {
  const [activeNode, setActiveNode] = useState(0);

  const timelineEvents = [
    {
      year: '2024 - PRESENT',
      role: 'Creative Director & AI Web Architect',
      organization: 'Vivek Web Studio & Independent',
      icon: Sparkles,
      color: '#00E5FF',
      details: 'Pioneering next-generation WebGL 3D web experiences and integrating intelligent AI agent platforms for elite clients worldwide.'
    },
    {
      year: '2023 - 2024',
      role: 'Lead UI/UX & Frontend Engineer',
      organization: 'Tuition Point ERP & Enterprise Apps',
      icon: Terminal,
      color: '#2563EB',
      details: 'Engineered complex multi-tenant ERP platforms and scalable SaaS architectures with custom glassmorphism components.'
    },
    {
      year: '2022 - 2023',
      role: '3D Web Developer & Shader Specialist',
      organization: 'Interactive Creative Studios',
      icon: Code2,
      color: '#00E5FF',
      details: 'Created high-performance Three.js scenes, custom GLSL shaders, GSAP kinetic scroll triggers, and award-winning micro-animations.'
    },
    {
      year: '2021 - 2022',
      role: 'Digital Designer & Fullstack Engineer',
      organization: 'Tech Innovations Lab',
      icon: Globe,
      color: '#C0C0C0',
      details: 'Formed foundation in modern JavaScript ecosystems, UI typography design systems, and responsive web performance optimization.'
    }
  ];

  return (
    <section
      id="about"
      style={{
        position: 'relative',
        width: '100%',
        padding: '120px 6%',
        zIndex: 10
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '20px',
            background: 'rgba(37, 99, 235, 0.1)',
            border: '1px solid rgba(37, 99, 235, 0.3)',
            color: '#2563EB',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.8rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '16px'
          }}
        >
          <Award size={14} />
          <span>JOURNEY & VISION</span>
        </div>

        <h2
          className="font-heading text-gradient-cyan"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 700,
            letterSpacing: '-1px'
          }}
        >
          About CH Vivek Chetan
        </h2>
        <p style={{ maxWidth: '640px', margin: '18px auto 0', color: '#C0C0C0', lineHeight: 1.6 }}>
          I’m a co-founder of Codistack and the developer of BILLINGHACKS Business OS. My parents are{' '}
          <strong>Chittymalli Sridhar</strong> and <strong>Chittymalli Shylaja</strong>.
        </p>
      </div>

      {/* Timeline Grid Container */}
      <div
        style={{
          position: 'relative',
          maxWidth: '1000px',
          margin: '0 auto'
        }}
      >
        {/* Central Glowing Line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '2px',
            background: 'linear-gradient(180deg, #2563EB, #00E5FF, transparent)',
            boxShadow: '0 0 15px #00E5FF'
          }}
        />

        {timelineEvents.map((item, index) => {
          const isEven = index % 2 === 0;
          const IconComponent = item.icon;
          const isActive = activeNode === index;

          return (
            <div
              key={index}
              onMouseEnter={() => setActiveNode(index)}
              style={{
                display: 'flex',
                justifyContent: isEven ? 'flex-start' : 'flex-end',
                position: 'relative',
                marginBottom: '60px'
              }}
            >
              {/* Timeline Node Center Marker */}
              <div
                style={{
                  position: 'absolute',
                  top: '24px',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: isActive ? '32px' : '20px',
                  height: isActive ? '32px' : '20px',
                  borderRadius: '50%',
                  background: isActive ? '#00E5FF' : '#050505',
                  border: `2px solid ${item.color}`,
                  boxShadow: isActive ? `0 0 25px ${item.color}` : 'none',
                  zIndex: 2,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
              />

              {/* Glass Card */}
              <div
                className="glass-panel"
                data-cursor="MILESTONE"
                style={{
                  width: 'calc(50% - 40px)',
                  padding: '30px',
                  border: isActive ? `1px solid ${item.color}` : '1px solid rgba(255, 255, 255, 0.08)',
                  boxShadow: isActive ? `0 0 30px ${item.color}30` : 'none'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '12px'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: item.color,
                      letterSpacing: '2px'
                    }}
                  >
                    {item.year}
                  </span>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconComponent size={18} color={item.color} />
                  </div>
                </div>

                <h3
                  className="font-heading"
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    marginBottom: '6px'
                  }}
                >
                  {item.role}
                </h3>

                <h4
                  style={{
                    fontSize: '0.9rem',
                    color: '#00E5FF',
                    fontWeight: 500,
                    marginBottom: '16px'
                  }}
                >
                  {item.organization}
                </h4>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#C0C0C0',
                    lineHeight: 1.6
                  }}
                >
                  {item.details}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
