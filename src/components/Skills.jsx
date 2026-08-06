import React, { useEffect, useRef, useState } from 'react';
import { Cpu, CheckCircle2 } from 'lucide-react';

export default function Skills() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const skillsList = [
    { name: 'Three.js', level: '98%', category: '3D WebGL', desc: 'Custom shaders, particle engines, complex GLTF scenes & lighting.' },
    { name: 'GSAP', level: '96%', category: 'Animations', desc: 'Kinetic scroll triggers, timeline sequencing, morph SVG & 3D transforms.' },
    { name: 'React 18', level: '99%', category: 'Frontend', desc: 'Component architecture, custom hooks, state systems & virtual DOM optimization.' },
    { name: 'AI Integration', level: '95%', category: 'Intelligence', desc: 'LLM agent setups, neural API pipelines, vector search & dynamic prompts.' },
    { name: 'WebGL GLSL', level: '92%', category: 'Shaders', desc: 'Fragment & vertex shaders, liquid wave distortion, aurora raymarching.' },
    { name: 'UI/UX Design', level: '97%', category: 'Design', desc: 'Design systems, luxury typography, glassmorphic layouts & user psychology.' },
    { name: 'Node.js', level: '94%', category: 'Backend', desc: 'REST & GraphQL APIs, microservices, cloud deployments & serverless.' },
    { name: 'TypeScript', level: '95%', category: 'Architecture', desc: 'Strict type safety, enterprise data modeling & modular codebase.' },
    { name: 'Next.js', level: '96%', category: 'Fullstack', desc: 'SSR, ISR, edge runtime & server actions performance.' },
    { name: 'Figma', level: '98%', category: 'Prototyping', desc: 'Auto-layout, interactive prototypes, component libraries & tokens.' },
    { name: 'Tailwind CSS', level: '98%', category: 'Styling', desc: 'Custom utility design systems, CSS variables & responsive grids.' },
    { name: 'Python', level: '90%', category: 'AI & Data', desc: 'PyTorch, Fast API, data processing & automation scripts.' }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let isIntersecting = true;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const radius = Math.min(width, height) * 0.32;
    const count = skillsList.length;

    const nodes = skillsList.map((skill, i) => {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      return {
        ...skill,
        x3d: radius * Math.cos(theta) * Math.sin(phi),
        y3d: radius * Math.sin(theta) * Math.sin(phi),
        z3d: radius * Math.cos(phi)
      };
    });

    let angleX = 0.005;
    let angleY = 0.007;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        if (isIntersecting) {
          cancelAnimationFrame(animId);
          render();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    const render = () => {
      if (!isIntersecting) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      nodes.forEach((node) => {
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const x1 = node.x3d * cosY - node.z3d * sinY;
        const z1 = node.z3d * cosY + node.x3d * sinY;

        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        const y1 = node.y3d * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.y3d * sinX;

        node.x3d = x1;
        node.y3d = y1;
        node.z3d = z2;

        const scale = 400 / (400 + node.z3d);
        const projX = cx + node.x3d * scale;
        const projY = cy + node.y3d * scale;
        const size = Math.max(12, 38 * scale);

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(projX, projY);
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.08 * scale})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.save();
        ctx.beginPath();
        ctx.arc(projX, projY, size, 0, Math.PI * 2);
        ctx.fillStyle = node.z3d > 0 ? '#00E5FF' : '#2563EB';
        ctx.globalAlpha = Math.max(0.2, (node.z3d + radius) / (2 * radius));
        ctx.fill();

        ctx.font = `600 ${Math.max(10, 14 * scale)}px Space Grotesk, sans-serif`;
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText(node.name, projX, projY + size + 16);
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="skills"
      style={{
        position: 'relative',
        width: '100%',
        padding: '120px 6%',
        zIndex: 10,
        contain: 'layout style'
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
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
          <Cpu size={14} />
          <span>TECH ECOSYSTEM</span>
        </div>

        <h2
          className="font-heading text-gradient-cyan"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 700,
            letterSpacing: '-1px'
          }}
        >
          Rotating 3D Skills Spheres
        </h2>
        <p style={{ color: '#C0C0C0', fontSize: '1.1rem', maxWidth: '600px', margin: '16px auto 0 auto' }}>
          Interactive tech matrix suspended in 3D orbital space.
        </p>
      </div>

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '520px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none'
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            justifyContent: 'center',
            maxWidth: '900px'
          }}
        >
          {skillsList.map((skill) => (
            <div
              key={skill.name}
              className="glass-panel"
              data-cursor="SKILL"
              onClick={() => setSelectedSkill(skill)}
              style={{
                padding: '12px 24px',
                borderRadius: '30px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                border: selectedSkill?.name === skill.name ? '1px solid #00E5FF' : '1px solid rgba(255,255,255,0.1)',
                boxShadow: selectedSkill?.name === skill.name ? '0 0 20px rgba(0,229,255,0.4)' : 'none'
              }}
            >
              <CheckCircle2 size={16} color="#00E5FF" />
              <span
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.92rem',
                  color: '#FFFFFF'
                }}
              >
                {skill.name}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  color: '#00E5FF',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  background: 'rgba(0, 229, 255, 0.1)'
                }}
              >
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </div>

      {selectedSkill && (
        <div
          className="glass-panel"
          style={{
            maxWidth: '650px',
            margin: '40px auto 0 auto',
            padding: '28px',
            border: '1px solid rgba(0, 229, 255, 0.4)',
            textAlign: 'center',
            boxShadow: '0 0 30px rgba(0, 229, 255, 0.2)'
          }}
        >
          <div style={{ color: '#00E5FF', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600 }}>
            {selectedSkill.category} Architecture
          </div>
          <h3 className="font-heading" style={{ fontSize: '1.8rem', color: '#FFF', margin: '8px 0' }}>
            {selectedSkill.name} — <span style={{ color: '#00E5FF' }}>{selectedSkill.level} Mastered</span>
          </h3>
          <p style={{ color: '#C0C0C0', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {selectedSkill.desc}
          </p>
        </div>
      )}
    </section>
  );
}
