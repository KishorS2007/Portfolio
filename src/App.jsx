import { Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';

// Lazy-load all sections for code splitting
const About = lazy(() => import('./sections/About'));
const Achievements = lazy(() => import('./sections/Achievements'));
const Skills = lazy(() => import('./sections/Skills'));
const LeetCode = lazy(() => import('./sections/LeetCode'));
const Projects = lazy(() => import('./sections/Projects'));
const Education = lazy(() => import('./sections/Education'));
const Contact = lazy(() => import('./sections/Contact'));
const Footer = lazy(() => import('./sections/Footer'));

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 border-2 border-white/10 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative bg-bg-primary min-h-screen">
      {/* Custom cursor — desktop only */}
      <CustomCursor />

      {/* Fixed Navbar */}
      <Navbar />

      {/* Page content */}
      <main>
        {/* Hero is not lazy — above the fold */}
        <Hero />

        {/* All below-fold sections lazy-loaded */}
        <Suspense fallback={<SectionLoader />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Achievements />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <LeetCode />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Education />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </main>
    </div>
  );
}
