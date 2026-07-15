import { motion } from 'framer-motion';
import { GitBranch, GraduationCap, Quote, Sparkles, Users } from 'lucide-react';

interface Thought {
  id: string;
  quote: string;
  category: string;
  number: string;
}

const THOUGHTS_DATA: Thought[] = [
  {
    id: '1',
    quote: 'Community is not a number. It is the trust you earn when people know you will show up, explain clearly, and share what helped you grow.',
    category: 'Mentorship',
    number: 'I'
  },
  {
    id: '2',
    quote: 'Every contribution begins small: a solved doubt, a shared repository, a late-night idea, a classmate who leaves with more confidence.',
    category: 'Contribution',
    number: 'II'
  },
  {
    id: '3',
    quote: 'I want my work to carry people forward. Not just to prove what I know, but to make the next person feel that they can begin too.',
    category: 'Leadership',
    number: 'III'
  },
  {
    id: '4',
    quote: 'The best rooms are built by people who listen first. I am learning to lead with patience, clarity, and respect for everyone\'s starting point.',
    category: 'Campus Life',
    number: 'IV'
  },
  {
    id: '5',
    quote: 'Open work matters because it leaves a trail. Someone else can read it, question it, improve it, and find courage in the attempt.',
    category: 'Open Source',
    number: 'V'
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative min-h-screen py-32 px-8 md:px-16 overflow-hidden bg-obsidian border-b border-gold/5 flex flex-col justify-center select-none">
      {/* Background radial soft light */}
      <div className="ambient-aurora-soft absolute left-[-10%] bottom-[15%] h-[80%] w-[70%] opacity-20 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10">
        
        {/* Header Block */}
        <div className="text-left mb-24">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] uppercase font-sans tracking-[0.35em] text-gold-dark mb-4 block"
          >
            06 &bull; Community & Contributions
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-serif text-white leading-tight font-medium"
          >
            The people and <span className="italic text-gold font-normal">proof</span> behind the journey.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-gold/10 bg-black/25 p-6 text-left"
          >
            <Users className="h-5 w-5 text-gold mb-5" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-gold-dark">Community</span>
            <p className="mt-3 text-2xl font-serif text-white">500+ people reached</p>
            <p className="mt-2 text-xs leading-relaxed text-warmGray">Through campus conversations, peer learning, technical guidance, and shared resources.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl border border-cyan/10 bg-black/25 p-6 text-left"
          >
            <GitBranch className="h-5 w-5 text-cyan mb-5" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-cyan">Open Work</span>
            <p className="mt-3 text-2xl font-serif text-white">20+ repositories</p>
            <p className="mt-2 text-xs leading-relaxed text-warmGray">Projects, experiments, and learning trails kept visible for others to inspect and build from.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="rounded-3xl border border-magenta/10 bg-black/25 p-6 text-left"
          >
            <GraduationCap className="h-5 w-5 text-magenta mb-5" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-magenta">Campus</span>
            <p className="mt-3 text-2xl font-serif text-white">CIT Bengaluru</p>
            <p className="mt-2 text-xs leading-relaxed text-warmGray">Learning, organizing, contributing, and growing with the MCA community.</p>
          </motion.div>
        </div>

        {/* Horizontal Swipable Quote Cards */}
        <div className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing py-6">
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -600 }}
            className="flex gap-8 w-fit"
          >
            {THOUGHTS_DATA.map((thought, idx) => (
              <motion.div
                key={thought.id}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ 
                  type: 'spring',
                  stiffness: 100,
                  damping: 17,
                  delay: idx * 0.1 
                }}
                className="w-[280px] md:w-[360px] flex-shrink-0 rounded-3xl border border-white/5 p-8 md:p-10 bg-[#0c0a21]/45 backdrop-blur-md flex flex-col justify-between items-start text-left relative hover:border-purple-500/40 hover:shadow-[0_12px_40px_rgba(168,85,247,0.06)] transition-all duration-300"
                style={{ minHeight: '340px' }}
              >
                <div className="absolute top-6 right-6 text-gold/10 font-serif italic text-6xl font-black select-none pointer-events-none">
                  {thought.number}
                </div>
                
                <div className="w-full relative z-10 space-y-6">
                  <div className="flex items-center gap-1.5 text-gold-dark text-[9px] font-sans tracking-widest uppercase">
                    <Sparkles className="h-3 w-3 text-gold/80" />
                    <span>{thought.category}</span>
                  </div>

                  <Quote className="h-7 w-7 text-gold/30 rotate-180" />
                  
                  <p className="text-platinum/90 text-sm md:text-base font-serif italic leading-relaxed font-light tracking-wide pt-2">
                    "{thought.quote}"
                  </p>
                </div>

                <div className="w-full border-t border-gold/5 pt-4 text-[9px] font-sans text-warmGray/50 uppercase tracking-widest relative z-10">
                  Community notes by Abhishek Sahoo
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Drag Guidance */}
        <div className="mt-8 flex justify-start items-center gap-2.5 opacity-40">
          <span className="h-1 w-12 bg-gold/30 rounded" />
          <span className="text-[10px] font-sans text-gold font-bold tracking-[0.2em] uppercase">Swipe left to reveal more contribution notes</span>
        </div>

      </div>
    </section>
  );
}
