import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { NAV_LINKS, LANGUAGES } from '../constants';
import { useLanguage } from '../LanguageContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nav = t('nav');
  const currentLangObj = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 flex justify-center z-50 pt-4 px-4 pointer-events-none">
        <nav className={`pointer-events-auto transition-all duration-500 ease-in-out ${scrolled ? 'w-[95%] md:w-[80%] px-6 py-3 rounded-2xl glass shadow-2xl shadow-primary/5' : 'w-full px-6 py-4 bg-transparent'}`}>
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-full h-full bg-surface border border-white/10 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  M
                </div>
              </div>
              <span className={`font-bold tracking-tight text-lg md:text-xl ${scrolled ? 'text-white' : 'text-white'}`}>
                Maqsudov<span className="text-primary">.</span>
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1 bg-white/5 p-1.5 rounded-full border border-white/5 backdrop-blur-sm">
              {Object.entries(nav).map(([key, value]) => {
                const href = NAV_LINKS.find(n => n.name.toLowerCase().includes(key) || key === 'home') ? `#${key === 'home' ? 'home' : key}` : '#';
                 if (key === 'hire') return null; // Handle CTA separately
                 return (
                  <a 
                    key={key} 
                    href={href} 
                    className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                  >
                    {value as string}
                  </a>
                 )
              })}
            </div>

            <div className="flex items-center gap-4">
               {/* Language Switcher */}
               <div className="relative">
                 <button 
                    onClick={() => setLangOpen(!langOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 transition-all text-sm text-white"
                 >
                    <span className="text-lg">{currentLangObj.flag}</span>
                    <span className="hidden sm:inline font-medium uppercase">{currentLangObj.code}</span>
                    <ChevronDown size={14} className={`text-slate-400 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
                 </button>
                 
                 {langOpen && (
                   <div className="absolute top-full right-0 mt-2 w-40 bg-surface border border-white/10 rounded-xl shadow-xl overflow-hidden animate-fade-in-up">
                     {LANGUAGES.map((lang) => (
                       <button
                         key={lang.code}
                         onClick={() => {
                           setLanguage(lang.code as any);
                           setLangOpen(false);
                         }}
                         className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm hover:bg-white/5 transition-colors
                         ${language === lang.code ? 'bg-primary/10 text-primary' : 'text-slate-300'}`}
                       >
                         <span className="text-lg">{lang.flag}</span>
                         <span>{lang.name}</span>
                       </button>
                     ))}
                   </div>
                 )}
               </div>

              {/* CTA */}
              <div className="hidden md:block">
                <a href="#contact" className="px-6 py-2.5 bg-white text-black font-bold text-sm rounded-full hover:bg-slate-200 transition-colors shadow-lg hover:shadow-white/20">
                  {nav.hire}
                </a>
              </div>

              {/* Mobile Toggle */}
              <button className="md:hidden text-white pointer-events-auto p-2" onClick={() => setIsOpen(true)}>
                <Menu />
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Full Screen Menu */}
      <div className={`fixed inset-0 bg-dark/95 backdrop-blur-xl z-[60] flex flex-col items-center justify-center transition-all duration-500 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <button className="absolute top-8 right-8 text-slate-400 hover:text-white" onClick={() => setIsOpen(false)}>
          <X size={32} />
        </button>
        <div className="flex flex-col gap-6 text-center">
          {Object.entries(nav).map(([key, value], idx) => {
            const href = key === 'hire' ? '#contact' : `#${key === 'home' ? 'home' : key}`;
            return (
              <a 
                key={key} 
                href={href} 
                className="text-3xl font-bold text-white hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                {value as string}
              </a>
            )
          })}
        </div>
      </div>
    </>
  );
};

export default Navbar;