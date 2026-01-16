import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { REASONS } from '../constants';
import { useLanguage } from '../LanguageContext';

const WhyMe: React.FC = () => {
  const { t, language } = useLanguage();
  const text = t('whyMe');

  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">{text.title}</h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed">
              {text.description}
            </p>
            <a href="#contact" className="inline-block px-8 py-4 bg-white text-dark font-bold rounded-full hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all">
              {text.cta}
            </a>
          </div>

          <div className="space-y-6">
            {REASONS.map((reason, idx) => (
              <div key={idx} className="flex gap-6 p-6 glass rounded-2xl hover:border-primary/50 transition-colors">
                <div className="flex-shrink-0 pt-1">
                  <CheckCircle2 className="text-primary" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{reason.title[language]}</h3>
                  <p className="text-slate-400">{reason.description[language]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMe;