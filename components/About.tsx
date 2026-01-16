import React from 'react';
import { Code2, Cpu, Globe, Zap } from 'lucide-react';
import { SKILLS } from '../constants';
import { useLanguage } from '../LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  const about = t('about');

  return (
    <section id="about" className="py-24 bg-dark relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{about.title}</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">
          
          {/* Main Bio - Spans 2 cols, 2 rows */}
          <div className="md:col-span-2 md:row-span-2 glass p-8 rounded-3xl flex flex-col justify-center relative overflow-hidden group border-white/5 hover:border-primary/30 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors"></div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Code2 className="text-primary" /> {about.role}
            </h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {about.description}
            </p>
          </div>

          {/* Stat Card 1 */}
          <div className="glass p-6 rounded-3xl flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors group">
            <span className="text-5xl font-bold text-white mb-2 group-hover:text-primary transition-colors">3+</span>
            <span className="text-sm text-slate-400 uppercase tracking-wider">{about.stats.experience}</span>
          </div>

          {/* Stat Card 2 */}
          <div className="glass p-6 rounded-3xl flex flex-col items-center justify-center text-center hover:border-secondary/50 transition-colors group">
            <span className="text-5xl font-bold text-white mb-2 group-hover:text-secondary transition-colors">20+</span>
            <span className="text-sm text-slate-400 uppercase tracking-wider">{about.stats.projects}</span>
          </div>

          {/* Tech Stack Marquee Concept - Spans 2 cols */}
          <div className="md:col-span-2 glass p-8 rounded-3xl flex flex-col justify-center overflow-hidden">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Cpu className="text-secondary" /> {about.stack}
            </h3>
            <div className="flex flex-wrap gap-3">
              {SKILLS.slice(0, 8).map((skill) => (
                <span key={skill.name} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-slate-300 text-sm hover:bg-white/10 hover:text-white transition-all cursor-default flex items-center gap-2">
                  <span className="text-lg">{skill.icon}</span> {skill.name}
                </span>
              ))}
            </div>
          </div>

          {/* Visual/Decoration */}
          <div className="md:col-span-2 lg:col-span-2 glass p-0 rounded-3xl overflow-hidden relative min-h-[200px] group">
            <img 
               src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
               alt="Tech" 
               className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent p-8 flex flex-col justify-end">
              <h4 className="text-xl font-bold text-white">Global Reach</h4>
              <p className="text-slate-400 text-sm">Building solutions for the world.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;