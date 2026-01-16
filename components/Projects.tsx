import React from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { useLanguage } from '../LanguageContext';

const Projects: React.FC = () => {
  const { t, language } = useLanguage();
  const text = t('projects');

  return (
    <section id="projects" className="py-32 bg-dark relative">
       {/* Background noise */}
       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">{text.title}</h2>
            <p className="text-slate-400 text-lg max-w-xl">
              {text.subtitle}
            </p>
          </div>
          <div className="hidden md:block">
            <a href="https://github.com" target="_blank" className="text-white border-b border-primary pb-1 hover:text-primary transition-colors flex items-center gap-2">
              GitHub Profile <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <div 
              key={project.id} 
              className={`group relative rounded-[2rem] bg-surface border border-white/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 spotlight-card ${idx % 2 !== 0 ? 'md:translate-y-16' : ''}`}
            >
              {/* Image Container */}
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-dark/40 group-hover:bg-transparent transition-all z-10 duration-500"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                
                {/* Floating Action Buttons */}
                <div className="absolute bottom-6 right-6 flex gap-3 translate-y-20 group-hover:translate-y-0 transition-transform duration-500 z-20">
                   {project.githubUrl && (
                    <a href={project.githubUrl} title={text.viewCode} className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-black transition-colors border border-white/20">
                      <Github size={20} />
                    </a>
                   )}
                   {project.demoUrl && (
                    <a href={project.demoUrl} title={text.liveDemo} className="p-3 bg-white text-black rounded-full hover:bg-primary hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                   )}
                </div>
              </div>

              {/* Text Content */}
              <div className="p-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest">{project.category[language]}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                  {project.description[language]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="text-xs px-3 py-1 rounded-full border border-white/10 text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;