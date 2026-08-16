'use client';

import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    company: 'MagicMind.me',
    location: 'Remote',
    role: 'Web, Mobile & AI Application Developer',
    period: '2024 – PRESENT',
  },
  {
    company: 'Dev Design Grow',
    location: 'Remote',
    role: 'Web, Mobile & AI Application Developer',
    period: 'Aug 1, 2026 – PRESENT',
  },
  {
    company: 'Bytenyx Limited',
    location: 'Remote',
    role: 'Software Engineer',
    employmentType: 'Full-time · Web, Mobile & AI Application Development',
    period: 'Feb 2024 – Apr 2026 · 2 yrs 3 mos',
  },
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
            <p className="text-xs text-white/70">{exp.company} · {exp.location}</p>
            {exp.employmentType && <p className="text-[10px] text-text-dim mt-1 leading-relaxed">{exp.employmentType}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
