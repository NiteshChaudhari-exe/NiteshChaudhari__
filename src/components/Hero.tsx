import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LightRays from './LightRays';
import './hero.css';

const roles = ['Full-Stack Developer', 'CyberSecurity Enthusiast', 'Open Source Contributor', 'Tech Blogger', 'UI/UX Designer','Problem Solver'];

export function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const isComplete = displayText === role;
    const isEmpty = displayText.length === 0;
    const timeout = setTimeout(() => {
      if (isDeleting && isEmpty) {
        setIsDeleting(false);
        setCurrentRole((previous) => (previous + 1) % roles.length);
      } else if (!isDeleting && isComplete) {
        setIsDeleting(true);
      } else {
        setDisplayText(role.substring(0, displayText.length + (isDeleting ? -1 : 1)));
      }
    }, isComplete ? 1800 : isDeleting ? 45 : 65);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section id="home" className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 pt-16">
      {/* LightRays background */}
      <div className="absolute inset-0 w-full h-[950px] top-0 left-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatePresence>
            <motion.h1
              key="hero-role"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="hero-title-perspective mb-4 min-h-[2.5rem] text-2xl font-semibold text-slate-200 sm:text-3xl"
            >
              <span className="sr-only">Full-stack developer and cybersecurity enthusiast.</span>
              <span
                aria-hidden="true"
                className="hero-title-extruded hero-title-rgb text-transparent bg-clip-text"
              >
                {displayText}
              </span>
              <span aria-hidden="true" className="hero-rgb-cursor animate-pulse">|</span>
            </motion.h1>

            <motion.div
              key="hero-description"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
              className="mb-8"
            >
              <p className="hero-copy-depth mx-auto max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                I build thoughtful, performant web applications with security and accessibility in mind—turning complex ideas into dependable digital experiences.
              </p>
            </motion.div>

            <motion.div
              key="hero-actions"
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="flex items-center justify-center gap-4 pt-10 flex-wrap"
            >
              <a
                href="#contact"
                className="min-h-12 min-w-48 px-8 py-3 text-white rounded-lg transition-all duration-900 hover:scale-105 active:scale-95 relative overflow-hidden hero-button-gradient flex items-center justify-center font-semibold focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-500"
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                className="min-h-12 min-w-48 px-8 py-3 border border-slate-600 text-slate-200 rounded-xl transition-all duration-300 hover:scale-105 hover:border-slate-400 hover:bg-white/5 active:scale-95 relative overflow-hidden hero-button-outline flex items-center justify-center font-semibold focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                View Work
              </a>
            </motion.div>

            <motion.div
              key="hero-socials"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="flex items-center justify-center gap-6 pt-10"
            >
              <a 
                href="https://github.com/NiteshChaudhari-exe/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-300 transition-all duration-300 hover:scale-125 hover:text-white"
                aria-label="GitHub"
              >
                <Github size={26} />
              </a>
              <a 
                href="https://www.linkedin.com/in/chaudhariniteshraj/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-300 transition-all duration-300 hover:scale-125 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin size={26} />
              </a>
              <a
                href="mailto:chaudharinitesh485@gmail.com"
                className="text-slate-300 transition-all duration-300 hover:scale-125 hover:text-white"
                aria-label="Email"
              >
                <Mail size={26} />
              </a>
            </motion.div>

            <motion.div
              key="hero-scroll"
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="pt-10"
            >
              <a href="#about" className="mt-5 inline-block text-slate-300 transition-colors hover:text-white" aria-label="Scroll to about section">
                <ArrowDown size={32} />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
