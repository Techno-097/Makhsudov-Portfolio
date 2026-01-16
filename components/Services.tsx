import React from 'react';
import { Layout, Server, MessageSquareCode, Workflow, Smartphone } from 'lucide-react';
import { SERVICES } from '../constants';
import { useLanguage } from '../LanguageContext';

const iconMap: Record<string, React.ReactNode> = {
  "Layout": <Layout size={32} />,
  "Server": <Server size={32} />,
  "MessageSquareCode": <MessageSquareCode size={32} />,
  "Workflow": <Workflow size={32} />,
  "Smartphone": <Smartphone size={32} />,
};

const Services: React.FC = () => {
  const { t, language } = useLanguage();
  const text = t('services');

  return (
    <section id="services" className="py-24 bg-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{text.title}</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
             {text.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="group relative p-8 glass rounded-2xl transition-all duration-300 hover:-translate-y-2 spotlight-card overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="mb-6 text-primary group-hover:text-white transition-colors duration-300 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/40">
                    {iconMap[service.icon]}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title[language]}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                    {service.description[language]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;