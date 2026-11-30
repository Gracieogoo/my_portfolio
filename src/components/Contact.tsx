import { motion } from 'motion/react';
import { Mail, Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';

export default function Contact() {
  const socialLinks = [
    { name: 'Email', icon: Mail, value: 'msogochukwu11@gmail.com', href: 'mailto:msogochukwu11@gmail.com', type: 'primary' },
    { name: 'LinkedIn', icon: Linkedin, value: 'www.linkedin.com/in/edwin-ogochukwu-192b28233', href: 'https://www.linkedin.com/in/edwin-ogochukwu-192b28233' },
    { name: 'Twitter', icon: Twitter, value: '@gracieogoo', href: 'https://twitter.com/Gracie_codes' },
    { name: 'Github', icon: Github, value: 'Gracieogoo', href: 'https://github.com/Gracieogoo' },
  ];

  const whatsappMessage = encodeURIComponent(
    "Hi Ogochukwu, I saw your portfolio and would like to discuss a project."
  );
  const whatsappHref = `https://wa.me/2349068333702?text=${whatsappMessage}`;

  return (
    <section id="contact" className="py-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Info Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bento-card md:col-span-2 flex flex-col justify-between group"
        >
          <div>
            <div className="text-xs text-zinc-500 uppercase tracking-widest mb-4">Contact</div>
            <h2 className="text-4xl md:text-7xl font-semibold tracking-tighter mb-8 max-w-lg">
              Have a project in mind? Let's talk.
            </h2>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-6 w-full">
              {socialLinks.map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer">
                  <div className="group/item flex items-center justify-between p-4 bg-brand-surface border border-brand-border rounded-2xl hover:opacity-80 transition-opacity cursor-pointer">
                    <div className="flex items-center gap-4">
                      <social.icon className="w-5 h-5 text-brand-text-muted group-hover/item:text-brand-accent" />
                      <div>
                        <div className="text-[10px] text-brand-text-muted opacity-50 uppercase tracking-widest font-mono">{social.name}</div>
                        <div className="text-sm text-brand-text font-medium">{social.value}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-brand-text-muted opacity-0 group-hover/item:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bento-card border-brand-border flex flex-col justify-between items-center text-center"
        >
          <div className="w-20 h-20 bg-brand-accent/5 rounded-full flex items-center justify-center mb-8">
            <Mail className="w-8 h-8 text-brand-text" />
          </div>
          <div>
            <h3 className="text-3xl font-semibold tracking-tighter mb-4">Ready to start?</h3>
            <p className="text-brand-text-muted text-sm mb-12 px-8 leading-relaxed">
              Accepting new projects now. Let's discuss your vision.
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-6 px-4 bg-brand-accent text-brand-bg font-bold rounded-[1.5rem] text-lg hover:opacity-90 transition-opacity shadow-2xl inline-block text-center"
          >
            Hit Me Up
          </a>
        </motion.div>
      </div>
    </section>
  );
}
