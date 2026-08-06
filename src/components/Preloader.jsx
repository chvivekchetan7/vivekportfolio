import React, { useEffect, useRef, useState } from 'react';

export default function Preloader({ onComplete }) {
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isDispersing, setIsDispersing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Create VC Monogram points matrix
    const numParticles = 1200;
    const particles = [];

    // Monogram points sampling logic
    const targetPoints = [];
    const scale = Math.min(width, height) * 0.25;
    const cx = width / 2;
    const cy = height / 2;

    // Draw V
    for (let i = 0; i <= 200; i++) {
      const t = i / 200;
      if (t < 0.5) {
        // Left arm of V
        targetPoints.push({
          x: cx - scale * 0.6 + t * 2 * (scale * 0.35),
          y: cy - scale * 0.5 + t * 2 * (scale * 0.9)
        });
      } else {
        // Right arm of V
        targetPoints.push({
          x: cx - scale * 0.25 + (t - 0.5) * 2 * (scale * 0.35),
          y: cy + scale * 0.4 - (t - 0.5) * 2 * (scale * 0.9)
        });
      }
    }

    // Draw C (Arc)
    for (let i = 0; i <= 250; i++) {
      const angle = (i / 250) * Math.PI * 1.5 - Math.PI * 0.75;
      targetPoints.push({
        x: cx + scale * 0.35 + Math.cos(angle) * (scale * 0.45),
        y: cy + Math.sin(angle) * (scale * 0.45)
      });
    }

    // Initialize particles floating randomly in 3D perspective
    for (let i = 0; i < numParticles; i++) {
      const target = targetPoints[i % targetPoints.length];
      particles.push({
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * 500 + 100,
        tx: target.x + (Math.random() - 0.5) * 15,
        ty: target.y + (Math.random() - 0.5) * 15,
        size: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        color: i % 2 === 0 ? '#00E5FF' : '#2563EB',
        alpha: Math.random() * 0.5 + 0.5
      });
    }

    let startTime = Date.now();
    const duration = 2800; // 2.8 seconds loading

    const render = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(pct);

      ctx.fillStyle = 'rgba(5, 5, 5, 0.25)';
      ctx.fillRect(0, 0, width, height);

      const easeProgress = Math.min(1, elapsed / duration);
      const easeCurved = easeProgress < 0.5
        ? 2 * easeProgress * easeProgress
        : -1 + (4 - 2 * easeProgress) * easeProgress;

      particles.forEach((p) => {
        if (pct < 90) {
          // Attract to target VC monogram
          p.x += (p.tx - p.x) * 0.05 * easeCurved;
          p.y += (p.ty - p.y) * 0.05 * easeCurved;
        } else {
          // Zoom out flythrough dispersion
          p.z += 25;
          p.x += (p.x - cx) * 0.08;
          p.y += (p.y - cy) * 0.08;
        }

        // Draw particle with glow
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha * (1 - p.z / 1000));
        ctx.fill();
        ctx.restore();
      });

      if (elapsed < duration + 600) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        setIsDispersing(true);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 400);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#050505',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isDispersing ? 0 : 1,
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: isDispersing ? 'none' : 'all'
      }}
    >
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          pointerEvents: 'none',
          marginTop: '35vh'
        }}
      >
        <div
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.85rem',
            letterSpacing: '6px',
            color: '#00E5FF',
            textTransform: 'uppercase',
            marginBottom: '12px',
            textShadow: '0 0 10px rgba(0, 229, 255, 0.6)'
          }}
        >
          INITIALIZING WORLD SYSTEM
        </div>

        {/* Progress Bar Container */}
        <div
          style={{
            width: '240px',
            height: '3px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '4px',
            overflow: 'hidden',
            margin: '0 auto 16px auto',
            boxShadow: '0 0 15px rgba(0, 0, 0, 0.8)'
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #2563EB, #00E5FF)',
              boxShadow: '0 0 15px #00E5FF',
              transition: 'width 0.1s linear'
            }}
          />
        </div>

        <div
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#FFFFFF'
          }}
        >
          {progress}<span style={{ fontSize: '0.9rem', color: '#00E5FF' }}>%</span>
        </div>
      </div>
    </div>
  );
}
