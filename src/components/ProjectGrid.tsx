import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectGrid() {
  return (
    <section id="work" className="py-6 px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center mb-12 px-2">
          <h2 className="text-4xl font-semibold tracking-tighter">Selected Works</h2>
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            04 / Works
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bento-card bento-card-hover min-h-[350px] flex flex-col justify-between group ${
                index === 0 || index === 3 ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Project {project.id}</div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-brand-accent transition-colors" />
                </div>
                <h3 className="text-2xl font-medium mb-3">{project.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="px-3 py-1 bg-zinc-900/10 border border-brand-border rounded-full font-mono text-[10px] text-zinc-500 uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t border-brand-border flex justify-between items-center text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                  <span>{project.year}</span>
                  <span className="group-hover:text-brand-text transition-colors">Case Study / Repo</span>
                </div>
              </div>
              
              {/* Background Glow */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-brand-accent/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
