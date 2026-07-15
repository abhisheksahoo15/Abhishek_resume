import { motion } from 'framer-motion';
import { ArrowUpRight, Terminal, Shield, BarChart3 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tagline: string;
  role: string;
  techStack: string[];
  link: string;
  icon: React.ReactNode;
  themeColor: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'getsetai',
    title: 'GetSetAI',
    category: 'Founder Build',
    tagline: 'A practical idea shaped with patience.',
    description: 'A hiring workflow I built to make evaluation clearer, faster, and more respectful. The goal is simple: reduce repetitive work so people can spend more attention on judgment, fairness, and conversation.',
    role: 'Founder, Builder, Product Thinker',
    techStack: ['PyTorch', 'FastAPI', 'Docker', 'React'],
    link: 'https://github.com/abhisheksahoo/getsetai',
    icon: <Terminal className="h-5 w-5" />,
    themeColor: 'rgba(197, 168, 128, 0.08)'
  },
  {
    id: 'rajtilak',
    title: 'Rajtilak Analytics',
    category: 'Public Insight',
    tagline: 'Listening to people before drawing conclusions.',
    description: 'A research and analytics direction focused on understanding public sentiment with care. It turns scattered signals into organized insight while keeping the human story at the center.',
    role: 'Founder & Research Lead',
    techStack: ['Python', 'FastAPI', 'Neo4j', 'SciKit-Learn'],
    link: 'https://github.com/abhisheksahoo/political-analytics',
    icon: <BarChart3 className="h-5 w-5" />,
    themeColor: 'rgba(229, 213, 192, 0.06)'
  },
  {
    id: 'spamshield',
    title: 'SpamShield AI',
    category: 'Protection Tool',
    tagline: 'A small shield for everyday trust.',
    description: 'A security-focused project built around safer communication. It reflects the kind of work I respect most: useful, quiet, protective, and built to solve a real problem.',
    role: 'Developer & System Designer',
    techStack: ['TensorFlow', 'FastAPI', 'Redis', 'MongoDB'],
    link: 'https://github.com/abhisheksahoo/spamshield-ai',
    icon: <Shield className="h-5 w-5" />,
    themeColor: 'rgba(255, 255, 255, 0.04)'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen py-32 px-8 md:px-16 overflow-hidden bg-obsidian border-b border-gold/5 flex flex-col justify-center">
      <div className="absolute inset-0 grid-bg opacity-[0.01] pointer-events-none" />

      {/* Decorative glows */}
      <div className="ambient-aurora-gold absolute right-[-10%] top-[15%] h-[70%] w-[60%] opacity-20 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10 select-none">
        
        {/* Section Header */}
        <div className="text-left mb-24">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] uppercase font-sans tracking-[0.35em] text-gold-dark mb-4 block"
          >
            03 &bull; My Work
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-serif text-white leading-tight font-medium"
          >
            Work shaped by <span className="italic text-gold font-normal">intent.</span>
          </motion.h2>
        </div>

        {/* Editorial Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ 
                type: 'spring',
                stiffness: 110,
                damping: 18,
                delay: index * 0.12
              }}
              className="perspective-1000 w-full h-[460px] group"
            >
              {/* Inner flipper wrapper */}
              <div className="relative w-full h-full transition-transform duration-700 transform-style-3d group-hover:[transform:rotateY(180deg)]">
                
                {/* 1. FRONT FACE */}
                <div className="absolute inset-0 w-full h-full backface-hidden rounded-3xl border border-gold/10 p-8 flex flex-col justify-between items-start text-left bg-[#0c0a21]/45 backdrop-blur-md group-hover:border-purple-500/40 transition-all duration-500 overflow-hidden">
                  {/* Backglow layer inside card */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-700 opacity-20 pointer-events-none"
                    style={{ background: `radial-gradient(220px circle at 50% 50%, ${project.themeColor.replace('0.08', '0.25').replace('0.06', '0.22')}, transparent 80%)` }}
                  />
                  <div className="absolute inset-0 noise-overlay opacity-5" />

                  <div className="w-full relative z-10 space-y-6">
                    {/* Header elements */}
                    <div className="flex justify-between items-center">
                      <div className="h-10 w-10 rounded-2xl bg-gold/5 border border-gold/15 flex items-center justify-center text-gold">
                        {project.icon}
                      </div>
                      <span className="text-[10px] font-sans text-gold-dark font-semibold tracking-wider uppercase">
                        {project.category}
                      </span>
                    </div>

                    {/* Tagline & Titles */}
                    <div>
                      <h3 className="text-2xl font-serif font-medium text-white mb-2 leading-tight">
                        {project.title}
                      </h3>
                      <span className="text-[11px] italic font-serif text-gold-light tracking-wide block">
                        "{project.tagline}"
                      </span>
                    </div>

                    {/* Description Paragraph */}
                    <p className="text-warmGray text-xs leading-relaxed font-light font-sans tracking-wide">
                      {project.description}
                    </p>
                  </div>

                  <div className="w-full relative z-10 flex justify-between items-center text-[10px] font-sans text-cyan tracking-wider font-bold">
                    <span>HOVER TO SEE THE PROCESS</span>
                    <ArrowUpRight className="h-4 w-4 animate-pulse" />
                  </div>
                </div>

                {/* 2. BACK FACE */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-3xl border border-purple-500/25 p-8 flex flex-col justify-between items-start text-left bg-[#0f0b2a]/85 backdrop-blur-md overflow-hidden shadow-[0_12px_45px_rgba(168,85,247,0.06)]">
                  <div className="absolute inset-0 noise-overlay opacity-15" />
                  
                  {/* Subtle top glow */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-magenta/30 to-transparent" />

                  <div className="w-full relative z-10 space-y-6">
                    <div>
                      <span className="text-[9px] font-mono tracking-widest text-magenta uppercase">MY ROLE</span>
                      <h4 className="text-lg font-serif text-white font-medium mt-1">{project.role}</h4>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[9px] font-mono tracking-widest text-cyan uppercase block">TOOLS USED</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map(tech => (
                          <span key={tech} className="rounded bg-magenta/5 border border-magenta/15 px-2.5 py-1 text-[10px] text-magenta font-sans tracking-wider">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer details */}
                  <div className="w-full relative z-10 border-t border-gold/5 pt-6 mt-8 flex flex-col gap-4">
                    <p className="text-[10px] text-warmGray font-light font-sans">
                      Open the repository to see how the idea is built, organized, and carried forward.
                    </p>
                    
                    {/* Action button */}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-sans font-bold text-gold uppercase tracking-[0.2em] hover:text-gold-light transition-colors mt-2"
                      data-cursor="Open Repository"
                    >
                      <span>Open Repository</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
