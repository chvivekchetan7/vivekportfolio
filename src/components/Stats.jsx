import React, { useEffect, useState, useRef } from 'react';
import { Trophy, Star, Award, Zap } from 'lucide-react';

export default function Stats() {
  const [counts, setCounts] = useState({ projects: 0, satisfaction: 0, experience: 0, tech: 0 });
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(1, elapsed / duration);

            setCounts({
              projects: Math.floor(progress * 50),
              satisfaction: Math.floor(progress * 99),
              experience: Math.floor(progress * 5),
              tech: Math.floor(progress * 18)
            });

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const statsList = [
    { label: 'Projects Completed', value: `${counts.projects}+`, icon: Trophy, color: '#00E5FF' },
    { label: 'Client Satisfaction', value: `${counts.satisfaction}%`, icon: Star, color: '#2563EB' },
    { label: 'Years Experience', value: `${counts.experience}+`, icon: Award, color: '#00E5FF' },
    { label: 'Tech Stack Mastery', value: `${counts.tech}+`, icon: Zap, color: '#C0C0C0' }
  ];

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        padding: '80px 6%',
        zIndex: 10
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        {statsList.map((stat) => {
          const IconComp = stat.icon;
          return (
            <div
              key={stat.label}
              className="glass-panel"
              style={{
                padding: '36px 28px',
                textAlign: 'center',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px auto',
                  border: `1px solid ${stat.color}`,
                  boxShadow: `0 0 20px ${stat.color}40`
                }}
              >
                <IconComp size={24} color={stat.color} />
              </div>

              <div
                className="font-heading"
                style={{
                  fontSize: 'clamp(2.4rem, 4vw, 3.2rem)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1
                }}
              >
                {stat.value}
              </div>

              <div
                style={{
                  fontSize: '0.88rem',
                  color: '#C0C0C0',
                  marginTop: '8px',
                  fontFamily: 'Space Grotesk, sans-serif',
                  letterSpacing: '0.5px'
                }}
              >
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
