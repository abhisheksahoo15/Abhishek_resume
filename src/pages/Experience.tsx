import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Users } from 'lucide-react';

interface TimelineItem {
  id: number;
  type: 'work' | 'education' | 'leadership';
  title: string;
  organization: string;
  location: string;
  duration: string;
  icon: React.ComponentType<any>;
  color: string;
  bullets: string[];
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 1,
    type: 'education',
    title: 'Master of Computer Applications (MCA)',
    organization: 'Ongoing Post-Graduation',
    location: 'Bhubaneswar, Odisha',
    duration: '2024 - Present',
    icon: GraduationCap,
    color: 'from-purple-500 to-indigo-600',
    bullets: [
      'Focus areas: Deep Learning, Natural Language Processing, Machine Learning models.',
      'Core web engineering with FastAPI, React 19, Python, and SQL.',
      'Active developer leading technical hackathon participation.'
    ]
  },
  {
    id: 2,
    type: 'work',
    title: 'Founder & AI Architect',
    organization: 'GetSetAI Innovations',
    location: 'Remote / Bhubaneswar',
    duration: '2025 - Present',
    icon: Briefcase,
    color: 'from-cyan-500 to-blue-600',
    bullets: [
      'Bootstrapped AI engineering services delivering custom LLM agents and semantic parses.',
      'Architected and deployed backend structures for HireFireAI, accelerating screen loops.',
      'Mentored junior engineers and integrated secure Docker microservices.'
    ]
  },
  {
    id: 3,
    type: 'work',
    title: 'Founder & Analytics Specialist',
    organization: 'Rajtilak Analytics',
    location: 'Bhubaneswar, Odisha',
    duration: '2025 - Present',
    icon: Briefcase,
    color: 'from-orange-500 to-pink-600',
    bullets: [
      'Created sentiment clustering platforms for campaign audits.',
      'Engineered relational database systems handling high-velocity state analytics indices.',
      'Devised spatial opinion maps showing electoral trends with FastAPI server relays.'
    ]
  },
  {
    id: 4,
    type: 'leadership',
    title: 'Student Leadership & Community Lead',
    organization: 'Open Source Initiatives',
    location: 'MCA Department',
    duration: '2024 - Present',
    icon: Users,
    color: 'from-green-500 to-teal-600',
    bullets: [
      'Conducted events, seminars, and local hackathons on generative AI APIs.',
      'Mentored over 500 students in coding practices, Python libraries, and React layout setups.',
      'Contributed to local community welfare and social outreach initiatives.'
    ]
  }
];

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const isEven = index % 2 === 0;
  const Icon = item.icon;

  return (
    <div className={`mb-16 flex flex-col md:flex-row items-center w-full justify-between select-none ${isEven ? 'md:flex-row-reverse' : ''}`}>
      {/* Spacer or Card content depending on layout */}
      <div className="hidden md:block w-[45%]" />

      {/* Circle Icon Indicator */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        className={`z-20 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-950 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] text-white hover:border-cyan-400 hover:scale-110 transition-all duration-300`}
      >
        <Icon className="h-5 w-5" />
      </motion.div>

      {/* Main Glass Card content */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7, type: 'spring', damping: 20 }}
        className="w-full md:w-[45%] mt-6 md:mt-0 p-6 rounded-2xl glass-panel text-left border border-white/5 shadow-xl glass-panel-hover"
      >
        <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-semibold">{item.duration}</span>
        <h3 className="text-xl font-bold font-sans text-white mt-1.5">{item.title}</h3>
        <p className="text-xs text-slate-400 font-light mt-0.5 mb-4">{item.organization} &bull; {item.location}</p>
        
        <ul className="space-y-2.5 text-xs text-slate-300 font-light leading-relaxed">
          {item.bullets.map((bullet, idx) => (
            <li key={idx} className="flex gap-2 items-start">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress to draw the glowing timeline vertical track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" ref={containerRef} className="relative min-h-screen py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.03] pointer-events-none" />

      {/* Neon Orbs */}
      <div className="ambient-aurora-purple absolute left-[-20%] top-[30%] h-[70%] w-[60%] opacity-15 pointer-events-none" />
      <div className="ambient-aurora-blue absolute right-[-20%] bottom-[20%] h-[70%] w-[60%] opacity-15 pointer-events-none" />

      <div className="mx-auto w-full max-w-5xl relative z-10">
        
        {/* Header Heading */}
        <div className="text-left mb-20">
          <motion.span
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-bold tracking-[0.25em] text-cyan-400 font-mono mb-2 block"
          >
            02 &bull; Background
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            Journey <span className="gradient-text-purple-blue">& Timeline</span>
          </motion.h2>
        </div>

        {/* Timeline wrapper container */}
        <div className="relative mt-16 w-full">
          
          {/* Vertical central tracking bar line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 h-full w-[2px] -translate-x-[1px] bg-slate-900 z-10" />
          
          {/* Active glowing central progress line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-6 md:left-1/2 top-4 bottom-4 h-full w-[2px] -translate-x-[1px] bg-gradient-to-b from-purple-500 via-cyan-400 to-blue-500 z-10 origin-top shadow-[0_0_15px_rgba(6,182,212,0.8)]"
          />

          {/* Render Timeline Cards */}
          <div className="w-full relative">
            {TIMELINE_DATA.map((item, idx) => (
              <TimelineCard key={item.id} item={item} index={idx} />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
