import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Alexander Vance',
      role: 'CEO & Founder',
      company: 'Vance Digital Agency',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      text: 'Vivek transformed our digital platform into an absolute masterpiece. The 3D WebGL interactions and 60 FPS performance left our clients completely speechless.',
      rating: 5
    },
    {
      id: 2,
      name: 'Elena Rostova',
      role: 'Head of Design',
      company: 'Arcada Tech Labs',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      text: 'Working with Vivek was an extraordinary experience. His attention to detail, luxury typography, and smooth GSAP motion design are on par with Apple and Linear.',
      rating: 5
    },
    {
      id: 3,
      name: 'Marcus Thorne',
      role: 'Product Director',
      company: 'Nexus AI Solutions',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      text: 'The AI integration and responsive glassmorphism UI delivered by Vivek exceeded all our expectations. He is truly a top 1% Creative Technologist.',
      rating: 5
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonials"
      style={{
        position: 'relative',
        width: '100%',
        padding: '120px 6%',
        zIndex: 10
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '70px' }}>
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
          <span>CLIENT PRAISE</span>
        </div>

        <h2
          className="font-heading text-gradient-cyan"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 700,
            letterSpacing: '-1px'
          }}
        >
          3D Floating Testimonials
        </h2>
      </div>

      {/* Carousel Container */}
      <div
        style={{
          position: 'relative',
          maxWidth: '850px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          data-cursor="PREV"
          style={{
            position: 'absolute',
            left: '-20px',
            zIndex: 20,
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(5, 5, 5, 0.8)',
            border: '1px solid rgba(0, 229, 255, 0.3)',
            color: '#00E5FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 20px rgba(0,229,255,0.2)'
          }}
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={handleNext}
          data-cursor="NEXT"
          style={{
            position: 'absolute',
            right: '-20px',
            zIndex: 20,
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(5, 5, 5, 0.8)',
            border: '1px solid rgba(0, 229, 255, 0.3)',
            color: '#00E5FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 20px rgba(0,229,255,0.2)'
          }}
        >
          <ChevronRight size={24} />
        </button>

        {/* 3D Glass Testimonial Card */}
        <div
          className="glass-panel"
          style={{
            width: '100%',
            padding: '48px 36px',
            textAlign: 'center',
            border: '1px solid rgba(0, 229, 255, 0.3)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.8), 0 0 30px rgba(0,229,255,0.15)',
            transform: 'rotateY(0deg) scale(1)',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <Quote size={42} color="#00E5FF" style={{ margin: '0 auto 20px auto', opacity: 0.8 }} />

          <p
            style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
              color: '#FFFFFF',
              lineHeight: 1.7,
              fontStyle: 'italic',
              marginBottom: '32px',
              maxWidth: '700px',
              margin: '0 auto 32px auto'
            }}
          >
            "{testimonials[currentIndex].text}"
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '20px' }}>
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <Star key={i} size={18} color="#00E5FF" fill="#00E5FF" />
            ))}
          </div>

          <h3 className="font-heading" style={{ fontSize: '1.3rem', color: '#FFF', fontWeight: 700 }}>
            {testimonials[currentIndex].name}
          </h3>

          <p style={{ color: '#00E5FF', fontSize: '0.88rem', marginTop: '2px', fontWeight: 600 }}>
            {testimonials[currentIndex].role} — {testimonials[currentIndex].company}
          </p>
        </div>
      </div>
    </section>
  );
}
