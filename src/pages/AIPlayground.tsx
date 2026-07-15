import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, FileSearch, ShieldAlert, CheckCircle, TrendingUp, Sparkles } from 'lucide-react';

export default function AIPlayground() {
  // Demo 1: Spam Detector states
  const [spamInput, setSpamInput] = useState('');
  const [spamResult, setSpamResult] = useState<{ label: string; score: number; explanation: string } | null>(null);
  const [isSpamLoading, setIsSpamLoading] = useState(false);

  // Demo 2: Resume Analyzer states
  const [resumeText, setResumeText] = useState('');
  const [jobText, setJobText] = useState('');
  const [matchResult, setMatchResult] = useState<{ score: number; missing: string[]; matched: string[] } | null>(null);
  const [isMatchLoading, setIsMatchLoading] = useState(false);

  // Demo 3: Political Opinion Sentiment Simulation States
  const [sentimentScores, setSentimentScores] = useState<number[]>([56, 57, 59, 58, 60, 62, 61]);

  useEffect(() => {
    // Slowly fluctuate sentiment scores
    const interval = setInterval(() => {
      setSentimentScores((prev) => {
        const last = prev[prev.length - 1];
        const shift = Math.floor((Math.random() - 0.5) * 4);
        const nextVal = Math.max(10, Math.min(100, last + shift));
        return [...prev.slice(1), nextVal];
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Spam classifier logic
  const handleSpamClassify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spamInput.trim()) return;

    setIsSpamLoading(true);
    setTimeout(() => {
      const lower = spamInput.toLowerCase();
      let spamScore = 0;

      // Simple scoring heuristic
      const spamWords = ['free', 'money', 'win', 'crypto', 'lottery', 'winner', 'click here', 'urgent', 'cash', 'bitcoin', 'credit card'];
      spamWords.forEach((word) => {
        if (lower.includes(word)) spamScore += 0.25;
      });

      const finalScore = Math.min(0.99, Math.max(0.01, spamScore + Math.random() * 0.15));
      const label = finalScore > 0.6 ? 'SPAM' : 'HAM (SAFE)';
      const explanation = label === 'SPAM' 
        ? 'High concentration of urgent calls-to-action or promotional financial keywords.'
        : 'Constructed sentences represent natural interpersonal communication.';

      setSpamResult({ label, score: finalScore, explanation });
      setIsSpamLoading(false);
    }, 1000);
  };

  // Resume Matcher logic
  const handleResumeMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim() || !jobText.trim()) return;

    setIsMatchLoading(true);
    setTimeout(() => {
      const rLower = resumeText.toLowerCase();
      const jLower = jobText.toLowerCase();

      const keywords = ['python', 'react', 'fastapi', 'typescript', 'pytorch', 'tensorflow', 'docker', 'kubernetes', 'postgresql', 'ml', 'nlp', 'git'];
      const matched: string[] = [];
      const missing: string[] = [];

      keywords.forEach((word) => {
        // If keyword is requested in Job text
        if (jLower.includes(word)) {
          if (rLower.includes(word)) {
            matched.push(word);
          } else {
            missing.push(word);
          }
        }
      });

      // Default score calculating logic
      const totalKeywords = matched.length + missing.length;
      const score = totalKeywords > 0 ? Math.round((matched.length / totalKeywords) * 100) : 50;

      setMatchResult({ score, missing, matched });
      setIsMatchLoading(false);
    }, 1200);
  };

  return (
    <section id="playground" className="relative min-h-screen py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.03] pointer-events-none" />

      {/* Decorative gradients */}
      <div className="ambient-aurora-purple absolute right-[-20%] top-[10%] h-[70%] w-[60%] opacity-15 pointer-events-none" />
      <div className="ambient-aurora-cyan absolute left-[-20%] bottom-[10%] h-[70%] w-[60%] opacity-15 pointer-events-none" />

      <div className="mx-auto w-full max-w-6xl relative z-10 select-none">
        
        {/* Header Heading */}
        <div className="text-left mb-16">
          <motion.span
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-bold tracking-[0.25em] text-cyan-400 font-mono mb-2 block"
          >
            05 &bull; AI Playground
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-black tracking-tight"
          >
            Sandbox &amp; <span className="gradient-text-purple-blue">ML Demos</span>
          </motion.h2>
        </div>

        {/* Demos grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Demo 1: Spam Shield AI widget (lg:6) */}
          <div className="lg:col-span-6 rounded-2xl border border-white/5 bg-slate-950/40 p-6 md:p-8 glass-panel text-left flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="rounded bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 text-[9px] font-mono font-bold text-purple-400 uppercase tracking-wider">
                  NLP Classifier
                </span>
                <h3 className="text-lg font-bold text-white font-sans flex items-center gap-1.5">
                  <Sparkles className="h-4.5 w-4.5 text-cyan-400 animate-pulse" />
                  SpamShield AI demo
                </h3>
              </div>

              <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
                Test Abhishek's deep learning filter heuristic. Type a text message below to predict its spam likelihood probability.
              </p>

              <form onSubmit={handleSpamClassify} className="space-y-4">
                <textarea
                  value={spamInput}
                  onChange={(e) => setSpamInput(e.target.value)}
                  placeholder="Paste SMS copy or email content here... (Try adding keywords like 'FREE Crypto lottery cash')"
                  className="w-full h-24 rounded-xl border border-white/5 bg-slate-950/60 p-4 text-xs text-white placeholder-slate-600 outline-none focus:border-purple-500 transition-colors"
                />
                <button
                  type="submit"
                  disabled={isSpamLoading}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-white text-black font-sans font-bold text-xs uppercase tracking-wider py-3.5 hover:bg-cyan-400 transition-all hover:scale-102"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{isSpamLoading ? 'Classifying message...' : 'Classify Message'}</span>
                </button>
              </form>
            </div>

            {/* Results pane */}
            <div className="mt-8 pt-6 border-t border-white/5 min-h-[120px]">
              <AnimatePresence mode="wait">
                {spamResult ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        {spamResult.label === 'SPAM' ? (
                          <ShieldAlert className="h-5 w-5 text-red-400" />
                        ) : (
                          <CheckCircle className="h-5 w-5 text-green-400" />
                        )}
                        <span className={`text-sm font-bold ${spamResult.label === 'SPAM' ? 'text-red-400' : 'text-green-400'}`}>
                          {spamResult.label}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-slate-500">
                        PROBABILITY: {Math.round(spamResult.score * 100)}%
                      </span>
                    </div>
                    
                    {/* Progress slider bar */}
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${spamResult.label === 'SPAM' ? 'bg-red-400' : 'bg-green-400'}`} 
                        style={{ width: `${spamResult.score * 100}%` }} 
                      />
                    </div>

                    <p className="text-[11px] text-slate-400 font-light leading-relaxed italic mt-2">
                      Explanation: {spamResult.explanation}
                    </p>
                  </motion.div>
                ) : (
                  <div className="flex items-center justify-center h-full text-xs text-slate-600 font-light text-center py-6 border border-dashed border-slate-900 rounded-xl">
                    Awaiting classification inputs.
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Demo 2: Resume Analyzer widget (lg:6) */}
          <div className="lg:col-span-6 rounded-2xl border border-white/5 bg-slate-950/40 p-6 md:p-8 glass-panel text-left flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="rounded bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  Semantic Engine
                </span>
                <h3 className="text-lg font-bold text-white font-sans flex items-center gap-1.5">
                  <FileSearch className="h-4.5 w-4.5 text-purple-400" />
                  Resume Matcher demo
                </h3>
              </div>

              <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
                Compare a resume against a job spec. Evaluates keywords to determine a profile relevance score.
              </p>

              <form onSubmit={handleResumeMatch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste Resume / Core Skills here... (Try including: python, react, fastapi, docker)"
                    className="h-28 rounded-xl border border-white/5 bg-slate-950/60 p-3 text-[11px] text-white placeholder-slate-600 outline-none focus:border-cyan-500 transition-colors"
                  />
                  <textarea
                    value={jobText}
                    onChange={(e) => setJobText(e.target.value)}
                    placeholder="Paste Job Description specifications... (Try: 'Requires expert Python, FastAPI, and Docker')"
                    className="h-28 rounded-xl border border-white/5 bg-slate-950/60 p-3 text-[11px] text-white placeholder-slate-600 outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isMatchLoading}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-white text-black font-sans font-bold text-xs uppercase tracking-wider py-3.5 hover:bg-purple-500 hover:text-white transition-all hover:scale-102"
                >
                  <span>{isMatchLoading ? 'Analyzing skill sets...' : 'Evaluate Resume Match'}</span>
                </button>
              </form>
            </div>

            {/* Resume Matcher Results */}
            <div className="mt-8 pt-6 border-t border-white/5 min-h-[120px]">
              <AnimatePresence mode="wait">
                {matchResult ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-white">RELEVANCE COEFFICIENT</span>
                      <span className="text-xl font-black text-cyan-400 font-sans">{matchResult.score}%</span>
                    </div>

                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${matchResult.score}%` }} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block">MATCHED SKILLS</span>
                        <div className="flex flex-wrap gap-1">
                          {matchResult.matched.length > 0 ? (
                            matchResult.matched.map(t => (
                              <span key={t} className="rounded bg-green-500/10 px-1.5 py-0.5 text-[9px] text-green-400 font-mono">{t}</span>
                            ))
                          ) : (
                            <span className="text-[10px] text-slate-600 font-light">None detected.</span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block">RECOMMENDED ADDS</span>
                        <div className="flex flex-wrap gap-1">
                          {matchResult.missing.length > 0 ? (
                            matchResult.missing.map(t => (
                              <span key={t} className="rounded bg-red-500/10 px-1.5 py-0.5 text-[9px] text-red-400 font-mono">{t}</span>
                            ))
                          ) : (
                            <span className="text-[10px] text-slate-600 font-light">Zero gaps.</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex items-center justify-center h-full text-xs text-slate-600 font-light text-center py-6 border border-dashed border-slate-900 rounded-xl">
                    Awaiting analyzer inputs.
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

        {/* Demo 3: Political Opinion Tracker mini dashboard (placed below) */}
        <div className="mt-8 rounded-2xl border border-white/5 bg-slate-950/40 p-6 glass-panel text-left">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold font-mono tracking-widest text-slate-500 uppercase">DEMOGRAPHIC SENTIMENT DEVIATION</h3>
            <span className="flex items-center gap-1.5 text-xs text-green-400 font-mono">
              <TrendingUp className="h-4 w-4" />
              <span>LIVE ANALYSIS FEED</span>
            </span>
          </div>

          <p className="text-xs text-slate-400 font-light leading-relaxed mb-6 max-w-2xl">
            Real-time feed showing localized opinion metrics simulated by Rajtilak Analytics algorithms. Displays sentiment fluctuations in response to campaigns.
          </p>

          <div className="flex items-end justify-between gap-2 h-20 pt-4 border-b border-white/5">
            {sentimentScores.map((score, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${score}%` }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="w-full bg-gradient-to-t from-purple-900 to-cyan-500 rounded-t shadow-[0_0_10px_rgba(6,182,212,0.2)]" 
                />
                <span className="text-[9px] font-mono text-slate-500">{score}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
