import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand & Define',
    description:
      'Break down the user goal and system constraints first so every technical decision solves the real problem.',
  },
  {
    step: '02',
    title: 'Architect & Design',
    description:
      'Plan clean data structures, security boundaries, and intuitive interfaces before writing production code.',
  },
  {
    step: '03',
    title: 'Build & Model',
    description:
      'Develop full-stack web applications and train data-driven machine learning models focused on speed and reliability.',
  },
  {
    step: '04',
    title: 'Test & Ship',
    description:
      'Verify edge cases, refine usability, and deploy maintainable systems ready for real-world use.',
  },
];

export default function Bio() {
  const [isProcessOpen, setIsProcessOpen] = useState(false);

  useEffect(() => {
    if (!isProcessOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProcessOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isProcessOpen]);

  return (
    <section id="about" className="py-6 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bento-card grid grid-cols-1 md:grid-cols-2 gap-12 md:p-16"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter leading-tight mb-8">
              The algorithm <br />
              of beauty.
            </h2>
            <div className="w-full aspect-video bg-zinc-900/10 border border-brand-border rounded-3xl flex items-center justify-center p-12 relative overflow-hidden">
              <svg viewBox="0 0 400 200" className="w-full h-full text-brand-text opacity-10">
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-32 h-32 border border-brand-accent/20 rounded-full flex items-center justify-center"
                >
                  <div className="w-24 h-24 border border-brand-accent/40 rounded-full border-dashed" />
                </motion.div>
                <div className="absolute font-mono text-[10px] tracking-[0.5em] text-brand-text/40 uppercase">
                  Engine_Core
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-center space-y-8">
            <p className="text-2xl font-medium leading-tight tracking-tight text-zinc-400">
              I believe that good software is about more than just code—it's about helping people reach their goals.
            </p>
            <div className="h-px bg-brand-border w-full" />
            <p className="text-zinc-500 leading-relaxed">
             Based in Nigeria, I'm a computer scientist with 4 years of web development experience and a growing background in data science and machine learning. I build and deploy web applications, analyze data, and develop machine learning models that turn raw data into practical solutions people can use.
              <br /><br />
              I like to bridge the gap between technical complexity and simple, intuitive design. Whether it's optimization or a clean user interface or building a machine learning model, I'm always looking for the most efficient way to solve a problem.
            </p>
            
            <div className="flex gap-4 pt-4">
               <a
                 href="/Ogochukwu%20Edwin.pdf"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="inline-block px-6 py-3 bg-brand-accent text-brand-bg font-semibold rounded-2xl text-sm transition-transform hover:scale-105 cursor-pointer"
               >
                 View CV
               </a>
               <button
                 type="button"
                 onClick={() => setIsProcessOpen(true)}
                 className="px-6 py-3 border border-brand-border rounded-2xl text-sm font-mono uppercase tracking-widest text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer"
               >
                 View Process
               </button>
            </div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isProcessOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsProcessOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="process-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="bento-card max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-text-muted">
                    Workflow
                  </span>
                  <h3 id="process-modal-title" className="text-3xl font-semibold tracking-tight mt-1">
                    How I Build
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsProcessOpen(false)}
                  aria-label="Close process modal"
                  className="p-2 rounded-full border border-brand-border text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROCESS_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-5 rounded-3xl border border-brand-border bg-brand-bg/50 space-y-2"
                  >
                    <span className="font-mono text-xs text-brand-text-muted">{item.step}</span>
                    <h4 className="text-lg font-medium">{item.title}</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
