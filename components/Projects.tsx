'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Gitlab } from 'lucide-react';
import Image, { StaticImageData } from 'next/image';

import magicImg from '@/components/assets/magic.png';
import saleboticImg from '@/components/assets/salesbotics.png';
import journeyImg from '@/components/assets/journey.png';
import courseCreatorImg from '@/components/assets/course-creator.png';
import dashboardImg from '@/components/assets/dashboard.png';
import deploystechImg from '@/components/assets/deploysteh.png';
import roamingBangladeshImg from '@/components/assets/roaming-bangladesh.png';
import powerGymImg from '@/components/assets/power-gym.png';
import medicalPlusImg from '@/components/assets/medical-plus.png';
import svelteDatePickerImg from '@/components/assets/svelte-date-picker.png';
import fastBasketImg from '@/components/assets/fast-basket.png';
import techwoozyImg from '@/components/assets/techwoozy.png';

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
    tags: ['Web & Mobile', 'AI', 'Realtime', 'SaaS'],
    link: 'https://magicmind.me',
    image: magicImg,
  },
  {
    title: 'Journey Creator',
    company: 'MagicMind App',
    description: 'Interactive learning journey creation tool used to design structured educational paths with collaborative editing.',
    tags: ['Web & Mobile', 'AI', 'Collaboration'],
    link: 'https://apps.magicmind.me/journey-creator-web-v3/',
    image: journeyImg,
  },
  {
    title: 'Course Creator',
    company: 'MagicMind App',
    description: 'AI-powered course creation platform with collaborative editing and realtime content generation.',
    tags: ['AI', 'Realtime', 'Authoring'],
    link: 'https://apps.magicmind.me/course-creator/',
    image: courseCreatorImg,
  },
  {
    title: 'Dashboard',
    company: 'MagicMind App',
    description: 'Central analytics and management dashboard for the MagicMind platform ecosystem.',
    tags: ['Web & Mobile', 'Analytics', 'Realtime'],
    link: 'https://apps.magicmind.me/dashboard/',
    image: dashboardImg,
  },

  // Dev Design Grow projects (keep near top)
  {
    title: 'BotLite',
    company: 'Dev Design Grow',
    description: 'Web-based admin console for managing chatbot knowledge, testing routing, and reviewing backend health for AI chatbots.',
    tags: ['Web & Mobile', 'AI', 'Admin'],
    link: 'http://3.70.226.136/',
    github: 'https://github.com/Wameed-AlBarq/botline',
    image: techwoozyImg,
  },
  {
    title: 'HMS — Hospital Management System',
    company: 'Dev Design Grow',
    description: 'Outpatient & clinic management with appointments, prescriptions, invoices, queueing, staff, rooms/beds, branches and early GCC adapters. Includes enterprise tenancy and audit screens.',
    tags: ['Web & Mobile', 'Healthcare', 'Enterprise'],
    link: 'https://hms.devdesigngrow.com/',
    github: 'https://github.com/Wameed-AlBarq/hms-',
    image: medicalPlusImg || dashboardImg,
  },

  // Personal / other projects
  {
    title: 'Fast Basket',
    company: 'Personal Project',
    description:
      'FAST BASKET is a full-stack e-commerce MVP with a responsive Next.js storefront, an asynchronous FastAPI service, PostgreSQL persistence, JWT authentication, inventory-aware Cash on Delivery checkout, administrator tooling, local file uploads, automated tests, and Docker-first development.',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'AI'],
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

const CardTitleIcon = ({ project }: { project: Project }) => {
  if (project.isGithubCard) return <Github size={20} className="text-text-dim" />;
  if (project.isGitlabCard) return <Gitlab size={20} className="text-orange-500" />;
  return null;
};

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
  const [isHovered, setIsHovered] = useState(false);
  const isSpecial = project.isGithubCard || project.isGitlabCard;
  const specialBg = project.isGitlabCard ? 'bg-orange-500/10' : 'bg-white/5';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="editorial-card overflow-hidden min-h-[220px] flex flex-col justify-end cursor-pointer"
      style={project.image ? { background: 'transparent' } : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background image */}
      {project.image && (
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={project.image as any}
              alt=""
              fill
              className="object-cover"
              style={{
                transform: isHovered ? 'scale(1.03)' : 'scale(1)',
                filter: 'blur(0px)',
                opacity: 1,
                transition: 'transform 700ms ease, filter 700ms ease, opacity 700ms ease',
              }}
              aria-hidden="true"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/30"
            style={{ opacity: isHovered ? 0.35 : 0.25, transition: 'opacity 600ms ease' }}
          />
        </div>
      )}

      {/* GitHub / GitLab card background */}
      {isSpecial && (
        <div className="absolute inset-0 z-0">
          <div className={`absolute inset-0 ${specialBg}`} />
        </div>
      )}

      {/* Default content — hidden by default, we show text only on hover */}
      <div
        className="relative z-10"
        style={{ opacity: 0, transition: 'opacity 400ms ease', pointerEvents: 'none' }}
      >
        {/* left intentionally blank: description and tags are shown only in hover overlay */}
      </div>

      {/* Hover overlay — show full text + visit link on hover */}
      <div
        className="absolute inset-0 z-20 flex flex-col justify-end p-6"
        style={{ opacity: isHovered ? 1 : 0, transition: 'opacity 250ms ease', pointerEvents: isHovered ? 'auto' : 'none' }}
      >
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-accent mb-1 font-bold">{project.company}</p>
            <h3 className="text-3xl font-sans font-extrabold drop-shadow-lg flex items-center gap-2">
              <HoverTitleIcon project={project} />
              {project.title}
            </h3>
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold border border-white/40 px-3 py-2 hover:border-accent hover:text-accent transition-colors"
              aria-label="Visit project"
            >
              <VisitIcon project={project} size={14} />
              Visit
            </a>
          )}
        </div>

        <p className="text-text-dim text-sm leading-relaxed my-4 font-serif italic">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="text-[9px] uppercase tracking-wider px-2 py-1 bg-black/30 border border-border">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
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
