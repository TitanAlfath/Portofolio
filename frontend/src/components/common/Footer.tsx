import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-24 pb-12 border-t border-neutral-800/80 text-neutral-400 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span>© {new Date().getFullYear()} Titan Alfatah. Designed with precision & architectural rigor.</span>
        </div>
        <div className="flex items-center gap-6 font-mono text-xs">
          <a
            href="https://github.com/titanalfatah"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/titanalfatah"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:titan.alfatah@example.com"
            className="hover:text-white transition-colors"
          >
            Email
          </a>
          <Link
            to="/admin"
            className="text-neutral-500 hover:text-orange-400 transition-colors"
          >
            CMS
          </Link>
        </div>
      </div>
    </footer>
  );
};
