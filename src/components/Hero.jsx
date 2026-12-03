import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const roles = [
    'AI Developer',
    'Frontend Developer',
    'UI/UX Designer',
    'Website Designer',
    'Creative Technologist'
  ];

  // Typing effect loop
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (!isDeleting && typedText !== currentRole) {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
      }, 70);
    } else if (!isDeleting && typedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && typedText !== '') {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length - 1));
      }, 40);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  // 3D Canvas with IntersectionObserver Viewport Pause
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

    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e) => {
      if (!isIntersecting) return;
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left - width / 2) / (width / 2);
      const my = (e.clientY - rect.top - height / 2) / (height / 2);
      mouse.targetX = mx;
      mouse.targetY = my;
      setTilt({ rx: -my * 10, ry: mx * 10 });
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Intersection Observer to freeze canvas rendering when offscreen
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

    const sculptures = [
      { type: 'prism', x: width * 0.18, y: height * 0.32, size: 75, rotX: 0, rotY: 0, speedX: 0.007, speedY: 0.011, color: '#00E5FF' },
      { type: 'crystal', x: width * 0.82, y: height * 0.28, size: 85, rotX: 0, rotY: 0, speedX: -0.009, speedY: 0.006, color: '#2563EB' },
      { type: 'ring', x: width * 0.14, y: height * 0.76, size: 95, rotX: 0, rotY: 0, speedX: 0.011, speedY: -0.008, color: '#FFFFFF' },
      { type: 'cube', x: width * 0.84, y: height * 0.74, size: 70, rotX: 0, rotY: 0, speedX: -0.008, speedY: -0.012, color: '#00E5FF' }
    ];

    let time = 0;

    const drawSculpture = (item) => {
      const { type, x, y, size, rotX, rotY, color } = item;
      ctx.save();
      ctx.translate(x + mouse.x * 35, y + mouse.y * 35 + Math.sin(time * 1.5 + x) * 12);

      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.shadowBlur = 18;
      ctx.shadowColor = color;
      ctx.globalAlpha = 0.7;

      if (type === 'prism') {
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
          const a = (i * Math.PI * 2) / 3 + rotY;
          const px = Math.cos(a) * size;
          const py = Math.sin(a) * (size * 0.6);
          ctx.moveTo(0, -size * 0.8);
          ctx.lineTo(px, py);
          ctx.lineTo(0, size * 0.8);
        }
        ctx.stroke();
      } else if (type === 'crystal') {
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2 + rotY;
          const px = Math.cos(a) * size;
          const py = Math.sin(a) * (size * 0.5);
          ctx.moveTo(0, -size);
          ctx.lineTo(px, py);
          ctx.lineTo(0, size);
        }
        ctx.stroke();
      } else if (type === 'ring') {
        ctx.beginPath();
        ctx.ellipse(0, 0, size, size * 0.38, rotX, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.72, size * 0.26, rotX, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.strokeRect(-size / 2, -size / 2, size, size);
        ctx.strokeRect(-size / 3, -size / 3, size, size);
        ctx.beginPath();
        ctx.moveTo(-size / 2, -size / 2);
        ctx.lineTo(-size / 3, -size / 3);
        ctx.moveTo(size / 2, -size / 2);
        ctx.lineTo(size / 3 + size / 2, -size / 3);
        ctx.moveTo(-size / 2, size / 2);
        ctx.lineTo(-size / 3, -size / 3 + size);
        ctx.moveTo(size / 2, size / 2);
        ctx.lineTo(size / 3 + size / 2, -size / 3 + size);
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      if (!isIntersecting) return;
      time += 0.015;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);
      sculptures.forEach((s) => {
        s.rotX += s.speedX;
        s.rotY += s.speedY;
        drawSculpture(s);
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const nameLetters = 'CH VIVEK CHETAN'.split('');

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '750px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        perspective: '1200px',
        contain: 'layout style'
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '1100px',
          width: '90%',
          textAlign: 'center',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.15s ease-out',
          transformStyle: 'preserve-3d',
          willChange: 'transform'
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 22px',
            borderRadius: '30px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(0, 229, 255, 0.35)',
            backdropFilter: 'blur(12px)',
            marginBottom: '32px',
            boxShadow: '0 0 25px rgba(0, 229, 255, 0.25)'
          }}
        >
          <Sparkles size={16} color="#00E5FF" />
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '0.85rem',
              color: '#00E5FF',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontWeight: 600
            }}
          >
            Apple & Linear Grade Architecture
          </span>
        </div>

        <h1
          aria-label="CH Vivek Chetan"
          className="font-heading"
          style={{
            fontSize: 'clamp(3.5rem, 8.5vw, 7.2rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-2px',
            marginBottom: '18px',
            color: '#FFFFFF',
            display: 'flex',
            justifyContent: 'center',
            gap: '0.15em',
            flexWrap: 'wrap'
          }}
        >
          {nameLetters.map((char, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                animation: `letterReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.05}s forwards`,
                opacity: 0,
                transform: 'translateY(40px) rotateX(-90deg)',
                willChange: 'transform, opacity'
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <p
          className="text-gradient-cyan font-heading"
          style={{
            fontSize: 'clamp(1.4rem, 3vw, 2.5rem)',
            fontWeight: 600,
            marginBottom: '24px',
            letterSpacing: '-0.5px'
          }}
        >
          Co-Founder and Software Developer at Codistack
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '46px',
            fontSize: 'clamp(1.05rem, 2vw, 1.35rem)',
            color: '#C0C0C0'
          }}
        >
          <span style={{ opacity: 0.65 }}>Specializing in</span>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              color: '#00E5FF',
              borderRight: '2px solid #00E5FF',
              paddingRight: '6px',
              minWidth: '220px',
              textAlign: 'left'
            }}
          >
            {typedText}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '22px',
            flexWrap: 'wrap'
          }}
        >
          <a
            href="#projects"
            className="btn-primary"
            data-cursor="PROJECTS"
            style={{ padding: '18px 44px', fontSize: '1.05rem' }}
          >
            <span>View Projects</span>
            <ArrowRight size={18} />
          </a>

          <a
            href="#contact"
            className="btn-secondary"
            data-cursor="LET'S TALK"
            style={{ padding: '18px 44px', fontSize: '1.05rem' }}
          >
            <span>Contact Me</span>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes letterReveal {
          0% { opacity: 0; transform: translateY(40px) rotateX(-90deg); }
          100% { opacity: 1; transform: translateY(0) rotateX(0deg); }
        }
      `}</style>
    </section>
  );
}
