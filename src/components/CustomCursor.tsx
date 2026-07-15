import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [hoverText, setHoverText] = useState<string>('');
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // Position of cursor
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring settings for custom lag/inertia
  const springConfig = { damping: 25, stiffness: 220, mass: 0.4 };
  const cursorSpringX = useSpring(cursorX, springConfig);
  const cursorSpringY = useSpring(cursorY, springConfig);

  // Scale, rotation, stretch of cursor
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);
  const [angle, setAngle] = useState(0);

  const prevMouseRef = useRef({ x: 0, y: 0, time: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);

      const { clientX, clientY } = e;
      cursorX.set(clientX);
      cursorY.set(clientY);

      // Velocity calculation for stretching
      const now = performance.now();
      const prev = prevMouseRef.current;
      const dt = now - prev.time;

      if (dt > 12) {
        const dx = clientX - prev.x;
        const dy = clientY - prev.y;
        const speed = Math.sqrt(dx * dx + dy * dy);
        const velocity = speed / dt; // pixels per ms

        // Map velocity to stretch amount (clamp it)
        const stretch = Math.min(velocity * 0.22, 0.7);
        setScaleX(1 + stretch);
        setScaleY(1 - stretch * 0.4);

        // Rotation angle of stretch (in degrees)
        const rad = Math.atan2(dy, dx);
        setAngle(rad * (180 / Math.PI));

        prevMouseRef.current = { x: clientX, y: clientY, time: now };
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Watch for custom cursor tags
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Search for interactive element ancestors
      const interactiveEl = target.closest('[data-cursor]');
      if (interactiveEl) {
        const text = interactiveEl.getAttribute('data-cursor') || '';
        setHoverText(text);
        setIsHovering(true);
      } else {
        setIsHovering(false);
        setHoverText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  // Slowly settle the stretch scale back to normal
  useEffect(() => {
    const interval = setInterval(() => {
      setScaleX((prev) => prev + (1 - prev) * 0.15);
      setScaleY((prev) => prev + (1 - prev) * 0.15);
    }, 16);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Background mouse spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${cursorX.get()}px ${cursorY.get()}px, rgba(217, 70, 239, 0.03) 0%, rgba(6, 182, 212, 0.03) 50%, transparent 80%)`,
        }}
      />

      {/* Main Cursor Ring */}
      <motion.div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-50 flex items-center justify-center rounded-full border bg-transparent mix-blend-screen"
        style={{
          x: cursorSpringX,
          y: cursorSpringY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovering ? 64 : 22,
          height: isHovering ? 64 : 22,
          borderColor: isHovering ? 'rgba(217, 70, 239, 0.7)' : 'rgba(6, 182, 212, 0.35)',
          backgroundColor: isHovering ? 'rgba(6, 182, 212, 0.04)' : 'rgba(0,0,0,0)',
          scale: isClicking ? 0.88 : 1,
          rotate: angle,
          scaleX: isHovering ? 1 : scaleX,
          scaleY: isHovering ? 1 : scaleY,
        }}
        transition={{
          width: { type: 'spring', stiffness: 220, damping: 22 },
          height: { type: 'spring', stiffness: 220, damping: 22 },
          backgroundColor: { duration: 0.15 },
          borderColor: { duration: 0.15 },
        }}
      >
        {isHovering && hoverText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[7px] font-bold tracking-[0.2em] text-white uppercase font-sans drop-shadow-[0_0_3px_rgba(217,70,239,0.4)]"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>

      {/* Inner Dot */}
      {!isHovering && (
        <motion.div
          className="pointer-events-none fixed left-0 top-0 z-50 h-1.5 w-1.5 rounded-full bg-cyan mix-blend-screen"
          style={{
            x: cursorSpringX,
            y: cursorSpringY,
            translateX: '-50%',
            translateY: '-50%',
          }}
        />
      )}
    </>
  );
}
