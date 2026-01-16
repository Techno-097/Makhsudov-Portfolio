import React from 'react';
import { Send, Instagram, Youtube, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { useLanguage } from '../LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const text = t('contact');

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-dark to-black">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-surface/50 backdrop-blur-md rounded-[3rem] p-8 md:p-12 lg:p-16 border border-white/5 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>

          <div className="grid lg:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{text.title}</h2>
                <p className="text-slate-400 text-lg">
                  {text.description}
                </p>
              </div>

              <div className="space-y-6">
                <a href={CONTACT_INFO.links.telegramWork} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Send size={24} />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 font-medium">Telegram (Work)</div>
                    <div className="text-white font-semibold">{CONTACT_INFO.telegramWork}</div>
                  </div>
                </a>

                <a href={CONTACT_INFO.links.instagram} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                  <div className="p-3 bg-pink-500/10 text-pink-400 rounded-lg group-hover:bg-pink-500 group-hover:text-white transition-colors">
                    <Instagram size={24} />
                  </div>
                  <div>
                     <div className="text-sm text-slate-500 font-medium">Instagram</div>
                    <div className="text-white font-semibold">{CONTACT_INFO.instagram}</div>
                  </div>
                </a>

                <a href={CONTACT_INFO.links.youtube} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                  <div className="p-3 bg-red-500/10 text-red-400 rounded-lg group-hover:bg-red-500 group-hover:text-white transition-colors">
                    <Youtube size={24} />
                  </div>
                  <div>
                     <div className="text-sm text-slate-500 font-medium">YouTube</div>
                    <div className="text-white font-semibold">{CONTACT_INFO.youtube}</div>
                  </div>
                </a>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{text.form.name}</label>
                  <input type="text" className="w-full bg-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{text.form.email}</label>
                  <input type="email" className="w-full bg-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{text.form.message}</label>
                <textarea rows={4} className="w-full bg-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"></textarea>
              </div>

              <button className="w-full py-4 bg-white text-dark font-bold rounded-xl hover:bg-slate-200 transition-colors flex justify-center items-center gap-2">
                {text.form.send} <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;