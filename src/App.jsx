import React, { useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: '#050505' }}>
      {/* 3D Monogram Particle Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Zero-Lag Custom Cursor */}
      <CustomCursor />

      {/* Living WebGL Aurora Shader Canvas */}
      <BackgroundCanvas />

      {/* Glassmorphic Navbar */}
      <Navbar />

      {/* Main Page Sections */}
      <main>
        <Hero />
        <Projects />
        <About />
        <Services />
        <Skills />
        <Stats />
        <Testimonials />
        <Contact />
      </main>

      {/* 3D Cybernetic Globe Footer */}
      <Footer />
    </div>
  );
}
