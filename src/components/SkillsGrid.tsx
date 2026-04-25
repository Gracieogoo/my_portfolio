import { motion } from 'motion/react';
import { SKILLS } from '../constants';

export default function SkillsGrid() {
  return (
    <section className="py-6 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((set, index) => (
            <motion.div
              key={set.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bento-card bento-card-hover"
            >
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-medium tracking-tight">
                  {set.category}
                </h3>
                <span className="text-[10px] text-zinc-600 border border-brand-border px-2 py-0.5 rounded font-mono uppercase tracking-widest">
                  V 2.0
                </span>
              </div>
              
              <div className="grid grid-cols-1 gap-3">
                {set.items.map((item) => (
                  <div 
                    key={item} 
                    className="flex items-center gap-3 p-4 bg-brand-bg md:bg-brand-surface border border-brand-border rounded-2xl group cursor-default transition-all duration-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent transition-colors opacity-20 group-hover:opacity-100" />
                    <span className="text-sm text-brand-text-muted group-hover:text-brand-text transition-colors">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Experience Stats Card */}
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bento-card bg-brand-surface flex flex-col justify-center items-center text-center py-12 md:py-0 border-brand-border"
          >
            <div className="text-6xl font-bold tracking-tighter text-brand-text mb-2">5+</div>
            <div className="text-xs text-brand-text-muted uppercase tracking-widest font-mono">Years Programming</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
