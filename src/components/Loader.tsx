import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: number; // 0=cyan, 1=magenta, 2=gold
  life: number;
  maxLife: number;
}

const TEXTS = [
  "Every goal begins in silence.",
  "Discipline turns intention into work.",
  "Words, code, and community shape the journey.",
  "Welcome to the portfolio of",
  "Abhishek Sahoo."
];

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [currentTextIdx, setCurrentTextIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showLoader, setShowLoader] = useState(true);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Cinematic text timeline: calm, deliberate pacing
  useEffect(() => {
    const timings = [
      900,
      3600,
      6300,
      9000,
      11700
    ];

    const timers: number[] = [];

    timings.forEach((delay, idx) => {
      const t = window.setTimeout(() => {
        setCurrentTextIdx(idx);
        if (idx === timings.length - 1) {
          window.setTimeout(() => {
            setShowLoader(false);
            onCompleteRef.current();
          }, 2200);
        }
      }, delay);
      timers.push(t);
    });

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, []);

  // Calm ambient particle system with floating light
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Soft depth stars
    const stars: Star[] = [];
    const starCount = 180;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: Math.random() * width,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: 0.005 + Math.random() * 0.015
      });
    }

    // Floating ambient particles (slow drifting orbs)
    const floaters: FloatingParticle[] = [];
    const floaterCount = 32;

    for (let i = 0; i < floaterCount; i++) {
      floaters.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 3 + 1,
        alpha: Math.random() * 0.4 + 0.1,
        hue: Math.floor(Math.random() * 3),
        life: Math.random() * 200,
        maxLife: 200 + Math.random() * 300
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let travelSpeed = 0.18; // start softly for a peaceful reveal
    let frame = 0;

    const render = () => {
      frame++;

      ctx.fillStyle = '#05030b';
      ctx.fillRect(0, 0, width, height);
      travelSpeed = 0.12 + Math.sin(frame * 0.003) * 0.05;

      const cx = width / 2;
      const cy = height / 2;

      // ---- Draw floating ambient particles (soft orbs) ----
      floaters.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life++;

          // Pulse alpha
          const lifeFrac = p.life / p.maxLife;
          const breathe = Math.sin(lifeFrac * Math.PI) * 0.6;
          const finalAlpha = p.alpha * breathe;

          // Respawn when off-screen or expired
          if (p.life >= p.maxLife || p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20) {
            p.x = Math.random() * width;
            p.y = Math.random() * height;
            p.life = 0;
            p.maxLife = 200 + Math.random() * 300;
            p.vx = (Math.random() - 0.5) * 0.3;
            p.vy = (Math.random() - 0.5) * 0.3;
          }

          // Color based on hue index
          let color: string;
          if (p.hue === 0) {
            color = `rgba(6, 182, 212, ${finalAlpha})`; // cyan
          } else if (p.hue === 1) {
            color = `rgba(168, 85, 247, ${finalAlpha})`; // purple
          } else {
            color = `rgba(197, 168, 128, ${finalAlpha})`; // gold
          }

          // Soft glow circle
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          gradient.addColorStop(0, color);
          gradient.addColorStop(1, 'transparent');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
          ctx.fill();

          // Core bright dot
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        });

      // ---- Draw soft depth stars ----
      stars.forEach((star) => {
        star.z -= travelSpeed;

        if (star.z <= 0) {
          star.z = width;
          star.x = (Math.random() - 0.5) * width * 2;
          star.y = (Math.random() - 0.5) * height * 2;
        }

        const k = 300 / star.z;
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        if (px >= 0 && px < width && py >= 0 && py < height) {
          const depthAlpha = (1 - star.z / width);

          star.alpha += star.twinkleSpeed;
          if (star.alpha > 1 || star.alpha < 0.2) {
            star.twinkleSpeed *= -1;
          }

          const finalSize = star.size * k * 0.6;

          // Color: mix cyan, magenta, purple based on position
          let starColor: string;
          if (star.x > 0 && star.y > 0) {
            starColor = `rgba(6, 182, 212, ${star.alpha * depthAlpha})`; // Cyan
          } else if (star.x <= 0 && star.y > 0) {
            starColor = `rgba(168, 85, 247, ${star.alpha * depthAlpha})`; // Purple
          } else if (star.x > 0 && star.y <= 0) {
            starColor = `rgba(217, 70, 239, ${star.alpha * depthAlpha})`; // Magenta
          } else {
            starColor = `rgba(197, 168, 128, ${star.alpha * depthAlpha})`; // Gold
          }

          ctx.fillStyle = starColor;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(finalSize, 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
      });
      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.35);
      centerGlow.addColorStop(0, 'rgba(197, 168, 128, 0.045)');
      centerGlow.addColorStop(0.38, 'rgba(217, 70, 239, 0.018)');
      centerGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, width, height);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05030b] select-none overflow-hidden"
        >
          <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />

          {/* Text Container */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <AnimatePresence mode="wait">
              <motion.h2
                key={currentTextIdx}
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)', scale: 0.96 }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)', scale: 1.02 }}
                transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                className={`tracking-wide text-platinum ${
                  currentTextIdx === TEXTS.length - 1
                    ? 'font-display italic font-medium text-4xl md:text-7xl bg-gradient-to-r from-gold-light via-gold to-platinum bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(197,168,128,0.18)]'
                    : 'font-sans font-light tracking-[0.08em] text-lg md:text-2xl max-w-4xl leading-relaxed'
                }`}
              >
                {TEXTS[currentTextIdx]}
              </motion.h2>
            </AnimatePresence>

            {/* Glowing progress line at the bottom */}
            <div className="absolute -bottom-14 left-1/2 h-[1.5px] w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 13.9, ease: "linear" }}
                className="h-full w-full bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
              />
            </div>

            {/* Pulsing ring behind text */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 0.12, 0], scale: [0.8, 1.35, 1.7] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-gold/15 pointer-events-none"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
