import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

// Web Audio API Procedural Ambient Soundscape
// Generates warm, slow piano-like drone chords and breathing ocean waves
class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private chordTimers: number[] = [];
  private oscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
  private isPlaying = false;
  private currentChordIdx = 0;

  // Chord Progressions (luxurious, emotional chord pads)
  // Cmaj9 (C, G, D, E, B) -> Am9 (A, E, C, G, B) -> Fmaj9 (F, C, G, A, E) -> G6/9 (G, D, A, B, E)
  private chords = [
    [65.41, 196.00, 293.66, 329.63, 493.88], // Cmaj9
    [55.00, 164.81, 261.63, 392.00, 493.88], // Am9
    [87.31, 130.81, 196.00, 220.00, 329.63], // Fmaj9
    [98.00, 146.83, 220.00, 246.94, 329.63]  // G6/9
  ];

  start() {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 2.0); // very soft master volume
      this.masterGain.connect(this.ctx.destination);

      // --- Wave Generator (Procedural White Noise + LFO Filter) ---
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      this.noiseFilter = this.ctx.createBiquadFilter();
      this.noiseFilter.type = 'lowpass';
      this.noiseFilter.frequency.value = 350;
      this.noiseFilter.Q.value = 1.2;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.value = 0.05; // very soft rush of waves

      whiteNoise.connect(this.noiseFilter);
      this.noiseFilter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      whiteNoise.start();

      // Waves LFO (Frequency sweeps back and forth over 12 seconds)
      const wavesLfo = this.ctx.createOscillator();
      const wavesLfoGain = this.ctx.createGain();
      wavesLfo.frequency.value = 0.08; // slow breathing rate
      wavesLfoGain.gain.value = 220; // range of filter sweep
      wavesLfo.connect(wavesLfoGain);
      wavesLfoGain.connect(this.noiseFilter.frequency);
      wavesLfo.start();

      // --- Chord Drone Generator ---
      this.isPlaying = true;
      this.playNextChord();

    } catch (e) {
      console.warn("Audio Context initialization failed:", e);
    }
  }

  private playNextChord() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const notes = this.chords[this.currentChordIdx];

    // Fade out previous oscillators if any
    const oldOscillators = [...this.oscillators];
    this.oscillators = [];
    oldOscillators.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.linearRampToValueAtTime(0, now + 3.0); // smooth 3s fade out
        setTimeout(() => {
          try { osc.stop(); } catch (e) {}
        }, 3200);
      } catch (e) {}
    });

    // Spawn new oscillators for current chord
    notes.forEach((freq) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Triangle waves produce a warm, glass-like Rhodes piano tone
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // subtle detune to create acoustic rich width
      osc.detune.value = (Math.random() - 0.5) * 8;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 3.0); // slow warm attack

      const lpFilter = this.ctx.createBiquadFilter();
      lpFilter.type = 'lowpass';
      lpFilter.frequency.value = 500;

      osc.connect(lpFilter);
      lpFilter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      this.oscillators.push({ osc, gain });
    });

    // Schedule next chord change in 7 seconds
    this.currentChordIdx = (this.currentChordIdx + 1) % this.chords.length;
    const timer = window.setTimeout(() => this.playNextChord(), 7500);
    this.chordTimers.push(timer);
  }

  stop() {
    this.isPlaying = false;
    this.chordTimers.forEach(clearTimeout);
    this.chordTimers = [];

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + 1.5); // smooth fade out

      setTimeout(() => {
        this.oscillators.forEach(({ osc }) => {
          try { osc.stop(); } catch (e) {}
        });
        this.oscillators = [];
        try { this.ctx?.close(); } catch (e) {}
        this.ctx = null;
      }, 1600);
    }
  }
}

export default function Home({ onNavigate }: { onNavigate: (sec: string) => void }) {
  const [soundscape] = useState(() => new AmbientSoundscape());
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const gridCanvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, rawX: 0, rawY: 0 });

  // Handle ambient audio toggle
  const toggleAudio = () => {
    if (isAudioPlaying) {
      soundscape.stop();
      setIsAudioPlaying(false);
    } else {
      soundscape.start();
      setIsAudioPlaying(true);
    }
  };

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      mouseRef.current.rawX = event.clientX;
      mouseRef.current.rawY = event.clientY;
    };

    const canvas = gridCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    let frame = 0;
    let raf = 0;

    const resize = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const animate = () => {
      if (!canvas || !ctx) return;
      frame += 1;
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.045;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.045;

      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.45;

      const spacing = 74;
      const offsetX = (mouseRef.current.x * 18 + frame * 0.05) % spacing;
      const offsetY = (mouseRef.current.y * 18 + frame * 0.035) % spacing;

      for (let x = -spacing; x < width + spacing; x += spacing) {
        const alpha = 0.035 + Math.sin(frame * 0.01 + x * 0.01) * 0.014;
        ctx.strokeStyle = `rgba(39, 217, 245, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(x + offsetX, 0);
        ctx.lineTo(x + offsetX, height);
        ctx.stroke();
      }

      for (let y = -spacing; y < height + spacing; y += spacing) {
        const alpha = 0.028 + Math.cos(frame * 0.012 + y * 0.01) * 0.012;
        ctx.strokeStyle = `rgba(212, 175, 107, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, y + offsetY);
        ctx.lineTo(width, y + offsetY);
        ctx.stroke();
      }

      raf = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      soundscape.stop();
    };
  }, [soundscape]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-obsidian px-5 sm:px-8 md:px-16 pt-24 pb-16 md:pt-28 select-none">
      <canvas ref={gridCanvasRef} className="absolute inset-0 block h-full w-full pointer-events-none z-0 opacity-70" />
      <div className="ambient-aurora-magenta absolute left-[-18%] top-[-15%] h-[80%] w-[72%] opacity-35 pointer-events-none" />
      <div className="ambient-aurora-cyan absolute right-[-14%] bottom-[-18%] h-[82%] w-[72%] opacity-30 pointer-events-none" />
      <div className="absolute right-[18%] top-[14%] h-96 w-96 rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 noise-overlay opacity-25 pointer-events-none" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-7xl flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 w-full max-w-3xl text-left"
        >
          <div className="mb-8 flex items-center gap-3 text-[10px] font-sans uppercase tracking-[0.38em] text-gold">
            <Sparkles className="h-4 w-4 text-magenta animate-pulse" />
            <span>Portfolio // Work // Writing // Community</span>
          </div>

          <div className="relative isolate">
            <motion.img
              src="/hero-cutout.png"
              alt="Abhishek Sahoo"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 0.88, y: 0, scale: 1 }}
              transition={{ delay: 0.15, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 82%, rgba(0,0,0,0.72) 90%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 0%, black 82%, rgba(0,0,0,0.72) 90%, transparent 100%)',
              }}
              className="pointer-events-none absolute left-[56%] top-[-5.2rem] z-0 hidden h-[560px] max-w-none -translate-x-1/2 object-contain opacity-92 drop-shadow-[0_52px_110px_rgba(0,0,0,0.82)] md:block lg:left-[66%] lg:h-[670px] xl:left-[70%] xl:h-[735px]"
            />
            <div className="absolute left-[56%] top-12 z-[-1] hidden h-[30rem] w-[24rem] -translate-x-1/2 rounded-full bg-black/55 blur-[72px] md:block lg:left-[66%] xl:left-[70%]" />
            <div className="absolute left-[52%] top-[-1rem] z-[-1] hidden h-[31rem] w-[31rem] -translate-x-1/2 rounded-full bg-cyan/20 blur-[105px] md:block lg:left-[62%] xl:left-[66%]" />
            <div className="absolute left-[64%] top-24 z-[-1] hidden h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-magenta/18 blur-[110px] md:block lg:left-[72%] xl:left-[76%]" />
            <div className="absolute left-[60%] top-8 z-[-1] hidden h-[25rem] w-[18rem] -translate-x-1/2 rotate-12 rounded-full bg-gold/16 blur-[72px] md:block lg:left-[68%] xl:left-[72%]" />
            <div className="absolute left-[58%] top-[23.5rem] z-[-1] hidden h-24 w-[30rem] -translate-x-1/2 rounded-full bg-black/55 blur-[55px] md:block lg:left-[68%] lg:top-[27rem] xl:left-[72%] xl:top-[30rem]" />

            <h1 className="relative z-10 font-display text-[4.4rem] sm:text-7xl md:text-8xl xl:text-[8.6rem] font-light leading-[0.9] tracking-[0.04em] uppercase text-white drop-shadow-[0_18px_45px_rgba(0,0,0,0.55)]">
              <span className="block">Abhishek</span>
              <span className="block bg-gradient-to-r from-cyan via-gold to-magenta bg-clip-text text-transparent normal-case tracking-normal">Sahoo.</span>
            </h1>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.8 }}
            className="mt-8 max-w-xl font-serif text-xl md:text-2xl italic font-light leading-relaxed text-platinum/90"
          >
            Builder of disciplined work, honest words, and quiet impact.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.8 }}
            className="mt-6 max-w-xl text-sm md:text-base leading-relaxed text-warmGray font-light font-sans"
          >
            I am not chasing noise. I am chasing the version of myself that keeps promises, serves people, writes from the heart, and builds work that still feels meaningful when the lights are off.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <button
              onClick={() => onNavigate('projects')}
              className="glow-interact rounded-full bg-gradient-to-r from-cyan to-magenta px-8 py-4 text-xs font-sans font-bold uppercase tracking-[0.2em] text-white shadow-[0_4px_25px_rgba(168,85,247,0.18)]"
              data-cursor="My Work"
            >
              My Work
            </button>
            <button
              onClick={() => onNavigate('blogs')}
              className="glow-interact rounded-full border border-gold/20 bg-gold/5 px-8 py-4 text-xs font-sans font-bold uppercase tracking-[0.2em] text-gold hover:border-gold/50 hover:bg-gold/10"
              data-cursor="My Thoughts"
            >
              My Thoughts
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleAudio}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/15 text-gold transition hover:border-gold/40 hover:bg-gold/10"
                data-cursor={isAudioPlaying ? 'Mute Sound' : 'Ambient Sound'}
                aria-label="Toggle ambient audio"
              >
                {isAudioPlaying ? <VolumeX className="h-4 w-4 text-magenta" /> : <Volume2 className="h-4 w-4 text-cyan" />}
              </button>
              <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-gold-dark">
                {isAudioPlaying ? 'Sound on' : 'Quiet mode'}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href="https://linkedin.com/in/abhisheksahoo" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-magenta/20 bg-magenta/5 px-3.5 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.15em] text-white transition hover:border-magenta/40 hover:bg-magenta/10" data-cursor="LinkedIn">
              <FaLinkedinIn className="h-3.5 w-3.5 text-magenta" />
              LinkedIn
            </a>
            <a href="https://github.com/abhisheksahoo" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/5 px-3.5 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.15em] text-white transition hover:border-cyan/40 hover:bg-cyan/10" data-cursor="GitHub">
              <FaGithub className="h-3.5 w-3.5 text-cyan" />
              GitHub
            </a>
            <button onClick={() => onNavigate('contact')} className="flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-3.5 py-1.5 text-[8.5px] font-bold uppercase tracking-[0.15em] text-white transition hover:border-gold/40 hover:bg-gold/10" data-cursor="Contact">
              <Mail className="h-3.5 w-3.5 text-gold" />
              Contact
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex min-h-[430px] items-center justify-center md:hidden"
        >
          <img src="/hero-cutout.png" alt="Abhishek Sahoo" className="h-[430px] max-w-none object-contain drop-shadow-[0_35px_80px_rgba(0,0,0,0.7)]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 26, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.42, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-24 right-0 z-20 hidden max-w-sm xl:block"
        >
          <div className="mb-5 text-[10px] font-sans uppercase tracking-[0.42em] text-platinum/45">- Introduction</div>
          <h2 className="max-w-sm font-sans text-2xl md:text-3xl font-semibold leading-tight text-white">
            A restless heart, a steady hand, and a promise to keep becoming better.
          </h2>
          <p className="mt-7 max-w-sm text-sm leading-relaxed text-warmGray">
            My work is my proof. My writing is my inner voice. My community is the reason the journey should matter beyond me.
          </p>
          <button onClick={() => onNavigate('philosophy')} className="group mt-8 inline-flex items-center gap-5 text-sm font-bold text-gold underline decoration-gold/60 underline-offset-4 transition hover:text-gold-light" data-cursor="My Story">
            <span>My story</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      <button
        onClick={() => onNavigate('philosophy')}
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-sans font-bold uppercase tracking-[0.3em] text-gold/70 transition hover:text-gold md:flex"
        data-cursor="Scroll"
      >
        <span>Explore</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}