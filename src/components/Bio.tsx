import { motion } from 'motion/react';

export default function Bio() {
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
              Based in Nigeria, I'm a developer who enjoys building systems that are fast, reliable, and easy to use. I spend my time working on everything from open-source game engines to secure credential storage. 
              <br /><br />
              I like to bridge the gap between technical complexity and simple, intuitive design. Whether it's optimization or a clean user interface, I'm always looking for the most efficient way to solve a problem.
            </p>
            
            <div className="flex gap-4 pt-4">
               <div className="px-6 py-3 bg-brand-accent text-brand-bg font-semibold rounded-2xl text-sm transition-transform hover:scale-105 cursor-pointer">
                 Download CV
               </div>
               <div className="px-6 py-3 border border-brand-border rounded-2xl text-sm font-mono uppercase tracking-widest text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer">
                 View Process
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
