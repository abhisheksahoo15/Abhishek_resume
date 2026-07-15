import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen, MapPin, BarChart3, Cloud, Megaphone, FileImage } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  color: string;
}

const CERTIFICATIONS: Certification[] = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2025",
    color: "from-cyan/20 to-transparent"
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI / Coursera",
    date: "2024",
    color: "from-magenta/20 to-transparent"
  },
  {
    title: "Advanced Machine Learning Models",
    issuer: "Stanford Online",
    date: "2024",
    color: "from-gold/25 to-transparent"
  },
  {
    title: "Full Stack Software Engineering",
    issuer: "Meta / Coursera",
    date: "2023",
    color: "from-cyan/20 to-transparent"
  }
];

export default function Skills() {

  return (
    <section id="philosophy" className="relative min-h-screen py-32 px-8 md:px-16 overflow-hidden bg-obsidian border-b border-gold/5 flex flex-col justify-center select-none">
      
      {/* Soft auroras */}
      <div className="ambient-aurora-magenta absolute left-[-15%] top-[10%] h-[70%] w-[65%] opacity-20 pointer-events-none" />
      <div className="ambient-aurora-cyan absolute right-[-10%] bottom-[20%] h-[60%] w-[50%] opacity-15 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10 space-y-36">
        
        {/* SECTION 1: IT Sector Contributions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              icon: BarChart3,
              company: 'Larsen & Toubro',
              role: 'Data Analyst Intern',
              duration: '01 Apr 2026 - 30 Jun 2026',
              description: 'Real-time dashboard enhancement and live feature integration for the L&T e-commerce website.',
              tone: 'text-cyan',
              glow: 'from-cyan/18 via-cyan/5 to-transparent',
              logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a1/Larsen%26Toubro_logo.svg/250px-Larsen%26Toubro_logo.svg.png',
              certificate: true,
            },
            {
              icon: Cloud,
              company: 'PAT Technologies Private Limited',
              role: 'Business Management & Analytics with Cloud Architecture Intern',
              duration: 'Online Internship',
              description: 'Worked across business management, analytics thinking, and cloud architecture fundamentals in an online internship format.',
              tone: 'text-magenta',
              glow: 'from-magenta/18 via-magenta/5 to-transparent',
              logo: '',
              certificate: false,
            },
            {
              icon: Megaphone,
              company: 'Rajtilak Analytics',
              role: 'Data Analyst',
              duration: 'Currently working',
              description: 'Contributing to political strategy and campaign management through data analysis, reporting, and insight-driven decision support.',
              tone: 'text-gold',
              glow: 'from-gold/20 via-gold/5 to-transparent',
              logo: '',
              certificate: false,
            },
          ].map((item, idx) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 110, damping: 18, delay: idx * 0.08 }}
              className="group relative min-h-[360px] overflow-hidden rounded-3xl border border-white/5 bg-[#0c0a21]/55 p-6 text-left backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-gold/25 hover:shadow-[0_18px_50px_rgba(168,85,247,0.08)]"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.glow} opacity-80 transition duration-500 group-hover:opacity-100`} />
              <div className="absolute inset-0 noise-overlay opacity-10" />
              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-7 flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                    {item.logo ? (
                      <img src={item.logo} alt="Larsen & Toubro logo" className="h-9 w-9 object-contain" />
                    ) : (
                      <item.icon className={`h-6 w-6 ${item.tone}`} />
                    )}
                  </div>
                  <span className="rounded-full border border-gold/15 bg-gold/5 px-3 py-1 text-[8px] font-sans uppercase tracking-[0.22em] text-gold">
                    {item.duration}
                  </span>
                </div>

                <p className="text-[9px] font-sans uppercase tracking-[0.28em] text-gold-dark">IT Sector Contribution</p>
                <h3 className="mt-3 text-2xl font-serif text-white">{item.company}</h3>
                <p className={`mt-2 text-sm font-serif italic ${item.tone}`}>{item.role}</p>
                <p className="mt-5 text-xs leading-relaxed text-warmGray">{item.description}</p>

                {item.certificate && (
                  <div className="mt-auto pt-7">
                    <div className="flex min-h-[96px] items-center justify-center rounded-2xl border border-dashed border-cyan/25 bg-cyan/[0.035] text-center">
                      <div>
                        <FileImage className="mx-auto mb-2 h-5 w-5 text-cyan" />
                        <p className="text-[8px] font-sans uppercase tracking-[0.22em] text-cyan">Certificate Placeholder</p>
                        <p className="mt-1 text-[10px] text-warmGray/70">Attach completion certificate here</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        {/* SECTION 2: MCA Academic Journey at CIT Bengaluru */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Visual Badge — CIT Campus Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-last lg:order-first relative rounded-3xl border border-white/5 bg-[#0c0a21]/45 backdrop-blur-md overflow-hidden hover:border-purple-500/30 transition-all duration-300 group"
            style={{ minHeight: '320px' }}
          >
            {/* CIT Campus Image */}
            <img 
              src="/cit-campus.jpg" 
              alt="Cambridge Institute of Technology, Bengaluru" 
              className="w-full h-full object-cover absolute inset-0 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
            />
            
            {/* Dark overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/60 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030014]/40 to-transparent pointer-events-none" />
            
            {/* Glow accents */}
            <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-cyan/5 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

            {/* Bottom metadata overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="h-4 w-4 text-cyan" />
                <span className="text-[9px] font-sans tracking-widest font-bold text-cyan uppercase">Cambridge Institute of Technology</span>
              </div>
              <h4 className="text-lg font-serif text-white italic">CIT Bengaluru</h4>
              <p className="text-[10px] text-warmGray/60 font-sans mt-1">Bhattarahalli, K.R. Puram, Karnataka</p>
            </div>

            {/* Corner badge */}
            <div className="absolute top-4 right-4 bg-[#030014]/70 backdrop-blur-sm border border-white/10 rounded-lg px-2.5 py-1 text-[7px] font-sans font-bold text-purple-300 tracking-[0.2em] uppercase z-10">
              MCA // 2024–26
            </div>
          </motion.div>

          {/* Right Text Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-sans tracking-[0.35em] text-gold-dark block">The Academic Genesis</span>
              <h3 className="text-3xl md:text-5xl font-serif text-white font-medium leading-tight">
                Sculpting logic in the <br />
                <span className="italic text-gold font-normal">tech metropolis.</span>
              </h3>
            </div>

            <p className="text-warmGray text-xs md:text-sm leading-relaxed font-sans font-light">
              Pursuing my **Master of Computer Applications (MCA)** at **Cambridge Institute of Technology (CIT), Bengaluru**. Immersed in the digital pulse of India's Silicon Valley, this period solidifies theoretical computer science into production paradigms.
            </p>

            {/* Structured details list */}
            <div className="space-y-4 pt-2">
              <div className="flex gap-4 items-start text-xs font-sans text-platinum">
                <MapPin className="h-4.5 w-4.5 text-cyan shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold">CIT Campus Location</span>
                  <span className="text-warmGray text-[11px]">Bhattarahalli, K.R. Puram, Bengaluru, Karnataka</span>
                </div>
              </div>

              <div className="flex gap-4 items-start text-xs font-sans text-platinum">
                <Calendar className="h-4.5 w-4.5 text-magenta shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold">Timeline Status</span>
                  <span className="text-warmGray text-[11px]">Active Academic Research &amp; Engineering</span>
                </div>
              </div>

              <div className="flex gap-4 items-start text-xs font-sans text-platinum">
                <BookOpen className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold">Focal Domains</span>
                  <span className="text-warmGray text-[11px]">Artificial Intelligence, Distributed Databases, Algorithmic Complexity</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* SECTION 3: Certifications Grid */}
        <div className="space-y-12">
          <div className="text-left space-y-3">
            <span className="text-[10px] uppercase font-sans tracking-[0.35em] text-gold-dark block">Verified Mastery</span>
            <h3 className="text-3xl md:text-4xl font-serif text-white font-medium">
              Professional <span className="italic text-magenta font-normal">Credentials.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 35, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ 
                  type: 'spring',
                  stiffness: 100,
                  damping: 17,
                  delay: idx * 0.1 
                }}
                whileHover={{ y: -4 }}
                className="relative rounded-2xl border border-white/5 p-6 flex flex-col justify-between text-left bg-[#0c0a21]/45 backdrop-blur-md hover:border-purple-500/40 hover:shadow-[0_12px_40px_rgba(168,85,247,0.06)] transition-all duration-300 group overflow-hidden"
                style={{ minHeight: '180px' }}
              >
                {/* Backglow border layer */}
                <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
                <div className="absolute inset-0 noise-overlay opacity-5 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="h-9 w-9 rounded-xl bg-gold/5 border border-gold/15 flex items-center justify-center text-gold">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-bold text-white leading-snug group-hover:text-gold transition-colors">{cert.title}</h4>
                    <p className="text-[10px] text-warmGray font-sans font-light mt-1">{cert.issuer}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[9px] font-sans text-gold-dark tracking-wider relative z-10 pt-4 border-t border-gold/5 mt-4">
                  <span>CREDENTIAL VERIFIED</span>
                  <span className="font-bold">{cert.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
