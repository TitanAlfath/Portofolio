import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus, Terminal, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../services/api.js';
import { Experience, Project, UserProfile } from '../types/index.js';
import { PillButton } from '../components/common/PillButton.js';
import { NAV_ITEMS } from '../components/common/Navbar.js';
import { MarqueeTicker } from '../components/common/MarqueeTicker.js';
import { useAuth } from '../hooks/useAuth.js';
import { DEFAULT_FALLBACK_PROFILE } from '../services/api.js';
import { computeHeroStats, DEFAULT_HERO_QUOTE } from '../utils/portfolioStats.js';

export const HomePage: React.FC = () => {
  const location = useLocation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_FALLBACK_PROFILE);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAdmin } = useAuth();

  useEffect(() => {
    async function loadData() {
      try {
        const overview = await api.getOverview();
        const validProjects = Array.isArray(overview.projects) ? overview.projects : [];
        setAllProjects(validProjects);
        setProjects(validProjects.slice(0, 3));
        setExperiences(Array.isArray(overview.experiences) ? overview.experiences : []);
        setProfile(overview.profile);
      } catch (err) {
        console.error('Failed to load home data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const userProfile = profile && typeof profile === 'object' && profile.fullName ? profile : DEFAULT_FALLBACK_PROFILE;
  const heroStats = computeHeroStats(userProfile, allProjects, experiences);
  const heroQuote = userProfile.heroQuote?.trim() || DEFAULT_HERO_QUOTE;

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. HERO POSTER CONTAINER (EDITORIAL MAGAZINE STYLE WITH GIANT BACKGROUND "PORTFOLIO") */}
      <section className="relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#070709] border border-neutral-800/80 shadow-2xl">
        {/* Deep Warm Ember / Orange Ambient Radial Glow behind the cutout portrait */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,_rgba(234,88,12,0.42)_0%,_rgba(180,60,10,0.22)_35%,_rgba(7,7,9,0)_72%)]" />

        {/* MOBILE-ONLY: Photo as Elegant Ambient Background Watermark */}
        {userProfile.avatarUrl && (
          <div className="lg:hidden absolute inset-0 flex items-end justify-center pointer-events-none select-none overflow-hidden z-0">
            <img
              src={userProfile.avatarUrl}
              alt=""
              aria-hidden="true"
              style={{
                maskImage: 'linear-gradient(to bottom, black 35%, rgba(0, 0, 0, 0.7) 60%, rgba(0, 0, 0, 0.15) 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 35%, rgba(0, 0, 0, 0.7) 60%, rgba(0, 0, 0, 0.15) 85%, transparent 100%)',
              }}
              className="w-auto h-[460px] sm:h-[540px] max-w-none object-contain opacity-35 filter contrast-105"
            />
            {/* Dark gradient overlay on mobile for 100% crisp typography readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-[#070709]/40" />
          </div>
        )}

        {/* Integrated Top Navigation Header */}
        <div className="relative z-40 pt-5 sm:pt-6 px-6 sm:px-10 flex items-center justify-between border-b border-white/5 pb-4">
          {/* Top Left: Role Title */}
          <div className="flex items-center text-left select-none">
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-orange-500 uppercase">
              SOFTWARE ARCHITECT
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm text-neutral-300">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`transition-colors tracking-wide ${
                    active ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Top Right: Available for Freelance / Contract + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white transition-colors group"
            >
              <span className="hidden sm:inline">AVAILABLE FOR FREELANCE</span>
              <span className="sm:hidden">CONTACT</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-neutral-300 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-orange-500" /> : <Menu className="w-5 h-5 text-neutral-300" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden relative z-50 mx-4 sm:mx-6 mt-3 p-4 rounded-2xl bg-[#0e0e12]/95 backdrop-blur-xl border border-neutral-800 shadow-2xl space-y-2">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-orange-500/10 text-orange-400 font-bold'
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-xs font-mono uppercase tracking-wider text-orange-400 hover:text-orange-300 font-semibold"
            >
              Contact ↗
            </Link>
          </div>
        )}

        {/* Hero Body with Editorial Layout & Warm Ambient Glow */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10 pb-6 sm:pb-8 min-h-[580px] sm:min-h-[640px] flex flex-col justify-between">
          
          {/* THREE-COLUMN EDITORIAL CONTENT (Left Bio, Center Cutout Portrait, Right Stats) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end flex-1">
            
            {/* Left Column: Greeting, Big Stacked Name, Headline, Bio */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-4 pb-2 sm:pb-4 lg:pb-6 z-20"
            >
              <div className="space-y-1">
                <span className="font-script text-2xl sm:text-3xl text-orange-400 font-semibold italic block tracking-wide">
                  Hello, I'm
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.92]">
                  {userProfile.fullName ? (
                    userProfile.fullName.split(' ').map((word, i) => (
                      <span key={i} className="block">{word}</span>
                    ))
                  ) : (
                    <>
                      <span className="block">TITAN</span>
                      <span className="block">ALFATAH</span>
                    </>
                  )}
                </h1>
              </div>

              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-bold text-orange-500 uppercase tracking-wider font-mono">
                  {(userProfile.title || 'FULL-STACK ENGINEER & SOFTWARE ARCHITECT')
                    .replace(/senior\s+/gi, '')
                    .toUpperCase()}
                </p>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-xs font-normal">
                  {userProfile.bioHeadline || 'Membangun sistem terdistribusi berskala besar, arsitektur cloud berkinerja tinggi, dan pengalaman digital dengan presisi rekayasa.'}
                </p>
              </div>
            </motion.div>

            {/* Center Column (Desktop Only): Sharp Portrait Cutout in front with Smooth Feathered Bottom */}
            <div className="hidden lg:flex lg:col-span-4 justify-center items-end relative z-10 select-none h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="relative flex items-end justify-center w-full"
              >
                {userProfile.avatarUrl ? (
                  <div className="relative flex items-end justify-center">
                    {/* Pure cutout photo strictly following body contours — NO box/frame artifacts */}
                    <img
                      src={userProfile.avatarUrl}
                      alt={userProfile.fullName || 'Titan Alfatah'}
                      style={{
                        maskImage: 'linear-gradient(to bottom, black 65%, rgba(0, 0, 0, 0.8) 78%, rgba(0, 0, 0, 0.3) 88%, transparent 98%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 65%, rgba(0, 0, 0, 0.8) 78%, rgba(0, 0, 0, 0.3) 88%, transparent 98%)',
                      }}
                      className="w-auto h-80 sm:h-[420px] md:h-[480px] lg:h-[520px] max-w-full object-contain pointer-events-none select-none transition-all duration-300"
                    />
                  </div>
                ) : (
                  /* Pure Cutout Silhouette with Feathered Bottom */
                  <div
                    style={{
                      maskImage: 'linear-gradient(to bottom, black 68%, rgba(0, 0, 0, 0.3) 88%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 68%, rgba(0, 0, 0, 0.3) 88%, transparent 100%)',
                    }}
                    className="w-auto h-80 sm:h-[420px] md:h-[480px] flex items-end justify-center relative"
                  >
                    <svg
                      className="w-64 sm:w-80 h-80 sm:h-[420px] md:h-[480px] text-neutral-800/80 drop-shadow-[0_15px_30px_rgba(234,88,12,0.2)]"
                      viewBox="0 0 200 240"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M100 20 C75 20, 55 40, 55 68 C55 95, 75 115, 100 115 C125 115, 145 95, 145 68 C145 40, 125 20, 100 20 Z" />
                      <path d="M25 240 C25 170, 55 140, 100 140 C145 140, 175 170, 175 240 Z" />
                    </svg>
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070709] to-transparent pointer-events-none" />
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column: Star Quote & Stacked Numerical Stats */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-4 sm:space-y-6 pb-4 sm:pb-6 z-20 lg:pl-6"
            >
              {/* Star Quote */}
              <div className="flex items-start gap-3 max-w-[260px]">
                <div className="w-6 h-6 rounded-full border border-orange-800/50 flex items-center justify-center shrink-0 text-orange-500 text-xs">
                  ✦
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-snug font-sans">
                  {heroQuote}
                </p>
              </div>

              {/* Stacked / Responsive Numerical Stats with Clean Dividers */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:flex lg:flex-col lg:space-y-4 pt-4 border-t border-white/10 w-full lg:max-w-[220px]">
                <div className="flex flex-col lg:flex-row items-start lg:items-baseline justify-between gap-1 lg:gap-4">
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-black text-orange-500 font-mono tracking-tight">
                    {heroStats.yearsExperience}
                  </span>
                  <span className="text-[9px] sm:text-[10px] lg:text-xs font-mono uppercase text-neutral-400 lg:text-right leading-tight">
                    YEARS<br className="hidden sm:inline" /> EXPERIENCE
                  </span>
                </div>

                <div className="flex flex-col lg:flex-row items-start lg:items-baseline justify-between gap-1 lg:gap-4 border-l lg:border-l-0 lg:border-t border-white/10 pl-2 lg:pl-0 lg:pt-4">
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-black text-orange-500 font-mono tracking-tight">
                    {heroStats.projectsCompleted}
                  </span>
                  <span className="text-[9px] sm:text-[10px] lg:text-xs font-mono uppercase text-neutral-400 lg:text-right leading-tight">
                    PROJECTS<br className="hidden sm:inline" /> COMPLETED
                  </span>
                </div>

                <div className="flex flex-col lg:flex-row items-start lg:items-baseline justify-between gap-1 lg:gap-4 border-l lg:border-l-0 lg:border-t border-white/10 pl-2 lg:pl-0 lg:pt-4">
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-black text-orange-500 font-mono tracking-tight">
                    {heroStats.happyClients}
                  </span>
                  <span className="text-[9px] sm:text-[10px] lg:text-xs font-mono uppercase text-neutral-400 lg:text-right leading-tight">
                    HAPPY<br className="hidden sm:inline" /> CLIENTS
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SECTION DIVIDER: "SELECTED PROJECTS" */}
      <div className="flex items-center justify-between pt-2 pb-2 border-b border-neutral-800/80">
        <span className="text-xs sm:text-sm font-mono uppercase tracking-widest text-neutral-200 font-bold">
          SELECTED PROJECTS
        </span>
        <div className="flex-1 mx-6 h-[1px] bg-neutral-800/80 hidden sm:block" />
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors group"
        >
          <span>VIEW ALL PROJECTS</span>
          <ArrowUpRight className="w-4 h-4 text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

      {/* 3. INFINITE GLIDING MARQUEE TICKER (ANIMATED ECOSYSTEM) */}
      <section className="pt-0">
        <MarqueeTicker />
      </section>

      {/* 4. "BEHIND THE ARCHITECTURE" SECTION (SCROLL REVEAL) */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="pt-2 sm:pt-4"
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
              I'm a software architect and UI/UX creator focused on building clean, intuitive interfaces that solve real-world problems. Engineering with global production rigor.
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

      {/* 5. REAL SHOWCASE WORK (ANIMATED ON SCROLL & HOVER) */}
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
