import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  slug: string;
  category: string;
}

export const BLOGS_DATA: BlogPost[] = [
  {
    title: "The Discipline Nobody Claps For",
    excerpt: "A note on the private hours, quiet sacrifices, and daily promises that build a person long before the world sees the result.",
    date: "June 12, 2026",
    readTime: "4 min read",
    slug: "discipline-nobody-claps-for",
    category: "Inner Voice"
  },
  {
    title: "Not for Money, but for the Goal",
    excerpt: "A reflection on ambition without greed: the hunger to become capable, useful, and worthy of the work you keep dreaming about.",
    date: "May 04, 2026",
    readTime: "5 min read",
    slug: "not-for-money-for-goal",
    category: "Purpose"
  },
  {
    title: "What My Community Taught Me",
    excerpt: "The rooms, friends, juniors, and open conversations that changed how I think about leadership, learning, and showing up for others.",
    date: "March 18, 2026",
    readTime: "3 min read",
    slug: "community-taught-me",
    category: "Community"
  }
];

export default function Blogs() {
  return (
    <section id="blogs" className="relative min-h-screen py-32 px-8 md:px-16 overflow-hidden bg-obsidian border-b border-gold/5 flex flex-col justify-center select-none">
      
      {/* Background radial auroras */}
      <div className="ambient-aurora-magenta absolute right-[-15%] top-[10%] h-[70%] w-[60%] opacity-20 pointer-events-none" />
      <div className="ambient-aurora-cyan absolute left-[-15%] bottom-[10%] h-[75%] w-[60%] opacity-20 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-24">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase font-sans tracking-[0.35em] text-gold-dark mb-4 block"
          >
            04 &bull; Thoughts I Release
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-serif text-white leading-tight font-medium"
          >
            Blogs from my <span className="italic text-cyan font-normal">inner voice</span> <br />
            and restless <span className="italic text-magenta font-normal">mind.</span>
          </motion.h2>
        </div>

        {/* Blogs Stack List */}
        <div className="space-y-8">
          {BLOGS_DATA.map((blog, idx) => (
            <motion.div
              key={blog.slug}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                type: 'spring',
                stiffness: 100,
                damping: 17,
                delay: idx * 0.12 
              }}
              whileHover={{ y: -4 }}
              className="relative rounded-3xl border border-white/5 p-8 md:p-10 bg-[#0c0a21]/45 backdrop-blur-md flex flex-col md:flex-row justify-between items-start md:items-center text-left hover:border-purple-500/40 hover:shadow-[0_12px_40px_rgba(168,85,247,0.06)] transition-all duration-300 group"
              data-cursor="Read Article"
            >
              <div className="absolute inset-0 noise-overlay opacity-10 pointer-events-none" />
              
              {/* Blog info */}
              <div className="space-y-4 max-w-3xl">
                <div className="flex items-center gap-4 text-[9px] font-sans tracking-widest text-cyan uppercase font-bold">
                  <span className="rounded border border-cyan/20 bg-cyan/5 px-2 py-0.5">{blog.category}</span>
                  <div className="flex items-center gap-1 text-warmGray/60">
                    <Calendar className="h-3 w-3" />
                    <span>{blog.date}</span>
                  </div>
                  <div className="flex items-center gap-1 text-warmGray/60">
                    <Clock className="h-3 w-3" />
                    <span>{blog.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl md:text-2xl font-serif font-medium text-white group-hover:text-gold transition-colors duration-300">
                  {blog.title}
                </h3>
                
                <p className="text-warmGray text-xs md:text-sm leading-relaxed font-sans font-light tracking-wide">
                  {blog.excerpt}
                </p>
              </div>

              {/* Read button */}
              <div className="mt-6 md:mt-0 shrink-0 flex items-center gap-2 text-xs font-sans font-bold text-gold uppercase tracking-[0.25em] group-hover:text-gold-light transition-colors">
                <BookOpen className="h-4 w-4 text-magenta" />
                <span>Read Thought</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1.5 transition-transform" />
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
