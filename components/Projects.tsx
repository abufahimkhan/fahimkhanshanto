'use client';

import { motion } from 'motion/react';
import { ExternalLink, Github, Gitlab } from 'lucide-react';
import Image, { StaticImageData } from 'next/image';

import magicImg from '@/components/assets/magic.png';
import saleboticImg from '@/components/assets/salesbotics.png';
import journeyImg from '@/components/assets/journey.png';
import courseCreatorImg from '@/components/assets/course-creator.png';
import deploystechImg from '@/components/assets/deploysteh.png';
import roamingBangladeshImg from '@/components/assets/roaming-bangladesh.png';
import powerGymImg from '@/components/assets/power-gym.png';
import botLiteImg from '@/components/assets/botlite.png';
import hmsImg from '@/components/assets/hms-web.png';
import hmsDashboardImg from '@/components/assets/hms-dashboard.png';
import svelteDatePickerImg from '@/components/assets/svelte-date-picker.png';
import fastBasketImg from '@/components/assets/fast-basket.png';

interface Project {
  title: string;
  company: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  image?: string | StaticImageData;
  isGithubCard?: boolean;
  isGitlabCard?: boolean;
}

// Ordering: keep MagicMind projects at top, then Dev Design Grow projects, then personal projects
const projects: Project[] = [
  // MagicMind projects (keep at top)
  {
    title: 'MagicMind.me',
    company: 'SaaS Platform',
    description: 'A course platform focused on realtime collaboration, streaming content generation, and AI-assisted authoring.',
    tags: ['Web Application', 'Mobile Application', 'AI Application', 'SaaS'],
    link: 'https://magicmind.me',
    image: magicImg,
  },
  {
    title: 'Journey Creator',
    company: 'MagicMind App',
    description: 'Interactive learning journey creation tool used to design structured educational paths with collaborative editing.',
    tags: ['Web Application', 'AI Application', 'Collaboration'],
    link: 'https://apps.magicmind.me/journey-creator-web-v3/',
    image: journeyImg,
  },
  {
    title: 'Course Creator',
    company: 'MagicMind App',
    description: 'AI-powered course creation platform with collaborative editing and realtime content generation.',
    tags: ['Web Application', 'AI Application', 'Realtime'],
    link: 'https://apps.magicmind.me/course-creator/',
    image: courseCreatorImg,
  },
  // Dev Design Grow projects (keep near top)
  {
    title: 'Bot Lite',
    company: 'Dev Design Grow',
    description: 'A web-based admin console for managing chatbot knowledge, testing routing behaviour, reviewing backend health, and preparing conversation and handoff workflows.',
    tags: ['Web Application', 'AI Application', 'Admin Console'],
    link: 'http://3.70.226.136/',
    github: 'https://github.com/Wameed-AlBarq/botline',
    image: botLiteImg,
  },
  {
    title: 'HMS — Hospital Management System',
    company: 'Dev Design Grow',
    description: 'A full-stack outpatient and clinic management platform covering patient registration, appointments, prescriptions, invoices, queues, staff, rooms and beds, branches, CMS, audit screens, and early GCC integration adapters.',
    tags: ['Web Application', 'Full-Stack', 'Healthcare'],
    link: 'https://hms.devdesigngrow.com/',
    github: 'https://github.com/Wameed-AlBarq/hms-',
    image: hmsImg,
  },
  {
    title: 'HMS — Hospital Management Dashboard',
    company: 'Dev Design Grow',
    description: 'An operational dashboard for hospital administrators that brings together appointment statistics, monthly earnings, bed occupancy, appointment status, department performance, branch controls, and role-based management.',
    tags: ['Web Application', 'Admin Dashboard', 'Analytics'],
    link: 'http://127.0.0.1:8000/admin/login',
    github: 'https://github.com/Wameed-AlBarq/hms-',
    image: hmsDashboardImg,
  },

  // Personal / other projects
  {
    title: 'Fast Basket',
    company: 'Personal Project',
    description:
      'FAST BASKET is a full-stack e-commerce MVP with a responsive Next.js storefront, an asynchronous FastAPI service, PostgreSQL persistence, JWT authentication, inventory-aware Cash on Delivery checkout, administrator tooling, local file uploads, automated tests, and Docker-first development.',
    tags: ['Web Application', 'Full-Stack', 'Next.js', 'FastAPI'],
    link: 'https://fast-basket.com/',
    github: 'https://github.com/abufahimkhan/fast-basket',
    image: fastBasketImg,
  },
  {
    title: 'Salesbotics',
    company: 'eCommerce Engine',
    description: 'Enterprise-scale eCommerce engine built with React, GraphQL, and a custom Tailwind design system.',
    tags: ['React', 'GraphQL', 'Ecommerce'],
    link: 'https://salesbotics.io/',
    image: saleboticImg,
  },
  {
    title: 'Deploystech',
    company: 'Agency Platform',
    description: 'Landing and service platform for development and deployment solutions with focused lead funnels.',
    tags: ['UI/UX', 'Landing'],
    link: 'https://deploystech.vercel.app/',
    image: deploystechImg,
  },
  {
    title: 'Roaming Bangladesh',
    company: 'Travel Experience',
    description: 'Travel-oriented web experience featuring destination storytelling, visuals, and mobile-first browsing.',
    tags: ['Responsive', 'Storytelling'],
    link: 'https://roaming-bangladesh.vercel.app/',
    image: roamingBangladeshImg,
  },
  {
    title: 'Power Gym',
    company: 'Fitness Website',
    description: 'High-energy fitness website with class highlights, trainer showcases, and conversion-focused sections.',
    tags: ['Conversion', 'UI'],
    link: 'https://gym-gted.vercel.app/',
    image: powerGymImg,
  },
  {
    title: 'Svelte Date Picker',
    company: 'UI Component',
    description: 'A refined date and scroll input picker component built for smooth interactions and reusable integration.',
    tags: ['Component', 'TypeScript'],
    link: 'https://svelte-scroll-input-picker.vercel.app/',
    image: svelteDatePickerImg,
  },
  {
    title: 'GitHub',
    company: 'Open Source',
    description: 'All public repositories, open source contributions, and personal side projects.',
    tags: ['Open Source', 'Repos', 'Contributions'],
    link: 'https://github.com/abufahimkhan',
    isGithubCard: true,
  },
  {
    title: 'GitLab',
    company: 'Private Repos',
    description: 'Professional projects, private repositories, and CI/CD pipeline configurations.',
    tags: ['CI/CD', 'Private Repos', 'DevOps'],
    link: 'https://gitlab.com/abufahimkhan1',
    isGitlabCard: true,
  },
];

interface ProjectCardProps {
  project: Project;
  index: number;
}

const HoverTitleIcon = ({ project }: { project: Project }) => {
  if (project.isGithubCard) return <Github size={24} className="text-white" />;
  if (project.isGitlabCard) return <Gitlab size={24} className="text-orange-400" />;
  return null;
};

const VisitIcon = ({ project, size }: { project: Project; size: number }) => {
  if (project.isGithubCard) return <Github size={size} />;
  if (project.isGitlabCard) return <Gitlab size={size} />;
  return <ExternalLink size={size} />;
};

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const isSpecial = project.isGithubCard || project.isGitlabCard;
  const specialBg = project.isGitlabCard ? 'bg-orange-500/10' : 'bg-white/5';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`project-card editorial-card group overflow-hidden min-h-[420px] sm:min-h-[360px] flex flex-col justify-end focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset ${isSpecial ? 'project-card--static' : ''}`}
      style={project.image ? { background: 'transparent' } : undefined}
      tabIndex={0}
      aria-label={`${project.title} project details`}
    >
      {project.image && (
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="project-card-image object-cover object-top"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/5 to-black/30" />
        </div>
      )}

      {isSpecial && (
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 ${specialBg}`} />
          <div className="absolute inset-0 flex items-center justify-center opacity-25" aria-hidden="true">
            {project.isGithubCard ? <Github size={88} /> : <Gitlab size={88} className="text-orange-400" />}
          </div>
        </div>
      )}

      <div className="project-card-overlay absolute inset-0 z-20 flex flex-col justify-end p-5 sm:p-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-end">
            <div>
            <p className="text-[10px] uppercase tracking-widest text-accent mb-1 font-bold">{project.company}</p>
              <h3 className="text-2xl sm:text-3xl font-sans font-extrabold drop-shadow-lg flex items-center gap-2 normal-case">
                <HoverTitleIcon project={project} />
                {project.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold border border-white/50 bg-black/40 px-3 py-2 hover:border-accent hover:text-accent transition-colors"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <Github size={14} />
                  GitHub
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold border border-white/50 bg-black/40 px-3 py-2 hover:border-accent hover:text-accent transition-colors"
                  aria-label={`Visit ${project.title}`}
                >
                  <VisitIcon project={project} size={14} />
                  {isSpecial ? project.title : 'Website'}
                </a>
              )}
            </div>
          </div>

          <p className="text-white/90 text-[13px] sm:text-sm leading-relaxed font-serif italic drop-shadow-md">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="text-[9px] uppercase tracking-wider px-2 py-1 bg-black/55 border border-white/20">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 px-5 sm:px-12 border-t border-border">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-sans font-black mb-4">SELECTED WORKS</h2>
          <div className="w-12 h-1 bg-accent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
