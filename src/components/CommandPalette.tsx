import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, Award, Cpu, BookOpen, Terminal, Phone, User, X } from 'lucide-react';

interface PaletteItem {
  name: string;
  section: string;
  icon: React.ComponentType<any>;
  description: string;
  action?: () => void;
}

interface CommandPaletteProps {
  onNavigate: (sectionId: string) => void;
}

export default function CommandPalette({ onNavigate }: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = [
    { name: 'Navigate Home', section: 'home', icon: Compass, description: 'Go to the landing and hero experience.' },
    { name: 'Explore Projects', section: 'projects', icon: Cpu, description: 'Inspect artificial intelligence products and source code.' },
    { name: 'Research & Publications', section: 'research', icon: BookOpen, description: 'Review academic papers and IEEE formats.' },
    { name: 'Professional Timeline', section: 'experience', icon: User, description: 'Trace education, GetSetAI, and leadership milestones.' },
    { name: 'Interactive Skill Grid', section: 'skills', icon: Award, description: 'Observe the neural skill constellation network.' },
    { name: 'AI Sandbox & Demos', section: 'playground', icon: Cpu, description: 'Interact with direct machine learning widgets.' },
    { name: 'Contact Info & Earth', section: 'contact', icon: Phone, description: 'Get in touch, view the 3D globe, or book a call.' },
    {
      name: 'Trigger Terminal Room',
      section: 'terminal',
      icon: Terminal,
      description: 'Activate the retro green screen CRT console.',
      action: () => {
        // Simulating the trigger is easiest by firing a custom event that our EasterEggs listens for!
        // We will trigger a fake Konami code keystroke match in window or just open it:
        // Actually, we can dispatch a custom key sequence or we can customize EasterEggs to listen to a direct event.
        // Let's trigger a custom event:
        const event = new CustomEvent('open-terminal-easter-egg');
        window.dispatchEvent(event);
      }
    }
  ];

  // Open / Close listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Set focus on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      setSelectedIndex(0);
      setSearchQuery('');
    }
  }, [isOpen]);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        triggerAction(filteredItems[selectedIndex]);
      }
    }
  };

  const triggerAction = (item: PaletteItem) => {
    if (item.action) {
      item.action();
    } else {
      onNavigate(item.section);
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating CMD+K Helper HUD (always visible, floats neatly at bottom-left) */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full glass-panel border border-white/10 px-4 py-2 text-xs text-white/50 hover:text-white transition-all hover:scale-105 duration-300 shadow-lg"
          data-cursor="Open Menu"
        >
          <Search className="h-3 w-3 text-cyan-400 animate-pulse" />
          <span>Search command palette</span>
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-sans font-bold text-slate-300">Ctrl+K</kbd>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Main Command Console Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 glass-panel shadow-2xl z-10"
              onKeyDown={handleKeyDown}
            >
              {/* Search Bar Input */}
              <div className="flex items-center gap-3 border-b border-white/5 px-4 py-4">
                <Search className="h-5 w-5 text-purple-400" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Where would you like to explore?"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-1 text-slate-500 hover:bg-white/5 hover:text-white transition-colors duration-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Items List */}
              <div className="max-h-[300px] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-purple-950/50">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === selectedIndex;
                    return (
                      <div
                        key={item.name}
                        onClick={() => triggerAction(item)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex cursor-pointer items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-150 ${
                          isSelected
                            ? 'bg-gradient-to-r from-purple-900/30 via-cyan-950/20 to-blue-900/30 border-l-[3px] border-cyan-400 pl-3.5'
                            : 'hover:bg-white/5 border-l-[3px] border-transparent'
                        }`}
                      >
                        <div
                          className={`rounded-lg p-2 transition-colors ${
                            isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-white/5 text-slate-400'
                          }`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex-1">
                          <p className={`text-xs font-semibold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                            {item.name}
                          </p>
                          <p className="text-[10px] text-slate-500 font-light mt-0.5">{item.description}</p>
                        </div>
                        {isSelected && (
                          <span className="text-[10px] text-cyan-400 font-mono tracking-wider font-semibold uppercase animate-pulse">
                            Press Enter
                          </span>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="py-8 text-center text-xs text-slate-500 font-light">
                    No results found matching "{searchQuery}"
                  </div>
                )}
              </div>

              {/* Console Status Bar Footer */}
              <div className="flex items-center justify-between border-t border-white/5 bg-slate-950/40 px-4 py-2.5 text-[10px] text-slate-500">
                <div className="flex gap-4">
                  <span>Use <kbd className="font-bold text-slate-400">↑↓</kbd> to scroll</span>
                  <span><kbd className="font-bold text-slate-400">↵</kbd> to select</span>
                </div>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
