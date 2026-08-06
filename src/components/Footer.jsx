import React, { useEffect, useRef } from 'react';
import { Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const footerRef = useRef(null);
  const canvasRef = useRef(null);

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

    const radius = 130;
    let rotationY = 0;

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

    if (footerRef.current) observer.observe(footerRef.current);

    const render = () => {
      if (!isIntersecting) return;
      ctx.clearRect(0, 0, width, height);
      rotationY += 0.008;

      const cx = width / 2;
      const cy = height / 2;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (let lat = -60; lat <= 60; lat += 20) {
        const rad = (lat * Math.PI) / 180;
        const r = radius * Math.cos(rad);
        const y = cy + radius * Math.sin(rad);

        ctx.beginPath();
        ctx.ellipse(cx, y, r, r * 0.35, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let lon = 0; lon < 180; lon += 30) {
        const rad = (lon * Math.PI) / 180 + rotationY;
        const xSpan = radius * Math.cos(rad);

        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(xSpan), radius, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      for (let i = 0; i < 6; i++) {
        const orbitAngle = rotationY * 1.5 + (i * Math.PI) / 3;
        const sx = cx + Math.cos(orbitAngle) * (radius + 30);
        const sy = cy + Math.sin(orbitAngle) * (radius * 0.4);

        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#00E5FF';
        ctx.fill();
      }
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: 'https://github.com' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
    { name: 'Email', icon: Mail, href: 'mailto:vivek@chetan.dev' }
  ];

  return (
    <footer
      ref={footerRef}
      style={{
        position: 'relative',
        width: '100%',
        padding: '80px 6% 40px 6%',
        backgroundColor: '#030303',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        zIndex: 10,
        overflow: 'hidden',
        contain: 'layout style'
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '300px',
          marginBottom: '40px'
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
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            height: '100%'
          }}
        >
          {socialLinks.map((s) => {
            const IconComp = s.icon;
            return (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor={s.name}
                className="glass-panel"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  border: '1px solid rgba(0, 229, 255, 0.3)'
                }}
              >
                <IconComp size={22} />
              </a>
            );
          })}
        </div>
      </div>

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px',
          paddingTop: '30px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)'
        }}
      >
        <div style={{ color: '#C0C0C0', fontSize: '0.88rem' }}>
          © {new Date().getFullYear()} <strong style={{ color: '#FFF' }}>Vivek Chetan</strong>. All rights reserved. Crafted with Three.js & WebGL.
        </div>

        <button
          onClick={scrollToTop}
          data-cursor="TOP"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '10px 20px',
            borderRadius: '30px',
            color: '#00E5FF',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.85rem',
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          <span>Back to Top</span>
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
