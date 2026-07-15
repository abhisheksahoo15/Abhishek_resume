import { useEffect, useRef } from 'react';

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: number; // 0=purple, 1=cyan, 2=gold
  pulse: number;
  pulseSpeed: number;
}

/**
 * SpaceParticles — ambient floating light orbs that drift across the landing page.
 * These create the "lights in space" atmosphere the user wants.
 * Rendered as a fixed full-viewport canvas behind all content.
 */
export default function SpaceParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationId: number;

    const orbs: Orb[] = [];
    const orbCount = 35;

    const COLORS = [
      // Purple glow
      (a: number) => `rgba(168, 85, 247, ${a})`,
      // Cyan glow
      (a: number) => `rgba(6, 182, 212, ${a})`,
      // Gold glow
      (a: number) => `rgba(197, 168, 128, ${a})`,
    ];

    for (let i = 0; i < orbCount; i++) {
      orbs.push({
        x: Math.random() * width,
        y: Math.random() * height * 3, // span across entire scrollable page
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.1,
        radius: Math.random() * 60 + 20,
        alpha: Math.random() * 0.06 + 0.02,
        hue: Math.floor(Math.random() * 3),
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.003 + Math.random() * 0.008
      });
    }

    // Small bright dots for sparkle
    interface SparkDot {
      x: number;
      y: number;
      size: number;
      alpha: number;
      twinkle: number;
      twinkleDir: number;
    }
    const sparkles: SparkDot[] = [];
    for (let i = 0; i < 60; i++) {
      sparkles.push({
        x: Math.random() * width,
        y: Math.random() * height * 3,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.5 + 0.2,
        twinkle: Math.random() * Math.PI * 2,
        twinkleDir: 0.01 + Math.random() * 0.03
      });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const scrollY = window.scrollY || 0;

      // Draw soft orb glows
      orbs.forEach(orb => {
        orb.x += orb.vx;
        orb.y += orb.vy;
        orb.pulse += orb.pulseSpeed;

        // Wrap around
        if (orb.x < -orb.radius * 2) orb.x = width + orb.radius;
        if (orb.x > width + orb.radius * 2) orb.x = -orb.radius;

        // Parallax: orbs at different depths move at different rates relative to scroll
        const parallaxY = orb.y - scrollY * (0.03 + orb.alpha * 2);
        
        // Only draw if in viewport
        if (parallaxY > -orb.radius * 3 && parallaxY < height + orb.radius * 3) {
          const pulseAlpha = orb.alpha * (0.6 + Math.sin(orb.pulse) * 0.4);
          
          const gradient = ctx.createRadialGradient(
            orb.x, parallaxY, 0,
            orb.x, parallaxY, orb.radius
          );
          gradient.addColorStop(0, COLORS[orb.hue](pulseAlpha));
          gradient.addColorStop(1, 'transparent');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(orb.x, parallaxY, orb.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Draw sparkle dots
      sparkles.forEach(s => {
        s.twinkle += s.twinkleDir;
        if (s.twinkle > Math.PI * 2) s.twinkle -= Math.PI * 2;

        const parallaxY = s.y - scrollY * 0.08;

        if (parallaxY > -10 && parallaxY < height + 10) {
          const twinkleAlpha = s.alpha * (0.3 + Math.sin(s.twinkle) * 0.7);

          ctx.fillStyle = `rgba(255, 255, 255, ${twinkleAlpha})`;
          ctx.beginPath();
          ctx.arc(s.x, parallaxY, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
