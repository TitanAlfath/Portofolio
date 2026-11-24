import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Terminal, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Sparkles, 
  ExternalLink,
  CheckCircle2,
  Code2
} from 'lucide-react';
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
  const [activeConsoleTab, setActiveConsoleTab] = useState<'metrics' | 'spec'>('metrics');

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
    <div className="space-y-20 sm:space-y-28 md:space-y-36">
      {/* 1. HERO SECTION */}
      <section className="pt-4 sm:pt-10 pb-8 sm:pb-16 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Headline Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-xs font-mono text-slate-700 dark:text-slate-300">
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping inline-block" />
              <span>Senior Full-Stack Engineer & Software Architect</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.08]">
                Titan Alfatah<span className="text-sky-500">.</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-2xl">
                Membangun sistem terdistribusi berskala tinggi, arsitektur cloud mission-critical, dan platform web modern dengan kejernihan rekayasa, performa tanpa kompromi, dan ketahanan produksi.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <Link
                to="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-mono text-xs uppercase tracking-wider font-bold hover:bg-slate-800 dark:hover:bg-slate-200 shadow-sm transition-all duration-200"
              >
                <span>Eksplorasi Studi Kasus</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-sky-500 text-slate-800 dark:text-slate-200 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-all duration-200"
              >
                <span>Diskusi Kolaborasi</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Interactive Architectural Console Card */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] shadow-lg shadow-slate-200/40 dark:shadow-none overflow-hidden">
              {/* Window Bar */}
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D0F15] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-[11px] font-mono text-slate-500">titan-arch-v1.0.shell</span>
                </div>
                {/* Console tabs */}
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveConsoleTab('metrics')}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      activeConsoleTab === 'metrics'
                        ? 'bg-white dark:bg-slate-800 font-bold text-sky-600 dark:text-sky-400'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Metrics
                  </button>
                  <button
                    onClick={() => setActiveConsoleTab('spec')}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                      activeConsoleTab === 'spec'
                        ? 'bg-white dark:bg-slate-800 font-bold text-sky-600 dark:text-sky-400'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Specs
                  </button>
                </div>
              </div>

              {/* Console Body */}
              <div className="p-5 font-mono text-xs space-y-4">
                {activeConsoleTab === 'metrics' ? (
                  <div className="space-y-3">
                    <div className="text-slate-400 text-[11px]">
                      <span className="text-emerald-500">$</span> titan --telemetry --summary
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0C11] border border-slate-200/60 dark:border-slate-800/60">
                        <span className="text-slate-500 text-[10px] block">MAU Served</span>
                        <span className="text-lg font-bold text-slate-900 dark:text-slate-100">200k+</span>
                        <span className="text-[10px] text-emerald-500 block">Digital banking tier</span>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0C11] border border-slate-200/60 dark:border-slate-800/60">
                        <span className="text-slate-500 text-[10px] block">P99 Latency</span>
                        <span className="text-lg font-bold text-slate-900 dark:text-slate-100">&lt; 45ms</span>
                        <span className="text-[10px] text-sky-500 block">Redis caching layer</span>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0C11] border border-slate-200/60 dark:border-slate-800/60">
                        <span className="text-slate-500 text-[10px] block">Availability SLA</span>
                        <span className="text-lg font-bold text-slate-900 dark:text-slate-100">99.98%</span>
                        <span className="text-[10px] text-emerald-500 block">Zero-downtime CI/CD</span>
                      </div>
                      <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0C11] border border-slate-200/60 dark:border-slate-800/60">
                        <span className="text-slate-500 text-[10px] block">Security Score</span>
                        <span className="text-lg font-bold text-slate-900 dark:text-slate-100">A+ OWASP</span>
                        <span className="text-[10px] text-emerald-500 block">Zero-trust tokens</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 text-[11px] text-slate-600 dark:text-slate-400">
                    <div className="text-slate-400">
                      <span className="text-sky-500">$</span> cat /etc/titan/core-stack.json
                    </div>
                    <pre className="p-2.5 rounded bg-slate-50 dark:bg-[#0B0C11] border border-slate-200/60 dark:border-slate-800/60 text-slate-800 dark:text-slate-200 overflow-x-auto text-[10px]">
{`{
  "engineer": "Titan Alfatah",
  "focus": ["Distributed Systems", "Cloud Architecture"],
  "coreLanguages": ["TypeScript", "Go", "Python", "SQL"],
  "infrastructure": ["GCP", "Docker", "Kubernetes", "Firebase"],
  "philosophy": "Architectural clarity over cleverness"
}`}
                    </pre>
                  </div>
                )}

                {/* Footer status pill */}
                <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    All microservices operational
                  </span>
                  <span className="text-slate-400">Production Mode</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROJECTS SECTION */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            kicker="Rekayasa Perangkat Lunak"
            title="Karya Proyek & Studi Kasus"
            subtitle="Pemecahan masalah nyata melalui perancangan sistem, optimasi arsitektur, dan kode yang teruji."
          />
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline shrink-0"
          >
            <span>Lihat Semua Proyek</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] overflow-hidden hover:border-slate-400 dark:hover:border-slate-700 transition-all duration-200 shadow-xs hover:shadow-md"
              >
                {/* Thumbnail Image */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 relative">
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="default" className="backdrop-blur-md bg-slate-900/80 text-white border-none">
                      {proj.status}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <Badge variant="accent">{proj.category}</Badge>
                      <span className="text-[11px] font-mono text-slate-400">#0{proj.order}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      <Link to={`/projects/${proj.slug}`}>{proj.title}</Link>
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {proj.summary}
                    </p>
                  </div>

                  {/* Footer tech tags & action */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.technologies.length > 3 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 text-slate-400">
                          +{proj.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <Link
                        to={`/projects/${proj.slug}`}
                        className="text-xs font-mono font-semibold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 inline-flex items-center gap-1.5"
                      >
                        <span>Bedah Studi Kasus</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 3. CORE ARCHITECTURAL PILLARS */}
      <section className="p-6 sm:p-10 md:p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0C0E14] space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold block">
            // Prinsip & Metodologi
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Fondasi Rekayasa Tanpa Kompromi
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Perangkat lunak yang hebat dibangun di atas prinsip arsitektural yang teruji, bukan sekadar mengikuti tren sesaat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-3">
            <div className="w-10 h-10 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              Distributed Systems at Scale
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Memisahkan beban kerja ke dalam asynchronous job queues, circuit breaker terisolasi, dan caching layer multi-tier guna menjamin ketersediaan tinggi di bawah lonjakan trafik.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              Zero-Trust Security
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Verifikasi token kriptografis di sisi server, prinsip least privilege, validasi skema ketat (Zod), dan rate-limiting untuk mencegah anomali serta celah keamanan OWASP.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">
              Architectural Clarity
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Domain-Driven Design (DDD), pemisahan tanggung jawab yang tegas antara routing, controller, dan DAO layer sehingga kode mudah dirawat, dimonitor, dan diskalakan oleh tim.
            </p>
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCES & ACHIEVEMENTS HIGHLIGHTS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
        {/* Experience column */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <SectionHeading kicker="Rekam Jejak" title="Pengalaman Kerja" />
            <Link to="/experience" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
              Semua →
            </Link>
          </div>
          <div className="space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">{exp.role}</h3>
                    <p className="text-xs text-sky-600 dark:text-sky-400 font-medium font-mono">{exp.company} • {exp.location}</p>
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
            <SectionHeading kicker="Rekognisi" title="Prestasi Terpilih" />
            <Link to="/achievements" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
              Semua →
            </Link>
          </div>
          <div className="space-y-4">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100">{ach.title}</h3>
                    <p className="text-xs font-mono text-slate-500">{ach.event} • {ach.issuer}</p>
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            kicker="Tulisan & Pemikiran"
            title="Jurnal Rekayasa Perangkat Lunak"
            subtitle="Analisis arsitektural, studi mendalam sistem terdistribusi, dan catatan kultur engineering."
          />
          <Link to="/journal" className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline shrink-0">
            Semua Artikel →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {articles.map((art) => (
            <article
              key={art.id}
              className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 hover:border-slate-400 dark:hover:border-slate-700 transition-all duration-200"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <Badge variant="default">{art.category}</Badge>
                <span>{art.readTimeMinutes} menit baca</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                <Link to={`/journal/${art.slug}`}>{art.title}</Link>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                {art.summary}
              </p>
              <div className="pt-2">
                <Link
                  to={`/journal/${art.slug}`}
                  className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Baca Tulisan Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="p-8 sm:p-12 md:p-16 rounded-2xl border border-slate-900 dark:border-slate-700 bg-slate-900 text-white dark:bg-[#11131A] flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl text-center md:text-left">
          <span className="text-xs font-mono text-sky-400 uppercase tracking-widest font-semibold block">
            // Inisiasi Kolaborasi & Konsultasi
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Punya Tantangan Arsitektur atau Rencana Proyek?
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Terbuka untuk diskusi teknis mendalam mengenai sistem terdistribusi, perancangan fondasi aplikasi baru, atau advisory arsitektur strategis.
          </p>
        </div>
        <Link
          to="/contact"
          className="w-full sm:w-auto text-center px-8 py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-md shrink-0"
        >
          Kirim Pesan Kolaborasi
        </Link>
      </section>
    </div>
  );
};
