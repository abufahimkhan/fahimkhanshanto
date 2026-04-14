'use client';

import { Code2, Layout, Server, Wrench, Smartphone, TestTube } from 'lucide-react';

const skillCategories = [
  {
    icon: <Code2 size={12} />,
    title: 'Frameworks & Libraries',
    skills: ['SvelteKit', 'React.js', 'Next.js', 'Vue.js', 'Nuxt.js', 'React Native', 'Flutter']
  },
  {
    icon: <Layout size={12} />,
    title: 'Languages & Styling',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'SCSS / Sass', 'Framer Motion']
  },
  {
    icon: <Server size={12} />,
    title: 'State, Data & APIs',
    skills: ['Redux / Zustand', 'React Query', 'GraphQL', 'REST APIs', 'SSE / NATS', 'WebSockets', 'Firebase', 'PostgreSQL']
  },
  {
    icon: <Smartphone size={12} />,
    title: 'Web & Mobile Practices',
    skills: ['Responsive Design', 'Web Accessibility (WCAG)', 'Progressive Web Apps', 'Performance Optimisation', 'SEO', 'Figma → Code']
  },
  {
    icon: <TestTube size={12} />,
    title: 'Testing & Tooling',
    skills: ['Vitest', 'Jest', 'Cypress', 'Playwright', 'Webpack', 'Vite', 'Storybook']
  },
  {
    icon: <Wrench size={12} />,
    title: 'DevOps & Workflow',
    skills: ['Git', 'CI/CD', 'Docker', 'Vercel', 'Node.js', 'Linux']
  },
];

const Skills = () => {
  return (
    <section id="skills">
      <h3 className="text-[11px] uppercase tracking-[0.1em] text-accent font-bold mb-6">Skills &amp; Expertise</h3>
      {skillCategories.map((category) => (
        <div key={category.title} className="mb-6">
          <p className="text-[10px] uppercase tracking-widest text-text-dim font-bold mb-3 flex items-center gap-1.5">
            <span className="text-accent">{category.icon}</span>
            {category.title}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {category.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 bg-[#161616] border border-border text-[9px] uppercase tracking-wider font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills;
