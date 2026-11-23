import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Terminal, Layers, ShieldCheck, Cpu } from 'lucide-react';
import { api } from '../services/api.js';
import { Project, Experience, Achievement, Article } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';
import { CardSkeleton } from '../components/common/Skeleton.js';

export const HomePage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [projData, expData, achData, artData] = await Promise.all([
          api.getProjects(),
          api.getExperiences(),
          api.getAchievements(),
          api.getArticles(),
        ]);
        setProjects(Array.isArray(projData) ? projData.slice(0, 3) : []);
        setExperiences(Array.isArray(expData) ? expData.slice(0, 2) : []);
        setAchievements(Array.isArray(achData) ? achData.slice(0, 2) : []);
        setArticles(Array.isArray(artData) ? artData.slice(0, 2) : []);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="space-y-32">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-12 border-b border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-xs font-mono text-slate-700 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span>Full-Stack Engineer & Software Architect</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.1]">
              Titan Alfatah.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-2xl">
              Merancang sistem perangkat lunak terdistribusi, arsitektur cloud berkinerja tinggi, dan pengalaman rekayasa digital dengan ketelitian, kejernihan arsitektur, dan ketahanan produksi.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-medium text-sm hover:bg-slate-800 dark:hover:bg-white transition-colors"
              >
                <span>Lihat Studi Kasus Proyek</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 text-slate-800 dark:text-slate-200 font-medium text-sm transition-colors"
              >
                <span>Diskusi Kolaborasi</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Metrics & Pillars */}
          <div className="lg:col-span-4 p-6 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#11131A]/60 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              // Core Focus & Principles
            </h3>
            <ul className="space-y-4 text-xs font-mono text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-3">
                <Cpu className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-slate-200 block text-sm font-sans">Distributed Systems</strong>
                  Microservices, event-driven, fault-tolerant job pipelines.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Layers className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-slate-200 block text-sm font-sans">Modern Full-Stack</strong>
                  TypeScript, Node.js, React, Clean Architecture & DDD.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-slate-200 block text-sm font-sans">Application Security</strong>
                  RBAC, zero-trust mindset, strict input sanitization & rate limiting.
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROJECTS */}
      <section>
        <div className="flex items-end justify-between mb-10">
          <SectionHeading
            kicker="Portfolio Engineering"
            title="Karya Proyek Terpilih"
            subtitle="Studi kasus perancangan solusi teknis, problem statement nyata, dan arsitektur yang digunakan."
          />
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline"
          >
            <span>Semua Proyek</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] overflow-hidden hover:border-slate-400 dark:hover:border-slate-700 transition-colors"
              >
                <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="accent">{proj.category}</Badge>
                      <span className="text-[11px] font-mono text-slate-500">{proj.status}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      <Link to={`/projects/${proj.slug}`}>{proj.title}</Link>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="text-xs font-mono text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 inline-flex items-center gap-1"
                    >
                      <span>Detail</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. SHORT ABOUT & HIGHLIGHTS */}
      <section className="p-8 md:p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D0F15]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold block">
              // Filosofi & Pendekatan
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
              Rekayasa Perangkat Lunak Berbasis Kejelasan Arsitektur
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
              Saya percaya bahwa kode yang hebat bukan hanya yang menyelesaikan masalah saat ini, melainkan yang dapat dirawat, diuji secara mandiri, dan diskalakan oleh tim tanpa friksi kognitif yang membebani. Setiap keputusan arsitektur diambil dengan menyeimbangkan trade-off performa, kompleksitas, dan kehandalan.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <span>Baca Selengkapnya Tentang Perjalanan Saya</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-4 border-l border-slate-200 dark:border-slate-800 pl-0 lg:pl-8 space-y-4 font-mono text-xs">
            <div className="p-4 rounded-lg bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block mb-1">Pendidikan</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm block">ITS Surabaya</span>
              <span className="text-slate-500 text-[11px]">Teknik Informatika (S1)</span>
            </div>
            <div className="p-4 rounded-lg bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 block mb-1">Spesialisasi</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm block">Systems & Full-Stack</span>
              <span className="text-slate-500 text-[11px]">Microservices & Cloud</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LATEST EXPERIENCES & ACHIEVEMENTS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Experience column */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <SectionHeading kicker="Rekam Jejak" title="Pengalaman Kerja" />
            <Link to="/experience" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
              Semua →
            </Link>
          </div>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">{exp.role}</h3>
                    <p className="text-xs text-sky-600 dark:text-sky-400 font-medium">{exp.company} • {exp.location}</p>
                  </div>
                  <Badge variant="outline">{exp.startDate} — {exp.isCurrent ? 'Sekarang' : exp.endDate}</Badge>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  {exp.description.slice(0, 2).map((item, idx) => (
                    <li key={idx} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements column */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <SectionHeading kicker="Rekognisi" title="Penghargaan Terpilih" />
            <Link to="/achievements" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
              Semua →
            </Link>
          </div>
          <div className="space-y-6">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">{ach.title}</h3>
                    <p className="text-xs text-slate-500 font-medium">{ach.event} • {ach.issuer}</p>
                  </div>
                  {ach.rank && <Badge variant="success">{ach.rank}</Badge>}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ach.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST JOURNAL ARTICLES */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <SectionHeading
            kicker="Tulisan & Riset"
            title="Jurnal Rekayasa Perangkat Lunak"
            subtitle="Refleksi arsitektur, pola sistem terdistribusi, dan kebudayaan engineering."
          />
          <Link to="/journal" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
            Semua Artikel →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((art) => (
            <article
              key={art.id}
              className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 hover:border-slate-400 dark:hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <Badge variant="default">{art.category}</Badge>
                <span>{art.readTimeMinutes} min baca</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                <Link to={`/journal/${art.slug}`}>{art.title}</Link>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                {art.summary}
              </p>
              <div className="pt-2">
                <Link
                  to={`/journal/${art.slug}`}
                  className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Baca Tulisan Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. CONTACT CTA */}
      <section className="p-10 md:p-14 rounded-2xl border border-slate-900 dark:border-slate-700 bg-slate-900 text-white dark:bg-[#11131A] flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl text-center md:text-left">
          <span className="text-xs font-mono text-sky-400 uppercase tracking-widest font-semibold block">
            // Inisiasi Kolaborasi
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Punya Tantangan Arsitektur atau Rencana Proyek?
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Saya terbuka untuk diskusi teknis mendalam seputar perancangan sistem, advisory arsitektur, dan kolaborasi strategis.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-6 py-3.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm tracking-wide transition-colors shrink-0"
        >
          Kirim Pesan Kolaborasi
        </Link>
      </section>
    </div>
  );
};
