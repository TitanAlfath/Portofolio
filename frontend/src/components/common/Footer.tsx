import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export const Footer: React.FC = () => {
  const navigate = useNavigate();
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hidden easter egg: triple clicking the copyright navigates to secret admin portal
  const handleCopyrightClick = () => {
    clickCountRef.current += 1;
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      navigate('/admin/login');
      return;
    }

    clickTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 800);
  };

  return (
    <footer className="w-full mt-24 pb-12 border-t border-neutral-800/80 text-neutral-400 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          {/* Secret triple-click trigger on copyright text */}
          <span
            onClick={handleCopyrightClick}
            className="cursor-default select-none transition-colors"
            title=""
          >
            © {new Date().getFullYear()} Titan Alfatah. Designed with precision & architectural rigor.
          </span>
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
        </div>
      </div>
    </footer>
  );
};
