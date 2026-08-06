# Vivek Chetan — Awwwards-Grade 3D Portfolio

This repository contains the award-winning 3D personal portfolio website for **Vivek Chetan**, built with React, Vite, Three.js, GSAP, WebGL Shaders, and CSS Glassmorphism.

## 📁 Project Structure

```
vivek-chetan-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── components/
        ├── About.jsx
        ├── BackgroundCanvas.jsx
        ├── Contact.jsx
        ├── CustomCursor.jsx
        ├── Footer.jsx
        ├── Hero.jsx
        ├── Navbar.jsx
        ├── Preloader.jsx
        ├── Projects.jsx
        ├── Services.jsx
        ├── Skills.jsx
        └── Stats.jsx
```

---

## 🚀 How to Deploy to Vercel

### Option 1: Vercel Dashboard (Recommended)
1. Push this folder to a GitHub repository.
2. Go to [Vercel Dashboard](https://vercel.com/new).
3. Click **"Import Project"** and select your GitHub repository.
4. Framework Preset will automatically detect **Vite**.
5. Click **Deploy**. Done! 🎉

### Option 2: Vercel CLI
Run the following commands in your terminal inside this folder:

```bash
# Install Vercel CLI globally (if not already installed)
npm i -g vercel

# Deploy directly to Vercel
vercel
```

---

## ⚡ Features Included

- **3D Monogram Particle Preloader**: Glowing cyan/blue particles assembling the "VC" logo with warp-speed camera flythrough.
- **Canvas WebGL Aurora Shader**: Multi-layered aurora fluid waves, twinkling stars & interactive parallax dust.
- **Dual-Ring Custom Cursor**: Magnetic snapping, spotlight hover glow & liquid morphing physics.
- **3D Kinetic Hero**: Rotating subheadings & 3D wireframe polyhedrons floating in perspective space.
- **Floating 3D Projects**: 3D perspective tilt cards with live links (`Vivek Web Studio`, `Vivek AI World`, `Vivek Pro Learning Hub`, `Tuition Point ERP`) opening in new tabs.
- **Luxury Contact Form**: Interactive **3D Paper Airplane** submission animation.
- **Cybernetic 3D Globe Footer**: Interactive 3D wireframe globe with satellite orbits.
