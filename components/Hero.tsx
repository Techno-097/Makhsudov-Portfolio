import React from 'react';
import { ArrowDown, Github, Instagram, Linkedin, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { useLanguage } from '../LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const hero = t('hero');

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-aurora pt-20">
      
      {/* Dynamic Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in-up backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          {hero.status}
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-9xl font-extrabold tracking-tighter text-white mb-6 leading-[1.1]">
          {hero.greeting} <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-shimmer bg-[length:200%_100%]">
             Maqsudov
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          {hero.role} <span className="text-slate-600 px-2">|</span> {hero.description}
        </p>

        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <a href="#projects" className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] transition-all duration-300">
              {hero.ctaPrimary}
            </a>
            <a href="#contact" className="px-8 py-4 glass text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2 border border-white/20">
              {hero.ctaSecondary} <Send size={16} />
            </a>
          </div>

          <div className="flex gap-8 pt-6 border-t border-white/5">
             <SocialLink href={CONTACT_INFO.links.telegramWork} icon={<Send size={22} />} label="Telegram" />
             <SocialLink href={CONTACT_INFO.links.instagram} icon={<Instagram size={22} />} label="Instagram" />
             <SocialLink href={CONTACT_INFO.links.telegramPersonal} icon={<Github size={22} />} label="GitHub" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500 opacity-50">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};

const SocialLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <a href={href} aria-label={label} className="text-slate-400 hover:text-white hover:scale-110 hover:-translate-y-1 transition-all duration-300">
    {icon}
  </a>
);

export default Hero;