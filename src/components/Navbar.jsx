import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, Send } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? '14px 4%' : '24px 6%',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        pointerEvents: 'none'
      }}
    >
      {/* Brand Monogram */}
      <a
        href="#"
        data-cursor="HOME"
        style={{
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          pointerEvents: 'all'
        }}
      >
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.4), rgba(0, 229, 255, 0.2))',
            border: '1px solid rgba(0, 229, 255, 0.4)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 800,
            fontSize: '1.2rem',
            color: '#FFFFFF',
            boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)'
          }}
        >
          VC
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 700,
              fontSize: '1.05rem',
              color: '#FFFFFF',
              letterSpacing: '0.5px'
            }}
          >
            VIVEK CHETAN
          </span>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              color: '#00E5FF',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}
          >
            Creative Director
          </span>
        </div>
      </a>

      {/* Nav Menu Center Glass Pill */}
      <div
        className="glass-panel"
        style={{
          padding: '8px 24px',
          borderRadius: '40px',
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          pointerEvents: 'all',
          boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        {/* Availability Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '4px 12px',
            borderRadius: '20px',
            backgroundColor: 'rgba(0, 229, 255, 0.08)',
            border: '1px solid rgba(0, 229, 255, 0.2)'
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#00E5FF',
              boxShadow: '0 0 10px #00E5FF',
              animation: 'pulseGlow 2s infinite'
            }}
          />
          <span style={{ fontSize: '0.72rem', color: '#00E5FF', fontWeight: 500 }}>
            Available
          </span>
        </div>

        <div style={{ width: '1px', height: '16px', backgroundColor: 'rgba(255,255,255,0.15)' }} />

        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            data-cursor="GO"
            style={{
              color: '#C0C0C0',
              textDecoration: 'none',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '0.88rem',
              fontWeight: 500,
              transition: 'color 0.25s ease'
            }}
            onMouseEnter={(e) => (e.target.style.color = '#00E5FF')}
            onMouseLeave={(e) => (e.target.style.color = '#C0C0C0')}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Action Controls Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', pointerEvents: 'all' }}>
        <button
          onClick={() => setMuted(!muted)}
          data-cursor="AUDIO"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: muted ? '#666' : '#00E5FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease'
          }}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        <a
          href="#contact"
          className="btn-primary"
          data-cursor="CONTACT"
          style={{ padding: '10px 22px', fontSize: '0.85rem' }}
        >
          <span>Get In Touch</span>
          <Send size={14} />
        </a>
      </div>
    </nav>
  );
}
