import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 w-full z-50 px-6 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-brand-surface/40 backdrop-blur-md border border-brand-border px-6 py-4 rounded-3xl pointer-events-auto shadow-sm transition-colors duration-300">
        <div className="font-mono text-sm tracking-tighter uppercase font-bold">
          Ogochukwu
        </div>
        <div className="flex gap-8 items-center">
          <div className="hidden md:flex gap-8 items-center">
            {['Work', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-accent transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer text-zinc-500 hover:text-brand-accent"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
