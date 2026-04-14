'use client';

import { MapPin, Mail, Linkedin, Github, Gitlab } from 'lucide-react';

const links = [
  {
    icon: <MapPin size={13} />,
    label: 'Location',
    display: 'Dhaka, BD',
    href: null,
  },
  {
    icon: <Mail size={13} />,
    label: 'Email',
    display: 'abufahimkhan1@gmail.com',
    href: 'mailto:abufahimkhan1@gmail.com',
  },
  {
    icon: <Linkedin size={13} />,
    label: 'LinkedIn',
    display: '/abu-fahim-khan',
    href: 'https://linkedin.com/in/abu-fahim-khan',
  },
  {
    icon: <Github size={13} />,
    label: 'GitHub',
    display: '/abufahimkhan',
    href: 'https://github.com/abufahimkhan',
  },
  {
    icon: <Gitlab size={13} />,
    label: 'GitLab',
    display: '/abufahimkhan1',
    href: 'https://gitlab.com/abufahimkhan1',
  },
];

const Contact = () => {
  return (
    <section id="contact">
      <h3 className="text-[11px] uppercase tracking-[0.1em] text-accent font-bold mb-8">Connect</h3>
      <div className="space-y-1">
        {links.map(({ icon, label, display, href }) => (
          <div key={label} className="flex justify-between items-center gap-3 py-3 border-b border-border text-[12px]">
            <span className="text-text-dim flex items-center gap-2 shrink-0">
              <span className="text-accent">{icon}</span>
              {label}
            </span>
            {href ? (
              <a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="font-medium hover:text-accent transition-colors text-right break-all"
              >
                {display}
              </a>
            ) : (
              <span className="font-medium text-right">{display}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Contact;
