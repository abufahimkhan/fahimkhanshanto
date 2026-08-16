'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Code2, Smartphone, Globe, Zap } from 'lucide-react';
import meImage from '@/components/assets/me.jpg';

const About = () => {
  return (
    <section id="about" className="pt-8 pb-16 sm:py-24 relative overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 sm:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full max-w-xs sm:max-w-sm mx-auto lg:mx-0 rounded-[40px] overflow-hidden border border-white/10"
            style={{ aspectRatio: '1 / 1' }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent z-10" />
            <Image
              src={meImage}
              alt="Abu Fahim Khan"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold mb-6 sm:mb-8">ABOUT ME</h2>
            <div className="space-y-5 sm:space-y-6 text-base sm:text-xl text-white/70 font-light leading-relaxed">
              <p>
                Results-driven <span className="text-white font-medium">Web &amp; Mobile Application Developer and Engineer</span> with 4+ years of professional experience building scalable, high-performance applications.
              </p>

              <p>
                Experienced in building web, mobile and AI-enabled applications — including integrating AI APIs for content generation and assisted workflows, backend services, authentication, data persistence, and CI/CD deployment. I deliver end-to-end solutions where AI augments user experiences or automates complex flows.
              </p>

              <p>
                I work across the stack: from server-side architecture and backend services to polished web and mobile interfaces. I have intermediate system design experience, a strong focus on performance and reliability, and a practical approach to secure data flows.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {[
                { icon: <Code2 size={16} />, label: 'Web Development' },
                { icon: <Smartphone size={16} />, label: 'Mobile Apps' },
                { icon: <Globe size={16} />, label: 'AI Integration' },
                { icon: <Zap size={16} />, label: 'Backend Services' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs text-text-dim border border-border px-3 py-2">
                  <span className="text-accent">{icon}</span>
                  <span className="uppercase tracking-wider font-bold">{label}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-10">
              <div>
                <p className="text-3xl font-display font-bold text-accent">4+</p>
                <p className="text-xs uppercase tracking-widest text-white/40">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-accent">20+</p>
                <p className="text-xs uppercase tracking-widest text-white/40">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold text-accent">10+</p>
                <p className="text-xs uppercase tracking-widest text-white/40">Happy Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
