import { Hero } from './components/Hero';
import React, { Suspense, useEffect } from 'react';
import { ToastContainer } from './components/Toast';
import { SEO } from './components/SEO';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageSection } from './components/PageSection';
import { motion } from 'framer-motion';
import './components/pageTransitions.css';
const About = React.lazy(() => import('./components/About').then(m => ({ default: m.About })));
const Skills = React.lazy(() => import('./components/Skills').then(m => ({ default: m.Skills })));
const Projects = React.lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })));
const Contact = React.lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));
const Navigation = React.lazy(() => import('./components/Navigation').then(m => ({ default: m.Navigation })));
const Footer = React.lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const ScrollToTop = React.lazy(() => import('./components/ScrollToTop').then(m => ({ default: m.ScrollToTop })));

export default function App() {
  useEffect(() => {
    // Scroll to top on refresh
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    // Ensure smooth scroll behavior is set
    document.documentElement.style.scrollBehavior = 'smooth';

    // Polyfill for browsers that don't support smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e: Event) {
        const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }
        }
      });
    });

    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <ErrorBoundary>
      <SEO />
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-50 focus:p-4 focus:bg-blue-600 focus:text-white focus:rounded-b-lg"
      >
        Skip to main content
      </a>
      <Suspense fallback={<div className="flex h-screen w-full items-center justify-center bg-gray-900 text-white">Loading...</div>}>
        <ToastContainer />
        <motion.div
          className="min-h-screen bg-slate-950 text-slate-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navigation />
          <main id="main-content" role="main">
            <Hero />
            <PageSection
              id="about"
              className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 py-24"
              delay={0}
            >
              <About />
            </PageSection>
            <PageSection
              id="skills"
              className="relative overflow-hidden bg-slate-900 py-24"
              delay={1}
            >
              <Skills />
            </PageSection>
            <PageSection
              id="projects"
              className="relative overflow-hidden bg-slate-950 py-24"
              delay={2}
            >
              <Projects />
            </PageSection>
            <PageSection
              id="contact"
              className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 py-24"
              delay={3}
            >
              <Contact />
            </PageSection>
          </main>
          <Footer />
          <ScrollToTop />
        </motion.div>
      </Suspense>
    </ErrorBoundary>
  );
}