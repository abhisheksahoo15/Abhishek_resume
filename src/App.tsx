import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import CustomCursor from './components/CustomCursor';
import SpaceParticles from './components/SpaceParticles';
import Loader from './components/Loader';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Blogs from './pages/Blogs';
import Books from './pages/Books';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'philosophy' },
  { label: 'Work', id: 'projects' },
  { label: 'Blogs', id: 'blogs' },
  { label: 'Books', id: 'books' },
  { label: 'Community', id: 'gallery' },
  { label: 'Contact', id: 'contact' }
];

export default function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [activePage, setActivePage] = useState('home');

  // Initialize Lenis smooth scroll
  useLenis();

  // Scroll tracking for progress indicator
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Scroll active section observer
  useEffect(() => {
    if (!loadingComplete) return;

    const sections = ['home', 'philosophy', 'projects', 'blogs', 'books', 'gallery', 'contact'];
    const observers = sections.map((sec) => {
      const el = document.getElementById(sec);
      if (!el) return null;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActivePage(sec);
          }
        },
        { threshold: 0.15, rootMargin: '-10% 0px -40% 0px' }
      );

      obs.observe(el);
      return { obs, el };
    });

    return () => {
      observers.forEach((o) => {
        if (o) o.obs.disconnect();
      });
    };
  }, [loadingComplete]);

  // Handle click scroll jump
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-platinum antialiased selection:bg-gold/25 selection:text-white flex flex-col justify-between">
      
      {/* Scroll progress indicator line */}
      {loadingComplete && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-cyan via-gold to-magenta origin-left z-[100]"
          style={{ scaleX: progressScaleX }}
        />
      )}

      {/* 1. Cinematic Loading screen */}
      <AnimatePresence>
        {!loadingComplete && (
          <Loader onComplete={() => setLoadingComplete(true)} />
        )}
      </AnimatePresence>

      {/* 2. Main Portfolio Experience */}
      {loadingComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col min-h-screen w-full overflow-hidden flex-1 justify-between"
        >
          {/* Custom Follower Cursor */}
          <CustomCursor />

          {/* Ambient floating space light particles */}
          <SpaceParticles />


          {/* Sticky Luxury Nav Header */}
          <header className="sticky top-0 z-40 w-full bg-[#030014]/55 backdrop-blur-xl border-b border-purple-500/5 select-none px-4 sm:px-6 md:px-12 py-4 flex flex-wrap items-center justify-between gap-y-3">
            {/* Logo Badge */}
            <button
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-3 text-white group"
              data-cursor="Home"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-gold-dark via-gold to-gold-light p-[1px] group-hover:scale-105 transition-all">
                <img
                  src="/profile.jpeg"
                  alt="Abhishek Sahoo"
                  className="h-full w-full rounded-full object-cover object-top border border-obsidian"
                />
              </div>
              <div className="hidden sm:block leading-tight text-left">
                <span className="block font-display font-medium text-xs tracking-[0.2em] uppercase text-white">Abhishek Sahoo</span>
                <span className="block text-[9px] font-sans tracking-[0.18em] uppercase text-gold-dark">Portfolio</span>
              </div>
            </button>

            {/* Desktop Center Menu links (Pill-shaped Capsule) */}
              <nav className="hidden lg:flex items-center gap-1 px-4 py-1.5 rounded-full border border-purple-500/20 bg-[#0c0a21]/50 backdrop-blur-md shadow-[0_8px_32px_rgba(168,85,247,0.05)] hover:border-purple-500/40 hover:shadow-[0_8px_40px_rgba(168,85,247,0.12)] transition-all duration-500 relative select-none">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavigate(link.id)}
                    className={`relative px-4 py-1.5 text-[8.5px] font-sans tracking-[0.2em] uppercase transition-colors duration-300 z-10 ${
                      isActive ? 'text-white font-semibold' : 'text-warmGray hover:text-white'
                    }`}
                  >
                    <span className="relative z-10">{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="navActivePill"
                        className="absolute inset-0 rounded-full bg-purple-500/10 border border-purple-500/20 z-0"
                        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <nav className="order-last flex w-full gap-2 overflow-x-auto pb-1 lg:hidden">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNavigate(link.id)}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-[9px] font-sans uppercase tracking-[0.18em] transition-colors ${
                      isActive
                        ? 'border-gold/40 bg-gold/10 text-white'
                        : 'border-white/10 bg-white/[0.03] text-warmGray hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Status Trigger */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleNavigate('contact')}
                className="rounded-full border border-gold/20 bg-gold/5 hover:bg-gold/10 hover:border-gold/50 px-4 py-2 text-[8.5px] font-sans font-bold uppercase tracking-[0.2em] text-gold transition-all duration-300"
                data-cursor="Connect Now"
              >
                Connect
              </button>
            </div>
          </header>

          {/* Sequential Page Stacking Layout */}
          <main className="w-full flex-1 relative flex flex-col">
            <Home onNavigate={handleNavigate} />
            <Skills />
            <Projects />
            <Blogs />
            <Books />
            <Gallery />
            <Contact />
          </main>

        </motion.div>
      )}

    </div>
  );
}
