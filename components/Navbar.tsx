'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { User, Briefcase, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed top-0 left-0 right-0 lg:left-20 z-50 flex items-center justify-between px-4 sm:px-8 lg:px-12 py-5 sm:py-6 backdrop-blur-sm bg-black/10 border-b border-border"
      >
        <Link href="/" className="text-xs sm:text-sm font-sans font-black tracking-tighter hover:text-accent transition-colors">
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

        <button
          className="md:hidden text-text-dim hover:text-accent transition-colors p-1"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[65px] left-0 right-0 z-40 bg-black/95 backdrop-blur-sm border-b border-border px-6 py-4 flex flex-col gap-1 md:hidden"
          >
            <Link
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-text-dim hover:text-accent transition-colors py-3 border-b border-border/50"
            >
              <User size={12} />
              About
            </Link>
            <Link
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-text-dim hover:text-accent transition-colors py-3"
            >
              <Briefcase size={12} />
              Works
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
