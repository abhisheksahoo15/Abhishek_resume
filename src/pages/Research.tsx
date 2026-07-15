import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Eye, X, Award } from 'lucide-react';

interface Paper {
  id: string;
  title: string;
  journal: string;
  date: string;
  citations: number;
  category: string;
  abstract: string;
  authors: string;
  pdfUrl: string;
}

const PAPERS_DATA: Paper[] = [
  {
    id: 'safelink-paper',
    title: 'Secure Cryptographic Tunneling and Tamper Alarm Integration in Distributed Edge Nodes',
    journal: 'IEEE International Conference on Distributed Processing & IoT',
    date: 'April 2025',
    citations: 4,
    category: 'IoT Security',
    authors: 'Abhishek Sahoo, Dr. S. K. Mohanty',
    abstract: 'This paper details the SafeLink architecture, which deploys symmetric AES-GCM cryptographic tunnels onto resource-constrained Raspberry Pi sensor frames. It outlines methodologies for cryptographic handshakes, offload buffering during network blackouts, and localized hardware tamper alarm logic to prevent node extraction exploits.',
    pdfUrl: '#'
  },
  {
    id: 'lstm-paper',
    title: 'Regional Dialect Sentiment Extraction over Low-Volume Social Feeds using Hybrid LSTM Neural Nets',
    journal: 'Global Journal of AI & Deep Learning Applications',
    date: 'November 2025',
    citations: 2,
    category: 'Natural Language Processing',
    authors: 'Abhishek Sahoo',
    abstract: 'Traditional NLP embeddings fail when evaluating colloquial dialect streams with high abbreviation ratios. We present a hybrid LSTM cell infrastructure that includes dictionary-enhanced custom layers to screen political and demographic sentiment at sub-district resolutions with high accuracy.',
    pdfUrl: '#'
  },
  {
    id: 'edge-ml-paper',
    title: 'Benchmarking Quantized Convolutional Neural Networks on Raspberry Pi 4 Edge Devices',
    journal: 'Journal of Intelligent Systems Research',
    date: 'June 2025',
    citations: 1,
    category: 'Edge Machine Learning',
    authors: 'Abhishek Sahoo, A. Das',
    abstract: 'We measure throughput latency, thermal degradation, and energy costs of quantized neural networks under active inference environments. Our results show that Post-Training Quantization (PTQ) reduces weights by 75% with less than 1.4% accuracy loss, enabling local edge security automation.',
    pdfUrl: '#'
  }
];

export default function Research() {
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);
  const [isBookHovered, setIsBookHovered] = useState(false);

  return (
    <section id="research" className="relative min-h-screen py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.03] pointer-events-none" />
      
      {/* Aurora overlays */}
      <div className="ambient-aurora-purple absolute right-[-10%] top-[10%] h-[70%] w-[50%] opacity-20 pointer-events-none" />
      <div className="ambient-aurora-cyan absolute left-[-15%] bottom-[10%] h-[70%] w-[50%] opacity-25 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10 select-none">
        
        {/* Header Heading */}
        <div className="text-left mb-16">
          <motion.span
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-bold tracking-[0.25em] text-cyan-400 font-mono mb-2 block"
          >
            03 &bull; Academia
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            Research & <span className="gradient-text-purple-blue">Publications</span>
          </motion.h2>
        </div>

        {/* Two-Column Grid: Papers & Book Coverage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Academic Papers List (lg:8) */}
          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-xs font-bold font-mono tracking-widest text-slate-500 uppercase text-left mb-6">PEER-REVIEWED PUBLICATIONS</h3>
            
            {PAPERS_DATA.map((paper, idx) => (
              <motion.div
                key={paper.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="rounded-2xl border border-white/5 bg-slate-950/40 p-6 glass-panel-hover text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="rounded bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-wider">
                      {paper.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-purple-400 font-mono">
                      <Award className="h-4 w-4 shrink-0" />
                      <span>{paper.citations} Citations</span>
                    </div>
                  </div>

                  <h4 className="text-xl font-bold font-sans text-white mb-2 leading-snug">
                    {paper.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed mb-4">
                    {paper.authors} &bull; <span className="text-slate-500">{paper.journal} ({paper.date})</span>
                  </p>
                  
                  <p className="text-slate-300 text-xs font-light leading-relaxed line-clamp-3 mb-6">
                    {paper.abstract}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-auto">
                  <button
                    onClick={() => setSelectedPaper(paper)}
                    className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-sans font-bold text-white hover:bg-white/10 transition-all hover:scale-105"
                  >
                    <Eye className="h-4 w-4 text-cyan-400" />
                    <span>View Abstract</span>
                  </button>
                  <button
                    onClick={() => alert("Mock Download Triggered: IEEE formatting PDF.")}
                    className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-sans font-bold text-white hover:border-cyan-500 transition-all hover:scale-105"
                  >
                    <Download className="h-4 w-4 text-purple-400" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Book Cover / Interactive 3D element (lg:4) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <h3 className="text-xs font-bold font-mono tracking-widest text-slate-500 uppercase self-start mb-6 w-full text-left">UPCOMING TEXTBOOK</h3>
            
            {/* 3D Book Container */}
            <div className="relative rounded-2xl border border-white/5 bg-slate-950/40 p-8 glass-panel w-full flex flex-col items-center">
              
              {/* 3D Rotate Wrapper */}
              <div 
                className="relative h-[260px] w-[180px] cursor-pointer mb-6"
                style={{ perspective: '800px' }}
                onMouseEnter={() => setIsBookHovered(true)}
                onMouseLeave={() => setIsBookHovered(false)}
              >
                <motion.div
                  animate={{ 
                    rotateY: isBookHovered ? -35 : -10, 
                    rotateX: isBookHovered ? 10 : 5,
                    z: isBookHovered ? 20 : 0
                  }}
                  transition={{ type: 'spring', damping: 20, stiffness: 120 }}
                  className="relative h-full w-full rounded-r-xl bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-950 shadow-[5px_5px_30px_rgba(168,85,247,0.3)] origin-left border-y border-r border-white/20 flex flex-col justify-between p-6 text-left overflow-hidden"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Book spine simulation lines */}
                  <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-black/45 border-r border-white/10" />

                  {/* Badging */}
                  <div className="pl-4">
                    <span className="text-[7px] font-mono tracking-widest text-cyan-400 uppercase font-semibold">Volume I</span>
                  </div>

                  {/* Title */}
                  <div className="pl-4 my-auto">
                    <h4 className="font-sans text-sm font-black tracking-tight text-white leading-tight uppercase">
                      Artificial Intelligence &amp;<br />
                      <span className="text-cyan-400">Autonomous</span><br />
                      Decisions
                    </h4>
                    <p className="text-[8px] font-light text-slate-400 mt-2">Theory &amp; Practice</p>
                  </div>

                  {/* Author */}
                  <div className="pl-4">
                    <p className="text-[8px] font-mono text-purple-400">Abhishek Sahoo</p>
                  </div>
                </motion.div>

                {/* Simulated pages inside book */}
                <div 
                  className="absolute inset-y-1.5 left-2 right-1.5 bg-slate-100 rounded-r shadow-inner z-[-1] border-r border-slate-300"
                  style={{
                    transform: 'rotateY(-8deg) translateZ(-5px)',
                    backgroundImage: 'repeating-linear-gradient(90deg, #fff, #fff 2px, #e2e8f0 3px, #fff 4px)'
                  }}
                />
              </div>

              {/* Book Details */}
              <div className="text-left w-full space-y-4">
                <span className="rounded bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 text-[9px] font-mono font-bold text-purple-400 uppercase tracking-wider block w-fit">
                  FORTHCOMING 2027
                </span>
                <h4 className="text-lg font-bold font-sans text-white leading-tight">Artificial Intelligence &amp; Autonomous Decision Frontiers</h4>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  A comprehensive guide targeting distributed decision protocols, edge-based security structures, and neural networking heuristics for MCA students and ML practitioners.
                </p>

                {/* Progress bar mock */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-slate-500">DRAFTING PROGRESS</span>
                    <span className="text-cyan-400">45% Completed</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Abstract View Modal Overlay */}
      <AnimatePresence>
        {selectedPaper && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPaper(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 glass-panel p-6 md:p-8 z-10 text-left shadow-2xl"
            >
              <button
                onClick={() => setSelectedPaper(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="mb-4">
                <span className="rounded bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 text-[8px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                  {selectedPaper.category}
                </span>
                <span className="ml-3 text-[10px] text-slate-500 font-mono">{selectedPaper.date}</span>
              </div>

              <h3 className="text-xl font-bold font-sans text-white mb-2 leading-snug">{selectedPaper.title}</h3>
              <p className="text-xs text-purple-400 font-mono mb-6">{selectedPaper.authors}</p>

              <div className="space-y-3">
                <h4 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest">ABSTRACT SCHEMATIC</h4>
                <p className="text-xs text-slate-300 font-light leading-relaxed bg-slate-950/40 p-4 rounded-xl border border-white/5 italic">
                  "{selectedPaper.abstract}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedPaper(null)}
                  className="rounded-xl px-4 py-2.5 text-xs text-slate-400 hover:text-white transition-colors font-sans font-semibold uppercase tracking-wider"
                >
                  Close
                </button>
                <button
                  onClick={() => alert("Downloading document simulation.")}
                  className="flex items-center gap-2 rounded-xl bg-white text-black px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-wider hover:bg-cyan-400 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Draft</span>
                </button>
              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
