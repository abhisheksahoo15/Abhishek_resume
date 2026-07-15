import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface CommandOutput {
  text: string;
  type: 'input' | 'system' | 'error' | 'success';
}

export default function EasterEggs() {
  const [terminalActive, setTerminalActive] = useState(false);
  const [consoleHistory, setConsoleHistory] = useState<CommandOutput[]>([
    { text: "System Initialized. Type 'help' for available commands.", type: 'system' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const historyEndRef = useRef<HTMLDivElement>(null);

  // Konami Code sequence
  const konamiCode = [
    'ArrowUp', 'ArrowUp',
    'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight',
    'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  const keysPressed = useRef<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Record key press
      keysPressed.current.push(e.key);
      keysPressed.current = keysPressed.current.slice(-konamiCode.length);

      // Check Konami Code match
      const codeMatch = keysPressed.current.every((key, index) => key.toLowerCase() === konamiCode[index].toLowerCase());
      if (codeMatch) {
        setTerminalActive(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#a855f7', '#06b6d4', '#3b82f6']
        });
        keysPressed.current = [];
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Watch for 5-click logo events
    const handleLogoExplosion = () => {
      confetti({
        particleCount: 200,
        spread: 100,
        colors: ['#a855f7', '#06b6d4', '#f97316', '#ffffff']
      });
    };

    const handleOpenTerminal = () => {
      setTerminalActive(true);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#06b6d4', '#3b82f6']
      });
    };

    window.addEventListener('logo-click-explosion', handleLogoExplosion);
    window.addEventListener('open-terminal-easter-egg', handleOpenTerminal);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('logo-click-explosion', handleLogoExplosion);
      window.removeEventListener('open-terminal-easter-egg', handleOpenTerminal);
    };
  }, []);

  // Scroll to bottom of terminal output
  useEffect(() => {
    if (terminalActive) {
      historyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [consoleHistory, terminalActive]);

  // Terminal commands interpreter
  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...consoleHistory, { text: `visitor@abhisheksahoo:~$ ${inputVal}`, type: 'input' as const }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          text: "Available commands:\n  whoami      - Reveal Abhishek's background\n  projects    - List core AI & Fullstack products\n  skills      - Show top technical proficiencies\n  clear       - Clear the screen\n  exit        - Close the retro terminal",
          type: 'system'
        });
        break;
      case 'whoami':
        newHistory.push({
          text: "Abhishek Sahoo\n-----------------\nRole: AI Engineer, Founder & Researcher\nEducation: Master of Computer Applications (MCA)\nFocus: Deep Learning, Natural Language Processing, Full Stack Products.\nFounder: GetSetAI Innovations & Rajtilak Analytics.",
          type: 'success'
        });
        break;
      case 'projects':
        newHistory.push({
          text: "Featured Projects:\n- HireFireAI: Next-Gen Recruiter Automation tool.\n- SpamShield AI: Advanced deep-learning email/SMS firewall.\n- Political Analytics: Sentiment & strategic decision framework.\n- SafeLink IoT Research: Secure edge processing modules.",
          type: 'success'
        });
        break;
      case 'skills':
        newHistory.push({
          text: "Core Competencies:\n- AI/ML: Python, PyTorch, Scikit-learn, NLP, LLMs\n- Frontend: React 19, Vite, TypeScript, Tailwind CSS, Framer Motion\n- Backend: FastAPI, PostgreSQL, MongoDB, Docker",
          type: 'success'
        });
        break;
      case 'clear':
        setConsoleHistory([]);
        setInputVal('');
        return;
      case 'exit':
        setTerminalActive(false);
        setInputVal('');
        return;
      default:
        newHistory.push({
          text: `Command not found: '${cmd}'. Type 'help' for options.`,
          type: 'error'
        });
    }

    setConsoleHistory(newHistory);
    setInputVal('');
  };

  return (
    <AnimatePresence>
      {terminalActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4 md:p-10 font-mono text-sm text-green-400 select-text overflow-hidden"
        >
          {/* Scanline CRT overlay effect */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] z-50" />
          
          <div className="relative flex h-full w-full max-w-4xl flex-col rounded-xl border border-green-900 bg-black/60 p-6 shadow-[0_0_30px_rgba(34,197,94,0.15)] backdrop-blur-md overflow-hidden">
            {/* Terminal Top bar */}
            <div className="mb-4 flex items-center justify-between border-b border-green-950 pb-3 text-xs text-green-600">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded-full bg-red-900/50" />
                <span className="h-3.5 w-3.5 rounded-full bg-yellow-900/50" />
                <span className="h-3.5 w-3.5 rounded-full bg-green-900/50" />
                <span className="ml-2 font-bold tracking-wider uppercase">VIRTUAL TERMINAL MODE (CRT-X9)</span>
              </div>
              <button 
                onClick={() => setTerminalActive(false)}
                className="rounded border border-green-800 px-2 py-0.5 hover:bg-green-900 hover:text-black transition-colors duration-200"
              >
                ESC / EXIT
              </button>
            </div>

            {/* Scrollable history container */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-green-950">
              {consoleHistory.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`whitespace-pre-wrap leading-relaxed ${
                    item.type === 'error' ? 'text-red-400' :
                    item.type === 'success' ? 'text-cyan-400' :
                    item.type === 'system' ? 'text-green-500/80' :
                    'text-green-400 font-semibold'
                  }`}
                >
                  {item.text}
                </div>
              ))}
              <div ref={historyEndRef} />
            </div>

            {/* Command Form */}
            <form onSubmit={handleCommandSubmit} className="mt-4 flex items-center border-t border-green-950 pt-3">
              <span className="mr-2 text-green-500 font-bold">visitor@abhisheksahoo:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 bg-transparent text-green-400 outline-none caret-green-400"
                autoFocus
                placeholder="Type 'help'..."
              />
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
