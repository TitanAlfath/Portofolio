import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../services/api.js';
import { Project, UserProfile } from '../types/index.js';
import { PillButton } from '../components/common/PillButton.js';
import { Navbar } from '../components/common/Navbar.js';
import { MarqueeTicker } from '../components/common/MarqueeTicker.js';
import { useAuth } from '../hooks/useAuth.js';
import { DEFAULT_FALLBACK_PROFILE } from '../services/api.js';

export const HomePage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_FALLBACK_PROFILE);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();

  useEffect(() => {
    async function loadData() {
      try {
        const [projectsData, profileData] = await Promise.all([
          api.getProjects(),
          api.getProfile(),
        ]);
        setProjects(Array.isArray(projectsData) ? projectsData.slice(0, 3) : []);
        setProfile(profileData);
      } catch (err) {
        console.error('Failed to load home data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const SPECIALIZATIONS = [
    { num: '#01', label: 'Brand & System Strategy' },
    { num: '#02', label: 'Cloud Architecture' },
    { num: '#03', label: 'Full-Stack Systems' },
    { num: '#04', label: 'Application Security' },
  ];

  return (
    <div className="space-y-14 sm:space-y-20">
      {/* 1. HERO CONTAINER (FOLIOBLOX STYLE WITH INTEGRATED HEADER & WARM AMBER GLOW) */}
      <section className="relative w-full rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#121215] border border-neutral-800/80 shadow-2xl">
        {/* Rich Warm Amber/Orange Radial Atmosphere */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_15%,_rgba(234,88,12,0.48)_0%,_rgba(154,52,18,0.22)_40%,_rgba(18,18,21,0)_75%)]" />

        {/* Integrated Top Navigation inside the Hero Container */}
        <Navbar embedded={true} />

        {/* Hero Body Content */}
        <div className="relative z-10 px-6 sm:px-12 md:px-14 pt-10 sm:pt-16 pb-10 sm:pb-14 flex flex-col justify-between min-h-[520px] sm:min-h-[580px]">
          {/* Main 3-Column Visual Layout (Headline, PNG Cutout Profile Image, Statement) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            {/* Left Column: Role & Title with entrance animation */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-2 z-20"
            >
              <span className="text-xs sm:text-sm font-medium text-neutral-300 tracking-wide block">
                Hey, I'm
              </span>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                Titan<br />
                Alfatah<span className="text-orange-500">.</span>
              </h1>
            </motion.div>

            {/* Center Column: Cutout PNG Profile Photo without Card Box + Subtle Floating Animation & Feathered Bottom Edge */}
            <div className="lg:col-span-4 flex justify-center items-end py-4 lg:py-0 relative select-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -8, 0],
                }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.15 },
                  scale: { duration: 0.8, delay: 0.15 },
                  y: { repeat: Infinity, duration: 6, ease: 'easeInOut' },
                }}
                className="relative flex items-end justify-center w-full"
              >
                {profile?.avatarUrl ? (
                  <div className="relative flex items-end justify-center">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.fullName || 'Titan Alfatah'}
                      style={{
                        maskImage: 'linear-gradient(to bottom, black 52%, rgba(0, 0, 0, 0.95) 68%, rgba(0, 0, 0, 0.65) 82%, rgba(0, 0, 0, 0.2) 94%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 52%, rgba(0, 0, 0, 0.95) 68%, rgba(0, 0, 0, 0.65) 82%, rgba(0, 0, 0, 0.2) 94%, transparent 100%)',
                      }}
                      className="w-auto h-72 sm:h-84 md:h-[390px] max-w-full object-contain filter drop-shadow-[0_20px_35px_rgba(234,88,12,0.3)] transition-all duration-300"
                    />
                    {/* Soft progressive backdrop-blur overlay to feather the bottom edge */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none backdrop-blur-[4px]"
                      style={{
                        maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.4) 40%, black 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.4) 40%, black 100%)',
                      }}
                    />
                    {/* Soft ambient bottom gradient color fade matching hero background */}
                    <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[#121215] via-[#121215]/70 to-transparent pointer-events-none" />
                  </div>
                ) : (
                  /* Pure Cutout Silhouette with Feathered Bottom */
                  <div
                    style={{
                      maskImage: 'linear-gradient(to bottom, black 68%, rgba(0, 0, 0, 0.3) 88%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 68%, rgba(0, 0, 0, 0.3) 88%, transparent 100%)',
                    }}
                    className="w-auto h-72 sm:h-84 md:h-[390px] flex items-end justify-center relative"
                  >
                    <svg
                      className="w-56 sm:w-68 h-72 sm:h-84 md:h-[390px] text-neutral-800/80 drop-shadow-[0_15px_30px_rgba(234,88,12,0.2)]"
                      viewBox="0 0 200 240"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M100 20 C75 20, 55 40, 55 68 C55 95, 75 115, 100 115 C125 115, 145 95, 145 68 C145 40, 125 20, 100 20 Z" />
                      <path d="M25 240 C25 170, 55 140, 100 140 C145 140, 175 170, 175 240 Z" />
                    </svg>
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#121215] to-transparent pointer-events-none" />
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column: Editorial Quote & Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 lg:pl-6 space-y-3 z-20"
            >
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                Great architecture should feel invisible.
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                From scalable cloud systems to high-performance web applications, I design and engineer software that connects, performs, and converts.
              </p>
            </motion.div>
          </div>

          {/* Bottom Hero Grid: 4 Numbered Specializations Staggered */}
          <div className="pt-12 sm:pt-16 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {SPECIALIZATIONS.map((spec, idx) => (
              <motion.div
                key={spec.num}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 + idx * 0.1 }}
                className="space-y-1"
              >
                <span className="text-[11px] font-mono text-orange-500 font-bold block">
                  {spec.num}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white tracking-tight block">
                  {spec.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INFINITE GLIDING MARQUEE TICKER (ANIMATED ECOSYSTEM) */}
      <section className="pt-2">
        <MarqueeTicker />
      </section>

      {/* 3. "BEHIND THE ARCHITECTURE" SECTION (SCROLL REVEAL) */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pt-4 sm:pt-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Title */}
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-orange-500 block">
              Behind the Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
              Shaping Experiences That<br />
              Make Life Simpler
            </h2>
          </div>

          {/* Right Description & Action */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              I'm a software architect focused on building clean, intuitive interfaces that solve real-world problems. Based in Indonesia, engineering with global production rigor.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="text-xs font-mono text-neutral-400">
                Let's Build Something Meaningful Together
              </span>
              <PillButton to="/contact" variant="orange">
                Get in touch
              </PillButton>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 4. REAL SHOWCASE WORK (ANIMATED ON SCROLL & HOVER) */}
      <section className="space-y-6 pt-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline justify-between border-b border-neutral-800 pb-3"
        >
          <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold">
            Featured Projects & Engineering Artifacts
          </span>
          <Link
            to="/projects"
            className="text-xs text-neutral-400 hover:text-white transition-colors inline-flex items-center gap-1 font-mono"
          >
            <span>View all projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        {/* Display real projects if any exist; otherwise clean authentic empty state */}
        {loading ? (
          <div className="py-20 text-center font-mono text-xs text-neutral-500">
            Loading verified projects...
          </div>
        ) : projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-12 sm:p-16 rounded-[32px] bg-[#121215] border border-neutral-800 text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mx-auto text-neutral-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-white">Project Showcase Curating</h3>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto leading-relaxed">
                Koleksi proyek nyata sedang dikurasi dan akan segera dipublikasikan.
              </p>
            </div>
            {isAdmin && (
              <div className="pt-2">
                <Link
                  to="/admin/projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-mono text-xs font-semibold transition-colors shadow-lg hover:shadow-orange-500/25"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Proyek via CMS</span>
                </Link>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  to={`/projects/${item.slug}`}
                  className="group block rounded-3xl overflow-hidden bg-[#121215] border border-neutral-800/80 hover:border-neutral-600 transition-all duration-300 shadow-xl h-full"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-900 relative">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105 brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-transparent opacity-90" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-600 text-white font-semibold inline-block mb-2">
                        {item.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold leading-snug group-hover:text-orange-400 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 pt-3 border-t border-neutral-800/80">
                      <span className="text-neutral-400">{item.status}</span>
                      <span className="text-orange-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Case study →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
