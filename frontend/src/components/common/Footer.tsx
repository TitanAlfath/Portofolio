import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-24 pb-12 text-neutral-400 dark:text-neutral-600 text-xs transition-colors">
      <div className="max-w-2xl mx-auto px-6 pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span>© {new Date().getFullYear()} Titan Alfatah</span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/titanalfatah"
            target="_blank"
            rel="noreferrer"
            className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/titanalfatah"
            target="_blank"
            rel="noreferrer"
            className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:titan.alfatah@example.com"
            className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};
