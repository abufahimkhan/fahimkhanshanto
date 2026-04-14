'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { User, Briefcase } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed top-0 left-0 right-0 lg:left-20 z-50 flex items-center justify-between px-12 py-6 backdrop-blur-sm bg-black/10 border-b border-border"
    >
      <Link href="/" className="text-sm font-sans font-black tracking-tighter hover:text-accent transition-colors">
        ABU FAHIM KHAN<span className="text-accent">.</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-text-dim">
        <Link href="#about" className="hover:text-white transition-colors flex items-center gap-1.5">
          <User size={12} />
          About
        </Link>
        <Link href="#projects" className="hover:text-white transition-colors flex items-center gap-1.5">
          <Briefcase size={12} />
          Works
        </Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
