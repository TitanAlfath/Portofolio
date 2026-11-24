import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Twitter, Shield, ArrowUpRight, Clock, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' WIB'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-[#07080C] text-slate-600 dark:text-slate-400 mt-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Identity col */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-mono font-bold text-xs flex items-center justify-center">
                TA
              </span>
              <span className="font-bold tracking-tight text-slate-900 dark:text-slate-100 text-base">
                TITAN ALFATAH
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed max-w-sm text-slate-600 dark:text-slate-400">
              Senior Full-Stack Engineer & Software Architect. Merancang arsitektur sistem cloud berskala besar, distributed microservices, dan ekosistem perangkat lunak dengan ketelitian rekayasa.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for Advisory
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                {time || 'Loading time...'}
              </span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-slate-900 dark:text-slate-200">
              // Navigasi Utama
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><Link to="/about" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Profil & Pendidikan</Link></li>
              <li><Link to="/projects" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Studi Kasus Proyek</Link></li>
              <li><Link to="/experience" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Perjalanan Karir</Link></li>
              <li><Link to="/achievements" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Sertifikasi & Prestasi</Link></li>
              <li><Link to="/journal" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Jurnal Rekayasa</Link></li>
              <li><Link to="/gallery" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Dokumentasi Galeri</Link></li>
            </ul>
          </div>

          {/* Connect col */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-slate-900 dark:text-slate-200">
              // Jaringan & Diskusi
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-xs font-mono">
              <a
                href="https://github.com/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-sky-500 bg-white dark:bg-[#11131A] text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Github className="w-4 h-4 text-sky-500" />
                <span>GitHub Repos</span>
                <ArrowUpRight className="w-3 h-3 ml-auto text-slate-400" />
              </a>
              <a
                href="https://linkedin.com/in/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-sky-500 bg-white dark:bg-[#11131A] text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-sky-500" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3 h-3 ml-auto text-slate-400" />
              </a>
              <a
                href="mailto:titan.alfatah@example.com"
                className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-sky-500 bg-white dark:bg-[#11131A] text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-500" />
                <span>titan.alfatah@example.com</span>
                <ArrowUpRight className="w-3 h-3 ml-auto text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Titan Alfatah. Designed with Architectural Rigor.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-sky-500" />
              Surabaya / Jakarta, Indonesia
            </span>
            <Link to="/admin" className="flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
              <Shield className="w-3 h-3" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
