import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const spotlightRef = useRef(null);

  // Raw refs for 0ms latency tracking without React re-render overhead
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const hoverState = useRef({ isHovered: false, text: '' });

  const [hoverTextState, setHoverTextState] = useState('');
  const [isHoveredState, setIsHoveredState] = useState(false);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    let animId;

    // Passive listener: 0ms main-thread blocking
    const onMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      const target = e.target.closest('a, button, .glass-panel, [data-cursor]');
      const nextHovered = !!target;
      const nextText = target ? (target.getAttribute('data-cursor') || '') : '';

      // Only trigger React state change if hover target actually changes
      if (nextHovered !== hoverState.current.isHovered || nextText !== hoverState.current.text) {
        hoverState.current = { isHovered: nextHovered, text: nextText };
        setIsHoveredState(nextHovered);
        setHoverTextState(nextText);
      }
    };

    const onMouseDown = (e) => {
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev.slice(-3), newRipple]);
    };

    // Direct DOM Paint Loop in requestAnimationFrame (60 FPS+)
    const renderLoop = () => {
      const { x, y } = mousePos.current;

      // Core dot & Spotlight: Immediate 0ms tracking
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${hoverState.current.isHovered ? 0 : 1})`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${x - 150}px, ${y - 150}px, 0)`;
      }

      // Outer ring: Ultra-fast responsive lerp (0.28)
      ringPos.current.x += (x - ringPos.current.x) * 0.28;
      ringPos.current.y += (y - ringPos.current.y) * 0.28;

      if (ringRef.current) {
        const offset = hoverState.current.isHovered ? 35 : 18;
        ringRef.current.style.transform = `translate3d(${ringPos.current.x - offset}px, ${ringPos.current.y - offset}px, 0)`;
      }

      animId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    animId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* Spotlight Ambient Glow */}
      <div
        ref={spotlightRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.09) 0%, rgba(37, 99, 235, 0.03) 50%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 9990,
          willChange: 'transform',
          mixBlendMode: 'screen'
        }}
      />

      {/* Outer Liquid Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHoveredState ? '70px' : '36px',
          height: isHoveredState ? '70px' : '36px',
          borderRadius: isHoveredState ? '22px' : '50%',
          border: '1.5px solid rgba(0, 229, 255, 0.85)',
          backgroundColor: isHoveredState ? 'rgba(0, 229, 255, 0.14)' : 'transparent',
          backdropFilter: isHoveredState ? 'blur(4px)' : 'none',
          boxShadow: isHoveredState ? '0 0 25px rgba(0, 229, 255, 0.5)' : '0 0 10px rgba(0, 229, 255, 0.2)',
          pointerEvents: 'none',
          zIndex: 9998,
          willChange: 'transform, width, height',
          transition: 'width 0.18s cubic-bezier(0.16, 1, 0.3, 1), height 0.18s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.18s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {hoverTextState && (
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '0.65rem',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '1px',
              textTransform: 'uppercase'
            }}
          >
            {hoverTextState}
          </span>
        )}
      </div>

      {/* Instant Core Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: -4,
          left: -4,
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#00E5FF',
          boxShadow: '0 0 14px #00E5FF, 0 0 22px #2563EB',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform'
        }}
      />

      {/* Click Wave Ripples */}
      {ripples.map((r) => (
        <div
          key={r.id}
          style={{
            position: 'fixed',
            top: r.y - 25,
            left: r.x - 25,
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: '2px solid #00E5FF',
            pointerEvents: 'none',
            zIndex: 9997,
            animation: 'rippleAnim 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
        />
      ))}

      <style>{`
        @keyframes rippleAnim {
          0% { transform: scale(0.2); opacity: 1; }
          100% { transform: scale(2.8); opacity: 0; }
        }
      `}</style>
    </>
  );
}
