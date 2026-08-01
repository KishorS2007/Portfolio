import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';

const TechnologyConstellation = lazy(() => import('../components/three/TechnologyConstellation'));

export default function MasteringTechnologies() {
  return (
    <section id="technologies" className="relative w-full min-h-screen flex items-center bg-[#050505] overflow-hidden py-24">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[150px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[400px] bg-blue-900/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Column: Text */}
        <motion.div 
          className="flex flex-col gap-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#a855f7] font-bold tracking-[0.2em] text-sm uppercase">
            Engineering Constellation
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Technologies I Use <br />
            <span className="text-[#818cf8]">To Build Solutions</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
            These technologies are tools that I combine to build complete software systems. With a strong engineering mindset focused on problem-solving and system design, I orchestrate them into robust, scalable solutions.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <div className="w-1 h-8 bg-[#a855f7] rounded-full"></div>
            <span className="text-[#a855f7] font-medium text-lg">
              Turning ideas into impact.
            </span>
          </div>
        </motion.div>

        {/* Right Column: Technology Constellation */}
        <motion.div 
          className="relative w-full aspect-square max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <div className="absolute inset-0">
            <Suspense fallback={null}>
              <TechnologyConstellation />
            </Suspense>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
