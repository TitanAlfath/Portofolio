import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme.js';
import { useAuth } from '../../hooks/useAuth.js';

const NAV_ITEMS = [
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Journal', path: '/journal' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { isAdmin } = useAuth();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-[#FAFAFA] dark:bg-[#0C0C0C] sticky top-0 z-30 transition-colors">
      <div className="max-w-2xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link 
          to="/" 
          className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-opacity"
        >
          Titan Alfatah
        </Link>

        {/* Desktop Links */}
        <nav className="hidden sm:flex items-center gap-5 text-xs text-neutral-500 dark:text-neutral-400">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors ${
                  active 
                    ? 'text-neutral-900 dark:text-neutral-100 font-medium' 
                    : 'hover:text-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              to="/admin"
              className="font-mono text-amber-600 dark:text-amber-400 hover:underline"
            >
              CMS
            </Link>
          )}

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors ml-1"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="sm:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 text-neutral-500 dark:text-neutral-400"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="p-1.5 text-neutral-900 dark:text-neutral-100"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="sm:hidden border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0C0C0C] px-6 py-4 space-y-3 text-sm">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={`block ${
                location.pathname === item.path
                  ? 'text-neutral-900 dark:text-neutral-100 font-medium'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {item.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="block font-mono text-xs text-amber-600"
            >
              Admin Dashboard
            </Link>
          )}
        </div>
      )}
    </header>
  );
};
