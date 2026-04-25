import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="px-6 py-6 pt-32 lg:pt-40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
             className="bento-card lg:col-span-2 min-h-[400px] flex flex-col justify-between"
          >
            <div className="relative z-10">
              <span className="font-mono text-zinc-500 text-xs uppercase tracking-[0.3em] mb-4 block">
                Software Engineer
              </span>
              <h1 className="text-5xl md:text-7xl font-semibold leading-tight tracking-tighter max-w-2xl">
                I build tools that solve real problems.
              </h1>
              <p className="mt-8 text-zinc-500 max-w-lg text-lg leading-relaxed">
                Focused on performance, security, and making complex things feel simple. I enjoy working on game engines, encrypted storage, and clean web apps.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-12 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-surface border border-brand-border rounded-full text-xs text-brand-text-muted">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Open for projects
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-surface border border-brand-border rounded-full text-xs text-brand-text-muted font-mono">
                Lagos, Nigeria
              </div>
            </div>
            
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-brand-accent/5 blur-[80px] rounded-full pointer-events-none" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bento-card aspect-square lg:aspect-auto flex items-center justify-center p-0 overflow-hidden group border-brand-border"
          >
            <img 
              src="Gemini_Generated_Image_.png" 
              alt="Ogochukwu" 
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
