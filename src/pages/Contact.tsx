import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowUpRight, Check, Compass, Clock } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Contact() {
  const globeCanvasRef = useRef<HTMLCanvasElement>(null);
  const [timeStr, setTimeStr] = useState('');

  // Letter form states
  const [name, setName] = useState('');
  const [intent, setIntent] = useState('collaboration');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  // 3D Canvas Spinning Wireframe Golden Globe
  useEffect(() => {
    const canvas = globeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = 280);
    let height = (canvas.height = 280);
    let animationFrameId: number;

    const radius = 90;
    let angleY = 0.004;
    let angleX = 0.0005;

    // Generate coordinates of dots
    const points: { x: number; y: number; z: number }[] = [];
    const latBands = 9;
    const lonBands = 13;

    for (let lat = 0; lat <= latBands; lat++) {
      const theta = (lat * Math.PI) / latBands;
      const sinTheta = Math.sin(theta);
      const cosTheta = Math.cos(theta);

      for (let lon = 0; lon <= lonBands; lon++) {
        const phi = (lon * 2 * Math.PI) / lonBands;
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        const x = radius * sinTheta * cosPhi;
        const y = radius * cosTheta;
        const z = radius * sinTheta * sinPhi;

        points.push({ x, y, z });
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const fov = 350;

      // Draw thin bounding golden circle glow
      ctx.strokeStyle = 'rgba(197, 168, 128, 0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Rotate & project points
      const projected = points.map((p) => {
        // Rotate around Y
        let x1 = p.x * Math.cos(angleY) - p.z * Math.sin(angleY);
        let z1 = p.x * Math.sin(angleY) + p.z * Math.cos(angleY);

        // Rotate around X
        let y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = p.y * Math.sin(angleX) + z1 * Math.cos(angleX);

        p.x = x1;
        p.y = y2;
        p.z = z1;

        const scale = fov / (fov + z2);
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          z: z2,
          scale
        };
      });

      // Draw connections
      ctx.strokeStyle = 'rgba(197, 168, 128, 0.03)';
      ctx.lineWidth = 0.5;

      for (let lat = 0; lat < latBands; lat++) {
        for (let lon = 0; lon < lonBands; lon++) {
          const p1Idx = lat * (lonBands + 1) + lon;
          const p2Idx = p1Idx + 1;
          const p3Idx = (lat + 1) * (lonBands + 1) + lon;

          const p1 = projected[p1Idx];
          const p2 = projected[p2Idx];
          const p3 = projected[p3Idx];

          if (p1.z < 0 && p2.z < 0) {
            ctx.strokeStyle = 'rgba(197, 168, 128, 0.08)';
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }

          if (p1.z < 0 && p3.z < 0) {
            ctx.strokeStyle = 'rgba(229, 213, 192, 0.06)';
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      projected.forEach((p) => {
        if (p.z < 0) {
          const depthAlpha = Math.max(0.1, 1 - (p.z + radius) / (2 * radius));
          ctx.fillStyle = `rgba(197, 168, 128, ${depthAlpha * 0.5})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8 * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Bhubaneswar local time updater
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      const istTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true
      }).format(date);
      setTimeStr(istTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Submit letter
  const handleLetterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "YOUR_WEB3FORMS_ACCESS_KEY", // REPLACE WITH YOUR KEY
          name: name,
          email: email,
          intent: intent,
          message: note || "No additional note provided.",
          subject: `New Portfolio Contact from ${name}`
        }),
      });

      if (response.ok) {
        setIsSubmitSuccess(true);
        setName('');
        setEmail('');
        setNote('');
        setTimeout(() => setIsSubmitSuccess(false), 5000);
      } else {
        console.error("Form submission failed");
        alert("Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <section id="contact" className="relative min-h-screen pt-32 px-8 md:px-16 overflow-hidden bg-obsidian flex flex-col justify-between select-none">
      <div className="absolute inset-0 grid-bg opacity-[0.01] pointer-events-none" />

      {/* Decorative spotlights */}
      <div className="ambient-aurora-soft absolute right-[-15%] bottom-[-15%] h-[80%] w-[70%] opacity-20 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10 flex-1">
        
        {/* Section Header */}
        <div className="text-left mb-24">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] uppercase font-sans tracking-[0.35em] text-gold-dark mb-4 block"
          >
            07 &bull; Contact
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-serif text-white leading-tight font-medium"
          >
            Let&apos;s <span className="italic text-gold font-normal">Connect.</span>
          </motion.h2>
        </div>

        {/* Dynamic Letter Form & Globe Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20 text-left">
          
          {/* Left Column: Letter Form (lg:7) */}
          <div className="lg:col-span-7 rounded-3xl border border-gold/15 p-8 md:p-12 bg-black/45 relative overflow-hidden group">
            <div className="absolute inset-0 noise-overlay opacity-10" />

            <form onSubmit={handleLetterSubmit} className="relative z-10 space-y-10 text-platinum">
              
              <div className="font-serif italic text-lg leading-relaxed font-light tracking-wide space-y-8">
                <div>
                  Dear Abhishek,
                </div>

                <div className="leading-loose flex flex-wrap items-baseline gap-x-2 gap-y-3">
                  <span>My name is</span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="your name"
                    className="border-b border-gold/30 focus:border-gold bg-transparent outline-none py-0.5 px-1 font-sans text-sm placeholder-gold/35 min-w-[200px] text-white transition-colors"
                  />
                  <span>and I want to connect regarding</span>
                  <select
                    name="intent"
                    value={intent}
                    onChange={(e) => setIntent(e.target.value)}
                    className="border-b border-gold/30 focus:border-gold bg-obsidian outline-none py-0.5 px-1 font-sans text-sm text-gold-light cursor-pointer select-none transition-colors"
                  >
                    <option value="collaboration">a collaboration</option>
                    <option value="consultancy">guidance or consulting</option>
                    <option value="project">a project or idea</option>
                    <option value="hello">just saying hello</option>
                  </select>
                  <span>.</span>
                </div>

                <div className="leading-loose flex flex-wrap items-baseline gap-x-2 gap-y-3">
                  <span>You can reach me at</span>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="your email address"
                    className="border-b border-gold/30 focus:border-gold bg-transparent outline-none py-0.5 px-1 font-sans text-sm placeholder-gold/35 min-w-[240px] text-white transition-colors"
                  />
                  <span>to continue this conversation.</span>
                </div>

                <div className="space-y-3 pt-2">
                  <span className="block text-sm font-sans uppercase font-bold tracking-widest text-gold-dark">A short note:</span>
                  <textarea
                    name="message"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Write a brief overview of what you have in mind..."
                    className="w-full h-24 border-b border-gold/30 focus:border-gold bg-transparent outline-none py-1.5 px-2 font-sans text-sm placeholder-gold/35 text-white transition-colors resize-none"
                  />
                  <input type="hidden" name="_subject" value={`New Portfolio Contact from ${name || 'Visitor'}`} />
                  <input type="hidden" name="_captcha" value="true" />
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 flex items-center justify-between">
                <span className="text-[10px] font-sans text-gold/50 tracking-wider uppercase">Sincerely, yourself.</span>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-full bg-gold hover:bg-gold-light text-obsidian px-8 py-3.5 text-xs font-sans font-bold uppercase tracking-[0.25em] flex items-center gap-2.5 transition-all shadow-[0_4px_15px_rgba(197,168,128,0.15)] hover:scale-105"
                  data-cursor="Send Message"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>

            </form>

            {/* Success message */}
            <AnimatePresence>
              {isSubmitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#09090B] flex flex-col items-center justify-center text-center p-8 z-20 space-y-4"
                >
                  <div className="h-12 w-12 rounded-full border border-gold/30 flex items-center justify-center text-gold mb-2">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif italic text-2xl text-white">Message Sent</h3>
                  <p className="text-warmGray text-xs max-w-sm leading-relaxed font-sans font-light">
                    Thank you for reaching out. Abhishek will respond as soon as possible.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Right Column: Globe & Visual Socials (lg:5) */}
          <div className="lg:col-span-5 flex flex-col justify-between items-center space-y-12">
            
            {/* 3D Globe Visual */}
            <div className="relative border border-gold/5 rounded-3xl bg-black/25 p-8 flex justify-center items-center overflow-hidden w-full max-w-[340px]">
              <div className="absolute inset-0 noise-overlay opacity-15" />
              <canvas ref={globeCanvasRef} className="block select-none pointer-events-none" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Compass className="h-6 w-6 text-gold/15 animate-spin-slow" />
              </div>
            </div>

            {/* Premium Social list */}
            <div className="w-full max-w-[340px] space-y-4 text-left">
              <span className="text-[10px] font-sans text-gold-dark font-bold tracking-[0.35em] uppercase block mb-3 text-center">NETWORK NODES</span>
              
              <a
                href="https://linkedin.com/in/abhisheksahoo"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-gold/10 bg-black/35 px-6 py-4.5 text-xs text-platinum hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                data-cursor="Connect LinkedIn"
              >
                <div className="flex items-center gap-3">
                  <FaLinkedin className="h-4.5 w-4.5 text-gold" />
                  <span className="font-sans font-light tracking-wide">LinkedIn</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-gold/40" />
              </a>

              <a
                href="https://github.com/abhisheksahoo"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-gold/10 bg-black/35 px-6 py-4.5 text-xs text-platinum hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                data-cursor="Check GitHub"
              >
                <div className="flex items-center gap-3">
                  <FaGithub className="h-4.5 w-4.5 text-platinum" />
                  <span className="font-sans font-light tracking-wide">GitHub</span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-gold/40" />
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* PROFESSIONAL EDITORIAL FOOTER */}
      <footer className="w-full border-t border-gold/10 pt-20 pb-10 mt-20 select-none text-[11px] font-sans text-warmGray/60 relative z-10 bg-[#0e0512]">
        <div className="mx-auto w-full max-w-6xl px-4">
          
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gold/5 text-left">
            
            {/* Column 1: Philosophy (lg:5) */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[9px] font-sans font-bold text-gold tracking-[0.25em] uppercase block">PORTFOLIO NOTE</span>
              <h3 className="text-xl font-serif text-white font-medium italic">Built with discipline and clarity.</h3>
              <p className="text-warmGray text-xs leading-relaxed font-light font-sans">
                A personal portfolio for work, writing, books, community contributions, and the journey of becoming better through consistent effort.
              </p>
            </div>

            {/* Column 2: Navigation Nodes (lg:4) */}
            <div className="lg:col-span-4 space-y-4">
              <span className="text-[9px] font-sans font-bold text-magenta tracking-[0.25em] uppercase block">SITE MAP</span>
              <ul className="space-y-2 text-xs font-light text-warmGray font-sans">
                <li>
                  <a href="#home" className="hover:text-gold transition-colors">Home</a>
                </li>
                <li>
                  <a href="#philosophy" className="hover:text-gold transition-colors">About</a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-gold transition-colors">Work</a>
                </li>
                <li>
                  <a href="#blogs" className="hover:text-gold transition-colors">Blogs</a>
                </li>
                <li>
                  <a href="#books" className="hover:text-gold transition-colors">Books</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Clocks & latency indicators (lg:3) */}
            <div className="lg:col-span-3 space-y-4">
              <span className="text-[9px] font-sans font-bold text-gold tracking-[0.25em] uppercase block">LOCATIONS</span>
              
              <div className="space-y-3 font-sans">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold/5 border border-gold/15 text-gold">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-gold-dark font-medium leading-none">Bhubaneswar, IST</p>
                    <p className="font-mono text-xs text-white font-bold mt-1">{timeStr}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan/5 border border-cyan/15 text-cyan">
                    <Compass className="h-4 w-4 animate-spin-slow" />
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest text-cyan font-medium leading-none">BENGALURU GATEWAY</p>
                    <p className="font-mono text-xs text-white font-bold mt-1">CIT Campus Journey</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Running Ticker Marquee block */}
          <div className="w-full border-b border-gold/5 py-4 overflow-hidden select-none">
            <div className="animate-marquee whitespace-nowrap text-[12px] font-serif italic text-gold-dark/60 uppercase flex gap-12 font-medium">
              <span>ABHISHEK SAHOO // WORK // BLOGS // BOOKS // COMMUNITY // CONTACT OPEN //</span>
              <span>ABHISHEK SAHOO // WORK // BLOGS // BOOKS // COMMUNITY // CONTACT OPEN //</span>
            </div>
          </div>

          {/* Bottom Copyright bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] tracking-widest uppercase">
            <span>&copy; {new Date().getFullYear()} ABHISHEK SAHOO. ALL RIGHTS RESERVED.</span>
            
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/10 hover:border-gold/40 text-gold bg-transparent transition-all duration-300 hover:scale-105 my-4 sm:my-0"
              data-cursor="Scroll To Top"
            >
              <ArrowUpRight className="h-4 w-4 rotate-[315deg] animate-pulse" />
            </button>
            
            <span className="opacity-80">DESIGNED AND BUILT AS A PERSONAL FLAGSHIP PORTFOLIO</span>
          </div>

        </div>
      </footer>

    </section>
  );
}
