import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Twitter, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#07080C] text-slate-600 dark:text-slate-400 mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Identity col */}
          <div className="md:col-span-2 space-y-4">
            <span className="font-bold tracking-tight text-slate-900 dark:text-slate-100 text-lg">
              TITAN ALFATAH
            </span>
            <p className="text-sm leading-relaxed max-w-md">
              Senior Full-Stack Engineer & Software Architect. Berfokus pada perancangan sistem backend berskala tinggi, microservices terdistribusi, dan aplikasi web modern berbasis presisi engineering.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono text-slate-500">
                Tersedia untuk Advisory Arsitektur & Tech Leadership
              </span>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-slate-900 dark:text-slate-200 mb-4">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Profil & Pendidikan</Link></li>
              <li><Link to="/projects" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Studi Kasus Proyek</Link></li>
              <li><Link to="/experience" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Perjalanan Karir</Link></li>
              <li><Link to="/achievements" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Sertifikasi & Prestasi</Link></li>
              <li><Link to="/journal" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Jurnal Rekayasa</Link></li>
              <li><Link to="/gallery" className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">Dokumentasi Lapangan</Link></li>
            </ul>
          </div>

          {/* Connect col */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-slate-900 dark:text-slate-200 mb-4">
              Koneksi & Jaringan
            </h4>
            <div className="flex flex-col space-y-3 text-sm">
              <a
                href="https://github.com/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repositories</span>
              </a>
              <a
                href="https://linkedin.com/in/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href="https://twitter.com/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <Twitter className="w-4 h-4" />
                <span>Twitter / X</span>
              </a>
              <Link
                to="/contact"
                className="flex items-center gap-2 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Inquiry Langsung</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} Titan Alfatah. Seluruh Hak Cipta Dilindungi.
          </div>
          <div className="flex items-center gap-4">
            <span>Ditenagai React + Vite + Tailwind + Firebase</span>
            <Link to="/admin" className="flex items-center gap-1 hover:text-slate-300">
              <Shield className="w-3 h-3" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
