import React from 'react';
import { motion } from 'framer-motion';

const TECH_ITEMS = [
  'TypeScript',
  'React.js',
  'Node.js & Express',
  'Go (Golang)',
  'Google Cloud Platform',
  'Firebase',
  'Docker & Containers',
  'PostgreSQL',
  'Redis Streams',
  'Vite & Tooling',
  'Tailwind CSS',
  'Distributed Systems',
  'Application Security',
];

export const MarqueeTicker: React.FC = () => {
  return (
    <div className="w-full overflow-hidden border-b border-neutral-800/80 pb-6 select-none relative">
      {/* Subtle fade edges for smooth transition */}
      <div className="absolute left-0 top-0 bottom-6 w-16 sm:w-24 bg-gradient-to-r from-[#08080A] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-6 w-16 sm:w-24 bg-gradient-to-l from-[#08080A] to-transparent z-10 pointer-events-none" />

      <div className="flex items-center gap-6">
        <div className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-400 shrink-0 pl-4 sm:pl-6 hidden md:block">
          Ecosystem:
        </div>

        <motion.div
          className="flex items-center gap-8 shrink-0"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            duration: 28,
            ease: 'linear',
          }}
        >
          {/* Double items for seamless infinite loop */}
          {[...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-8 text-xs sm:text-sm font-mono font-medium text-neutral-300 hover:text-white transition-colors cursor-default whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-orange-500/70 text-xs">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
