'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[10vh] sm:min-h-[70vh] flex flex-col justify-center px-5 sm:px-12 overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-accent text-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-8"
        >
          Available for New Projects
        </motion.div>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-[clamp(3rem,15vw,120px)] font-sans font-extrabold leading-[0.85] tracking-tighter mb-10 sm:mb-12 uppercase"
        >
          ABU<br />
          FAHIM<span className="text-accent">.</span>
        </motion.h1>

        <div className="flex flex-col md:flex-row gap-8 sm:gap-12 items-start">
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-xl md:text-2xl text-text-dim max-w-md font-serif italic leading-relaxed"
          >
            Web, Mobile, and AI application developer specializing in high-performance SaaS applications,
            real-time interfaces, and system architecture.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex gap-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-2 border border-border px-5 sm:px-6 py-3 text-xs uppercase tracking-widest font-bold hover:border-accent transition-all duration-300"
            >
              View Works
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
