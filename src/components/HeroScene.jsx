import React, { useEffect, useRef, useState } from 'react';

export default function HeroScene() {
  const stage = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = stage.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || !('IntersectionObserver' in window)) return;

    let dispose;
    let cancelled = false;
    let visible = false;
    let updateVisibility;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateVisibility?.();
    });
    observer.observe(container);

    import('three').then((THREE) => {
      if (cancelled) return;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.set(0, 0, 7.6);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      container.append(renderer.domElement);

      const geometry = new THREE.TorusKnotGeometry(1.16, 0.28, 160, 24, 2, 3);
      const material = new THREE.MeshStandardMaterial({ color: 0x427af3, metalness: 0.38, roughness: 0.26 });
      const knot = new THREE.Mesh(geometry, material);
      knot.rotation.set(0.33, -0.45, -0.2);
      scene.add(knot, new THREE.HemisphereLight(0xc5d8ff, 0x131b46, 2.4));

      const key = new THREE.DirectionalLight(0xcce8ff, 3.4);
      key.position.set(-3, 5, 4);
      const rim = new THREE.DirectionalLight(0x6286ff, 4.7);
      rim.position.set(3, -0.8, -2);
      const fill = new THREE.PointLight(0x896dff, 19, 9, 2);
      fill.position.set(0, -2, 3);
      scene.add(key, rim, fill);

      const pointer = { x: 0, y: 0 };
      let frame = 0;
      let angle = -0.45;
      let lastTime = null;

      const render = () => renderer.render(scene, camera);
      const resize = () => {
        const { clientWidth, clientHeight } = container;
        if (!clientWidth || !clientHeight) return;
        camera.aspect = clientWidth / clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(clientWidth, clientHeight);
        render();
      };
      const animate = (time) => {
        const delta = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, 0.05);
        lastTime = time;
        angle += delta * 0.24;
        knot.rotation.y = angle + pointer.x * 0.24;
        knot.rotation.x += (0.33 + pointer.y * 0.26 - knot.rotation.x) * 0.04;
        fill.position.x = Math.cos(angle) * 2.4;
        key.position.x = -3 + pointer.x * 3;
        render();
        frame = requestAnimationFrame(animate);
      };
      const move = (event) => {
        const rect = container.getBoundingClientRect();
        pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
        pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
      };
      const resetPointer = () => { pointer.x = 0; pointer.y = 0; };

      updateVisibility = () => {
        const shouldPlay = visible && !document.hidden && !motion.matches;
        if (shouldPlay && !frame) frame = requestAnimationFrame(animate);
        if (!shouldPlay && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
          lastTime = null;
        }
      };

      const sizeObserver = new ResizeObserver(resize);
      sizeObserver.observe(container);
      container.addEventListener('pointermove', move);
      container.addEventListener('pointerleave', resetPointer);
      document.addEventListener('visibilitychange', updateVisibility);
      motion.addEventListener('change', updateVisibility);
      resize();
      updateVisibility();
      setReady(true);

      dispose = () => {
        cancelAnimationFrame(frame);
        sizeObserver.disconnect();
        container.removeEventListener('pointermove', move);
        container.removeEventListener('pointerleave', resetPointer);
        document.removeEventListener('visibilitychange', updateVisibility);
        motion.removeEventListener('change', updateVisibility);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch(() => {});

    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <div className={ready ? 'hero-scene hero-scene--ready' : 'hero-scene'} ref={stage} aria-hidden="true">
      <div className="hero-scene__ring" />
      <div className="hero-scene__fallback"><span /><span /><span /></div>
      <div className="hero-scene__base" />
    </div>
  );
}
