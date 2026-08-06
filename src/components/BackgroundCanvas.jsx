import React, { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }); // alpha false for faster GPU blit
    let animId;
    let isVisible = true;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    // Pause RAF loop when tab is hidden or background is scrolled out
    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        cancelAnimationFrame(animId);
        render();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Optimized Star & Dust Particles
    const starCount = 140; // Slightly reduced count for ultra-smooth 60 FPS
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 2 + 0.2,
      radius: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.7 + 0.3,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      color: Math.random() > 0.4 ? '#00E5FF' : '#2563EB'
    }));

    // Aurora Orbs
    const orbs = [
      { x: width * 0.2, y: height * 0.3, radius: 420, color: 'rgba(37, 99, 235, 0.15)', vx: 0.4, vy: 0.25 },
      { x: width * 0.8, y: height * 0.6, radius: 480, color: 'rgba(0, 229, 255, 0.13)', vx: -0.35, vy: -0.18 },
      { x: width * 0.5, y: height * 0.8, radius: 380, color: 'rgba(120, 0, 255, 0.09)', vx: 0.25, vy: -0.4 }
    ];

    let time = 0;

    const render = () => {
      if (!isVisible) return;
      time += 0.01;

      // Mouse lerp
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      // Clear obsidian background
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Render Aurora Liquid Orbs
      orbs.forEach((orb) => {
        orb.x += orb.vx + Math.sin(time * 0.5) * 0.7;
        orb.y += orb.vy + Math.cos(time * 0.5) * 0.7;

        if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
        if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;

        const dx = (mouse.x - width / 2) * 0.06;
        const dy = (mouse.y - height / 2) * 0.06;

        const gradient = ctx.createRadialGradient(
          orb.x + dx,
          orb.y + dy,
          10,
          orb.x + dx,
          orb.y + dy,
          orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(5, 5, 5, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orb.x + dx, orb.y + dy, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Perspective Grid Lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 90;
      const gridOffsetY = (time * 12) % gridSize;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = gridOffsetY; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Render Particles
      stars.forEach((star) => {
        star.alpha += Math.sin(time * 2 + star.x) * star.twinkleSpeed;
        const currentAlpha = Math.max(0.1, Math.min(1, star.alpha));

        const px = star.x + (mouse.x - width / 2) * 0.012 * star.z;
        const py = star.y + (mouse.y - height / 2) * 0.012 * star.z;

        ctx.save();
        ctx.beginPath();
        ctx.arc(px, py, star.radius * star.z, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = currentAlpha * 0.65;
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        contain: 'strict'
      }}
    />
  );
}
