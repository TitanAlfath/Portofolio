import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, ShieldCheck, Cpu } from 'lucide-react';
import { api } from '../services/api.js';
import { Project } from '../types/index.js';
import { PillButton } from '../components/common/PillButton.js';
import { Navbar } from '../components/common/Navbar.js';

export const HomePage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await api.getProjects();
        setProjects(Array.isArray(data) ? data.slice(0, 3) : []);
      } catch (err) {
        console.error('Failed to load projects:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  // Curated showcase visuals matching the exact reference style (3 editorial cards)
  const fallbackShowcases = [
    {
      id: 'showcase-1',
      title: 'Distributed Cloud Mesh & High-Throughput Gateway',
      category: 'Cloud Architecture',
      slug: 'distributed-event-mesh',
      summary: 'Event-driven message routing infrastructure handling 50k+ req/sec with sub-millisecond p99 latency.',
      imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'showcase-2',
      title: 'Minimalist Engineering Systems & Audio Pipeline',
      category: 'Full-Stack Systems',
      slug: 'enterprise-rbac-gateway',
      summary: 'Real-time collaborative audio streaming platform and identity infrastructure built on WebSockets.',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'showcase-3',
      title: 'Digital Identity Hub & Cryptographic Vault',
      category: 'Application Security',
      slug: 'distributed-event-mesh',
      summary: 'Hardware-backed zero-trust authentication gateway designed for mission-critical enterprise environments.',
      imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const showcaseItems = projects.length >= 3 ? projects : fallbackShowcases;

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
          {/* Main 3-Column Visual Layout (Headline, Ambient Silhouette, Statement) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            {/* Left Column: Role & Title */}
            <div className="lg:col-span-5 space-y-2 z-20">
              <span className="text-xs sm:text-sm font-medium text-neutral-300 tracking-wide block">
                Hey, I'm a
              </span>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                Software<br />
                Architect<span className="text-orange-500">.</span>
              </h1>
            </div>

            {/* Center Column: Silhouette Portrait with Warm Glow Backdrop */}
            <div className="lg:col-span-3 flex justify-center items-center py-4 lg:py-0 relative">
              <div className="relative w-56 sm:w-64 h-72 sm:h-80 overflow-hidden rounded-full shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                  alt="Titan Alfatah Portrait"
                  className="w-full h-full object-cover object-top filter contrast-125 brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-transparent opacity-60" />
                <div className="absolute inset-0 bg-orange-600/20 mix-blend-color" />
              </div>
            </div>

            {/* Right Column: Editorial Quote & Philosophy */}
            <div className="lg:col-span-4 lg:pl-6 space-y-3 z-20">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                Great architecture should feel invisible.
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                From scalable cloud systems to high-performance web applications, I design and engineer software that connects, performs, and converts.
              </p>
            </div>
          </div>

          {/* Bottom Hero Grid: 4 Numbered Specializations */}
          <div className="pt-12 sm:pt-16 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-1">
              <span className="text-[11px] font-mono text-orange-500 font-bold block">
                #01
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white tracking-tight block">
                Brand & System Strategy
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-mono text-orange-500 font-bold block">
                #02
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white tracking-tight block">
                Cloud Architecture
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-mono text-orange-500 font-bold block">
                #03
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white tracking-tight block">
                Full-Stack Systems
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-mono text-orange-500 font-bold block">
                #04
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white tracking-tight block">
                Application Security
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND / TECHNOLOGY LOGO TICKER */}
      <section className="px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-6 border-b border-neutral-800/80 pb-10 text-neutral-400">
        <div className="text-xs font-medium text-neutral-400 shrink-0">
          Trusted by Brands & Built with World-Class Tech
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-6 sm:gap-10 text-xs sm:text-sm font-bold tracking-tight text-neutral-300">
          <div className="flex items-center gap-2 hover:text-white transition-colors">
            <span className="w-2.5 h-2.5 rounded-full border border-neutral-400 block" />
            <span>Supa Blox</span>
          </div>
          <div className="flex items-center gap-2 hover:text-white transition-colors">
            <span className="text-xs">⧖</span>
            <span>Hype Blox</span>
          </div>
          <div className="flex items-center gap-2 hover:text-white transition-colors">
            <span className="text-xs">◐</span>
            <span>Frame Blox</span>
          </div>
          <div className="flex items-center gap-2 hover:text-white transition-colors">
            <span className="text-xs">◎</span>
            <span>Ultra Blox</span>
          </div>
          <div className="flex items-center gap-2 hover:text-white transition-colors font-mono font-medium text-xs">
            <span>✦ Cloudflare</span>
          </div>
        </div>
      </section>

      {/* 3. "BEHIND THE ARCHITECTURE" SECTION */}
      <section className="pt-4 sm:pt-8">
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
      </section>

      {/* 4. VISUAL SHOWCASE CARDS (3 COLUMN ROUNDED CARDS EXACTLY AS IN TEMPLATE) */}
      <section className="space-y-6 pt-4">
        <div className="flex items-baseline justify-between border-b border-neutral-800 pb-3">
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
        </div>

        {/* 3 Large Vertical Rounded Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {showcaseItems.map((item: any) => (
            <Link
              key={item.id}
              to={`/projects/${item.slug || 'distributed-event-mesh'}`}
              className="group block rounded-3xl overflow-hidden bg-[#121215] border border-neutral-800/80 hover:border-neutral-600 transition-all duration-300 shadow-xl"
            >
              {/* Aspect Ratio 3:4 Vertical Editorial */}
              <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-900 relative">
                <img
                  src={item.imageUrl || item.thumbnailUrl}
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

              {/* Bottom Metadata & Status */}
              <div className="p-5 space-y-2">
                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                  {item.summary}
                </p>
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 pt-3 border-t border-neutral-800/80">
                  <span className="text-neutral-400">Production Ready</span>
                  <span className="text-orange-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Case study →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
