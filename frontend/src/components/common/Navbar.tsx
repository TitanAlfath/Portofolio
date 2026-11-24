import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PillButton } from './PillButton.js';
import { useAuth } from '../../hooks/useAuth.js';

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Journal', path: '/journal' },
];

interface NavbarProps {
  embedded?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ embedded = false }) => {
  const location = useLocation();
  const { isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={`w-full relative z-40 ${embedded ? 'pt-4 sm:pt-6 px-6 sm:px-10' : 'pt-4 sm:pt-6 px-4 sm:px-6 md:px-8'}`}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          className="text-base sm:text-lg font-bold tracking-tight text-white hover:opacity-90 transition-opacity flex items-center gap-1.5"
        >
          <span>Titan Alfatah</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs sm:text-sm text-neutral-300">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors ${
                  active ? 'text-white font-semibold' : 'text-neutral-300/80 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {isAdmin && (
            <Link to="/admin" className="text-xs font-mono text-orange-400 hover:underline">
              CMS
            </Link>
          )}
        </nav>

        {/* Action Button: Capsule pill button with orange circle arrow */}
        <div className="hidden sm:block">
          <PillButton to="/contact" variant="white">
            Get in touch
          </PillButton>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-white hover:text-orange-400 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 p-6 rounded-3xl bg-[#121215] border border-neutral-800 space-y-5 shadow-2xl">
          <div className="space-y-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`block text-base ${
                  location.pathname === item.path ? 'text-white font-bold' : 'text-neutral-400'
                }`}
              >
                {item.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-mono text-orange-400"
              >
                Admin Dashboard
              </Link>
            )}
          </div>
          <div className="pt-2">
            <PillButton to="/contact" variant="white" className="w-full justify-between">
              Get in touch
            </PillButton>
          </div>
        </div>
      )}
    </header>
  );
};
