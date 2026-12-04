import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  baseOpacity: number;
  hue: number;
  pulseSpeed: number;
  pulseOffset: number;
}

interface NatureAtmosphereCanvasProps {
  primaryHue?: number;
}

export const NatureAtmosphereCanvas: React.FC<NatureAtmosphereCanvasProps> = ({
  primaryHue = 40,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hueRef = useRef(primaryHue);

  useEffect(() => {
    hueRef.current = primaryHue;
  }, [primaryHue]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Generate organic amber spores, forest glow particles, and starlight embers
    const particleCount = Math.min(Math.floor((width * height) / 26000), 60);
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.4 + 0.6,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: -Math.random() * 0.45 - 0.15, // gently rise like warm embers in cool mountain air
        opacity: Math.random() * 0.6 + 0.2,
        baseOpacity: Math.random() * 0.5 + 0.2,
        hue: Math.random() > 0.35 ? hueRef.current : 145, // Primary scenic hue and emerald mist
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollVelocity = (currentScrollY - lastScrollY) * 0.05;
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Dampen scroll velocity
      scrollVelocity *= 0.92;

      const activePrimaryHue = hueRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.speedX + Math.sin(time + p.pulseOffset) * 0.2;
        p.y += p.speedY - scrollVelocity;

        // Wrap around canvas edges
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const currentOpacity = p.baseOpacity + Math.sin(time * p.pulseSpeed * 60 + p.pulseOffset) * 0.25;
        const clampedOpacity = Math.max(0.05, Math.min(0.85, currentOpacity));

        // Draw soft ambient glow around particle using HSL
        const targetHue = (i % 3 === 0) ? 145 : activePrimaryHue;
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.5);
        
        gradient.addColorStop(0, `hsla(${targetHue}, 65%, 65%, ${clampedOpacity})`);
        gradient.addColorStop(0.5, `hsla(${targetHue}, 60%, 55%, ${clampedOpacity * 0.3})`);
        gradient.addColorStop(1, `hsla(${targetHue}, 50%, 40%, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Core sharp luminous center
        ctx.fillStyle = `hsla(${targetHue}, 80%, 90%, ${clampedOpacity * 1.15})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] opacity-70 mix-blend-screen"
      style={{ willChange: 'transform' }}
    />
  );
};
