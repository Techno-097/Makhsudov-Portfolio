import React from 'react';
import { SKILLS } from '../constants';
import { useLanguage } from '../LanguageContext';

const Skills: React.FC = () => {
  const { t } = useLanguage();
  const text = t('skills');
  
  const row1 = SKILLS.slice(0, Math.ceil(SKILLS.length / 2));
  const row2 = SKILLS.slice(Math.ceil(SKILLS.length / 2));

  return (
    <section id="skills" className="py-24 bg-dark overflow-hidden relative">
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{text.title}</h2>
        <p className="text-slate-400">{text.subtitle}</p>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-dark to-transparent z-10"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-dark to-transparent z-10"></div>

        {/* Marquee Row 1 (Left) */}
        <div className="flex gap-4 mb-6 animate-float" style={{ width: 'max-content', animationDuration: '40s' }}>
          {[...row1, ...row1, ...row1].map((skill, i) => (
            <SkillPill key={`${skill.name}-${i}`} skill={skill} />
          ))}
        </div>

        {/* Marquee Row 2 (Right) */}
        <div className="flex gap-4 animate-float" style={{ width: 'max-content', marginLeft: '-100px', animationDirection: 'reverse', animationDuration: '45s' }}>
          {[...row2, ...row2, ...row2].map((skill, i) => (
            <SkillPill key={`${skill.name}-${i}`} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillPill = ({ skill }: { skill: any }) => (
  <div className="flex items-center gap-3 px-6 py-4 bg-surface border border-white/5 rounded-2xl hover:border-primary/50 transition-colors group cursor-default min-w-[180px] hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]">
    <span className="text-2xl group-hover:scale-125 transition-transform duration-300">{skill.icon}</span>
    <div>
      <h4 className="text-white font-bold text-sm">{skill.name}</h4>
      <span className="text-xs text-slate-500 uppercase tracking-wider">{skill.category}</span>
    </div>
  </div>
);

export default Skills;