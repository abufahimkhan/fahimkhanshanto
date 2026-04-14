'use client';

import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    company: 'MagicMind.me (Remote)',
    role: 'Web & Mobile Application Developer',
    period: '2024 – PRESENT',
  },
  {
    company: 'Bytenyx Limited (Hybrid)',
    role: 'Frontend Developer',
    period: '2023 – 2024',
  }
];

const Experience = () => {
  return (
    <section id="experience">
      <h3 className="text-[11px] uppercase tracking-[0.1em] text-accent font-bold mb-8 flex items-center gap-2">
        <Briefcase size={12} />
        Work History
      </h3>
      <div className="space-y-8">
        {experiences.map((exp) => (
          <div key={exp.company} className="group">
            <p className="text-[10px] text-accent font-bold mb-1 flex items-center gap-1.5">
              <Calendar size={10} />
              {exp.period}
            </p>
            <h4 className="text-sm font-bold mb-1">{exp.role}</h4>
            <p className="text-xs text-text-dim">{exp.company}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
