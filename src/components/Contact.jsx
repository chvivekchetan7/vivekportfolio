import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Mail, User, MessageSquare, PhoneCall } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [airplaneFly, setAirplaneFly] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setAirplaneFly(true);

    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setAirplaneFly(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2200);
  };

  return (
    <section
      id="contact"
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
          <span>INITIATE CONTACT</span>
        </div>

        <h2
          className="font-heading text-gradient-cyan"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 700,
            letterSpacing: '-1px'
          }}
        >
          Let’s Build Something Visionary
        </h2>
        <p style={{ color: '#C0C0C0', fontSize: '1.1rem', maxWidth: '550px', margin: '16px auto 0 auto' }}>
          Have an ambitious project or want to collaborate? Send a message directly.
        </p>
      </div>

      {/* Main Glass Form Container */}
      <div
        className="glass-panel"
        style={{
          maxWidth: '750px',
          margin: '0 auto',
          padding: '48px 36px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Animated 3D Paper Airplane Flying Across */}
        {airplaneFly && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '10%',
              zIndex: 99,
              animation: 'flyPlane 2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                color: '#00E5FF',
                filter: 'drop-shadow(0 0 20px #00E5FF)'
              }}
            >
              <Send size={48} style={{ transform: 'rotate(-45deg)' }} />
            </div>
          </div>
        )}

        {sentSuccess ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div
              style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                background: 'rgba(0, 229, 255, 0.15)',
                border: '1px solid #00E5FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px auto',
                boxShadow: '0 0 30px #00E5FF'
              }}
            >
              <CheckCircle2 size={38} color="#00E5FF" />
            </div>
            <h3 className="font-heading" style={{ fontSize: '2rem', color: '#FFF', marginBottom: '8px' }}>
              Message Transmitted!
            </h3>
            <p style={{ color: '#C0C0C0', fontSize: '1rem', marginBottom: '24px' }}>
              Thank you for reaching out. Vivek will respond within 24 hours.
            </p>
            <button
              onClick={() => setSentSuccess(false)}
              className="btn-primary"
              style={{ padding: '12px 28px' }}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Input Row: Name & Email */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {/* Name */}
              <div style={{ position: 'relative' }}>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '0.82rem',
                    color: '#00E5FF',
                    letterSpacing: '1px',
                    marginBottom: '8px',
                    fontWeight: 600
                  }}
                >
                  YOUR NAME
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={18} color="#666" style={{ position: 'absolute', top: '16px', left: '16px' }} />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alexander Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 16px 14px 48px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFF',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#00E5FF')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)')}
                  />
                </div>
              </div>

              {/* Email */}
              <div style={{ position: 'relative' }}>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '0.82rem',
                    color: '#00E5FF',
                    letterSpacing: '1px',
                    marginBottom: '8px',
                    fontWeight: 600
                  }}
                >
                  YOUR EMAIL
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} color="#666" style={{ position: 'absolute', top: '16px', left: '16px' }} />
                  <input
                    type="email"
                    required
                    placeholder="alexander@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '14px 16px 14px 48px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#FFF',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#00E5FF')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)')}
                  />
                </div>
              </div>
            </div>

            {/* Message Area */}
            <div>
              <label
                style={{
                  display: 'block',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.82rem',
                  color: '#00E5FF',
                  letterSpacing: '1px',
                  marginBottom: '8px',
                  fontWeight: 600
                }}
              >
                PROJECT BRIEF / MESSAGE
              </label>
              <div style={{ position: 'relative' }}>
                <MessageSquare size={18} color="#666" style={{ position: 'absolute', top: '16px', left: '16px' }} />
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your vision, goals, or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '14px 16px 14px 48px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    color: '#FFF',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#00E5FF')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)')}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSending}
              className="btn-primary"
              data-cursor="SEND"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '18px',
                fontSize: '1rem',
                opacity: isSending ? 0.7 : 1
              }}
            >
              <span>{isSending ? 'Launching Paper Airplane...' : 'Transmit Message'}</span>
              <Send size={18} />
            </button>
          </form>
        )}
      </div>

      <style>{`
        @keyframes flyPlane {
          0% { transform: translate(0, 0) scale(0.5) rotate(0deg); opacity: 1; }
          50% { transform: translate(300px, -150px) scale(1.2) rotate(-20deg); opacity: 1; }
          100% { transform: translate(800px, -400px) scale(0.2) rotate(-45deg); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
