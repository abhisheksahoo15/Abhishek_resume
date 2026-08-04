import { motion } from 'framer-motion';
import { Book, ArrowUpRight, Feather } from 'lucide-react';

interface BookItem {
  title: string;
  subtitle: string;
  description: string;
  year: string;
  coverBg: string;
  coverBorder: string;
  accentColor: string;
  tags: string[];
  releasingSoon?: boolean;
  coverImage?: string; // Placeholder for the actual image
}

const BOOKS_DATA: BookItem[] = [
  {
    title: "The Silence That Taught Me Everything",
    subtitle: "A Novel",
    description: "Sometimes, the loudest lessons come from the deepest silence. A journey within. A life forever changed.",
    year: "Releasing Soon",
    coverBg: "bg-gradient-to-b from-[#1C1625] to-[#0A070F]",
    coverBorder: "border-gold/20",
    accentColor: "text-gold",
    tags: ["Novel", "Self-Discovery"],
    releasingSoon: true,
    coverImage: "", // USER: Put the image in the 'public' folder and add the file name here (e.g., '/book-cover.png') when ready!
  }
];

export default function Books() {
  return (
    <section id="books" className="relative min-h-screen py-32 px-8 md:px-16 overflow-hidden bg-obsidian border-b border-gold/5 flex flex-col justify-center select-none">
      
      {/* Dynamic Background Spotlights */}
      <div className="ambient-aurora-cyan absolute right-[-10%] top-[20%] h-[70%] w-[50%] opacity-20 pointer-events-none" />
      <div className="ambient-aurora-magenta absolute left-[-15%] bottom-[15%] h-[80%] w-[60%] opacity-20 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-24">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase font-sans tracking-[0.35em] text-gold-dark mb-4 block"
          >
            05 &bull; Emotions of My Pen
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-serif text-white leading-tight font-medium"
          >
            Books I am <span className="italic text-magenta font-normal">writing</span> <br />
            with my <span className="italic text-gold font-normal">pen.</span>
          </motion.h2>
        </div>

        {/* Bookshelf Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {BOOKS_DATA.map((book, idx) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ 
                type: 'spring',
                stiffness: 100,
                damping: 17,
                delay: idx * 0.12 
              }}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-white/5 p-8 md:p-10 bg-[#0c0a21]/45 backdrop-blur-md flex flex-col md:flex-row gap-8 items-center text-left hover:border-purple-500/40 hover:shadow-[0_12px_40px_rgba(168,85,247,0.06)] transition-all duration-300 group"
            >
              
              {/* Virtual 3D Book Cover Badge */}
              <div 
                className={`w-40 h-56 md:w-36 md:h-52 shrink-0 rounded-2xl border ${book.coverBorder} ${book.coverBg} p-6 flex flex-col justify-between shadow-[0_8px_30px_rgb(0,0,0,0.6)] group-hover:-translate-y-3 group-hover:scale-[1.03] transition-all duration-500 relative cursor-pointer overflow-hidden`}
                data-cursor="Open Book"
              >
                {/* Book Cover Image Placeholder */}
                {book.coverImage ? (
                  <img src={book.coverImage} alt={book.title} className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay z-0 transition-opacity duration-500 group-hover:opacity-80" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-20 z-0 mix-blend-overlay" />
                )}

                {/* Releasing Soon Banner */}
                {book.releasingSoon && (
                  <div className="absolute top-5 -right-9 bg-gradient-to-r from-magenta to-purple-600 text-white text-[7px] font-bold uppercase tracking-[0.2em] px-10 py-1.5 rotate-45 shadow-lg shadow-magenta/20 z-20 whitespace-nowrap">
                    Releasing Soon
                  </div>
                )}

                <div className="absolute inset-0 noise-overlay opacity-15 z-0" />
                
                {/* Book spine line overlay */}
                <div className="absolute top-0 bottom-0 left-2 w-[1px] bg-white/10 shadow-[0_0_3px_white] z-10" />

                <div className="space-y-2 relative z-10 text-left">
                  <Feather className={`h-5 w-5 ${book.accentColor}`} />
                  <h4 className="text-[13px] font-serif font-medium text-white leading-tight mt-2 drop-shadow-md">{book.title}</h4>
                  <p className="text-[8px] font-sans text-warmGray/90 tracking-wide font-light drop-shadow-md">{book.subtitle}</p>
                </div>

                <div className="flex justify-between items-center text-[7px] font-sans text-gold-dark tracking-wider relative z-10 mt-4">
                  <span className="drop-shadow-md">A. SAHOO</span>
                  <span className="drop-shadow-md">VOL. I</span>
                </div>
              </div>

              {/* Book Details */}
              <div className="flex-1 flex flex-col justify-between h-full py-2">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gold-dark uppercase tracking-wider font-bold">{book.year}</span>
                    <Book className="h-4.5 w-4.5 text-gold/30" />
                  </div>

                  <h3 className="text-xl font-serif font-medium text-white">
                    {book.title}
                  </h3>

                  <p className="text-warmGray text-xs leading-relaxed font-sans font-light">
                    {book.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-gold/5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {book.tags.map(t => (
                      <span key={t} className="rounded bg-gold/5 border border-gold/15 px-2 py-0.5 text-[8px] text-gold/90 font-sans">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-1 text-[9px] font-sans font-bold text-gold uppercase tracking-[0.2em] hover:text-gold-light transition-colors"
                  >
                    <span>Ask About Draft</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
