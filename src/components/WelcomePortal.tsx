import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

// Web Audio API Procedural Synthesizer for ambient futuristic atmosphere
class AmbientSynth {
  private ctx: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isPlaying = false;

  start() {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.filterNode = this.ctx.createBiquadFilter();

      // Warm lowpass filter
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 380;

      // Soft gain fade-in (attack)
      this.gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
      this.gainNode.gain.linearRampToValueAtTime(0.06, this.ctx.currentTime + 3.0);

      this.filterNode.connect(this.gainNode);
      this.gainNode.connect(this.ctx.destination);

      // Warm drone chord: C2 (65.41Hz), G2 (98.00Hz), C3 (130.81Hz), E3 (164.81Hz)
      const freqs = [65.41, 98.00, 130.81, 164.81];
      freqs.forEach(freq => {
        if (!this.ctx || !this.filterNode) return;
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.value = freq;
        osc.detune.value = (Math.random() - 0.5) * 12; // warm detuning
        
        oscGain.gain.value = 0.2;
        
        osc.connect(oscGain);
        oscGain.connect(this.filterNode);
        
        osc.start();
        this.oscillators.push(osc);
      });

      // LFO modulation to filter frequency for breathing effect
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.08; // slow cycles
      lfoGain.gain.value = 80;
      
      lfo.connect(lfoGain);
      lfoGain.connect(this.filterNode.frequency);
      lfo.start();
      this.oscillators.push(lfo);

      this.isPlaying = true;
    } catch (e) {
      console.warn("Audio Context failed:", e);
    }
  }

  stop() {
    if (!this.isPlaying) return;
    if (this.gainNode && this.ctx) {
      const now = this.ctx.currentTime;
      this.gainNode.gain.cancelScheduledValues(now);
      this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, now);
      this.gainNode.gain.linearRampToValueAtTime(0, now + 1.2); // smooth release

      setTimeout(() => {
        this.oscillators.forEach(osc => {
          try { osc.stop(); } catch (e) {}
        });
        this.oscillators = [];
        try { this.ctx?.close(); } catch (e) {}
        this.ctx = null;
        this.isPlaying = false;
      }, 1300);
    }
  }
}

interface WelcomePortalProps {
  onEnter: () => void;
}

export default function WelcomePortal({ onEnter }: WelcomePortalProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [synth] = useState(() => new AmbientSynth());
  const [portalOpened, setPortalOpened] = useState(false);
  const [rippleActive, setRippleActive] = useState(false);
  const [ripplePos, setRipplePos] = useState({ x: 0, y: 0 });

  const btnRef = useRef<HTMLButtonElement>(null);
  const [btnCoords, setBtnCoords] = useState({ x: 0, y: 0 });

  // Handle music toggle
  const toggleMute = () => {
    if (isMuted) {
      synth.start();
      setIsMuted(false);
    } else {
      synth.stop();
      setIsMuted(true);
    }
  };

  // Clean up synth on destroy
  useEffect(() => {
    return () => {
      synth.stop();
    };
  }, [synth]);

  // Magnetic button hover logic
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    // Move up to 18 pixels
    setBtnCoords({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setBtnCoords({ x: 0, y: 0 });
  };

  // Portal trigger
  const handleEnterClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (portalOpened) return;
    
    // Position of ripple
    setRipplePos({ x: e.clientX, y: e.clientY });
    setRippleActive(true);
    
    // Start ambient synth if not already playing, just for immediate immersion
    synth.start();
    
    setTimeout(() => {
      setPortalOpened(true);
      synth.stop();
      setTimeout(() => {
        onEnter();
      }, 1000);
    }, 600);
  };

  return (
    <div className="relative flex h-screen w-screen items-center justify-center bg-darkBg overflow-hidden select-none">
      {/* Background Gradients */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="ambient-aurora-purple absolute -left-[20%] -top-[20%] h-[80%] w-[80%] opacity-40 animate-pulse-glow" />
      <div className="ambient-aurora-blue absolute -bottom-[20%] -right-[20%] h-[80%] w-[80%] opacity-40 animate-pulse-glow" style={{ animationDelay: '-3s' }} />

      {/* Floating particles */}
      <div className="absolute inset-0 noise-overlay opacity-40" />

      {/* Floating audio control */}
      <div className="absolute right-8 top-8 z-30">
        <button
          onClick={toggleMute}
          className="flex h-12 w-12 items-center justify-center rounded-full glass-panel border border-white/10 text-white/70 hover:text-white transition-colors duration-300 hover:scale-105"
          data-cursor="Sound"
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5 text-cyan-400" />}
        </button>
      </div>

      {/* Interactive Main Portal Card */}
      <AnimatePresence>
        {!portalOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)', transition: { duration: 0.8 } }}
            className="z-10 flex max-w-lg flex-col items-center px-8 text-center"
          >
            {/* Logo Badge */}
            <motion.div 
              initial={{ rotate: -15, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px] shadow-[0_0_20px_rgba(168,85,247,0.3)]"
            >
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#090b1e] font-sans font-black text-xl text-white">
                AS
              </div>
            </motion.div>

            {/* Headline */}
            <h1 className="mb-4 font-sans text-4xl font-extrabold tracking-tight md:text-5xl">
              <span className="gradient-text-purple-blue">Abhishek Sahoo</span>
            </h1>
            <p className="mb-10 text-sm font-light leading-relaxed tracking-wider text-slate-400 uppercase">
              Artificial Intelligence &bull; Products &bull; Experience
            </p>

            {/* Glassmorphic Description */}
            <div className="mb-12 rounded-2xl glass-panel p-6 text-sm text-slate-300 leading-relaxed border border-white/5 shadow-2xl">
              "Enter a sandbox of neural networks, advanced simulations, and curated product architectures. Prepare for an immersive digital journey."
            </div>

            {/* Magnetic Button */}
            <motion.button
              ref={btnRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={handleEnterClick}
              animate={{ x: btnCoords.x, y: btnCoords.y }}
              transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.2 }}
              className="group relative flex h-16 w-52 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 font-sans font-bold uppercase tracking-widest text-white shadow-[0_0_30px_rgba(168,85,247,0.4)] overflow-hidden"
              data-cursor="Enter Portal"
            >
              {/* Button inner shine glow */}
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 text-xs">Enter My World</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Ripple effect on portal enter */}
      <AnimatePresence>
        {rippleActive && (
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 50, opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="pointer-events-none fixed z-40 rounded-full bg-gradient-to-tr from-[#050816] via-[#10082c] to-black"
            style={{
              left: ripplePos.x,
              top: ripplePos.y,
              width: 100,
              height: 100,
              transform: 'translate(-50%, -50%)',
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
