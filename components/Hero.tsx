'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const CodingVisual = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
    transition={{ delay: 0.45, duration: 1, ease: 'easeOut' }}
    className="hero-visual"
    aria-hidden="true"
  >
    <div className="hero-visual-grid" />
    <div className="hero-glow hero-glow-one" />
    <div className="hero-glow hero-glow-two" />

    <div className="code-orbit code-orbit-outer">
      <span className="orbit-token orbit-token-code">{'</>'}</span>
      <span className="orbit-token orbit-token-api">API</span>
      <span className="orbit-token orbit-token-ai">AI</span>
    </div>
    <div className="code-orbit code-orbit-inner" />

    <div className="code-cube-stage">
      <div className="code-cube">
        <div className="code-cube-face code-cube-front">
          <div className="code-window-bar">
            <span />
            <span />
            <span />
            <strong>build.ts</strong>
          </div>
          <div className="code-window-body">
            <div><em>01</em><span className="code-violet">const</span> <span className="code-white">developer</span> = {'{'}</div>
            <div><em>02</em>&nbsp;&nbsp;<span className="code-cyan">stack</span>: [<span className="code-green">&apos;web&apos;</span>, <span className="code-green">&apos;mobile&apos;</span>],</div>
            <div><em>03</em>&nbsp;&nbsp;<span className="code-cyan">backend</span>: <span className="code-violet">true</span>,</div>
            <div><em>04</em>&nbsp;&nbsp;<span className="code-cyan">ai</span>: <span className="code-green">&apos;integrated&apos;</span>,</div>
            <div><em>05</em>{'};'}</div>
            <div className="code-spacer"><em>06</em></div>
            <div><em>07</em><span className="code-violet">await</span> <span className="code-white">ship</span>(developer);</div>
            <div className="code-cursor-line"><em>08</em><span className="code-cursor" /></div>
          </div>
        </div>

        <div className="code-cube-face code-cube-back">
          <span>01</span>
        </div>
        <div className="code-cube-face code-cube-right">
          <span>AI</span>
        </div>
        <div className="code-cube-face code-cube-left">
          <span>API</span>
        </div>
        <div className="code-cube-face code-cube-top">
          <span>{'{ }'}</span>
        </div>
        <div className="code-cube-face code-cube-bottom" />
      </div>
    </div>

    <div className="code-satellite code-satellite-left">
      <span className="satellite-dot" />
      SYSTEM ONLINE
    </div>
    <div className="code-satellite code-satellite-right">
      <span>98%</span>
      PERFORMANCE
    </div>
    <div className="hero-scan-line" />
  </motion.div>
);

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] flex flex-col justify-center px-5 sm:px-12 py-12 sm:py-16 overflow-hidden">
      <div className="container mx-auto relative z-10 grid xl:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)] gap-10 xl:gap-12 items-center">
        <div className="relative z-10">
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
            className="text-[clamp(4rem,10vw,112px)] font-sans font-extrabold leading-[0.84] tracking-tighter mb-9 sm:mb-11 uppercase"
          >
            ABU<br />
            FAHIM<span className="text-accent">.</span>
          </motion.h1>

          <div className="flex flex-col xl:flex-row gap-7 xl:gap-9 items-start xl:items-center">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base sm:text-xl text-text-dim max-w-md font-serif italic leading-relaxed"
            >
              Full-stack web, mobile, and AI application developer building high-performance products,
              backend systems, real-time experiences, and production-ready architecture.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex gap-4 shrink-0"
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

        <CodingVisual />
      </div>
    </section>
  );
};

export default Hero;
