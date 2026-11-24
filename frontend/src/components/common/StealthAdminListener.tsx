import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

/**
 * StealthAdminListener listens globally for secret shortcut keys:
 * - Ctrl + Shift + L (or Cmd + Shift + L)
 * - Ctrl + Shift + A (or Cmd + Shift + A)
 * 
 * When triggered, navigates directly to the management CMS (/admin or /admin/login).
 * If the administrator is already authenticated, it also displays a subtle, unobtrusive floating pill
 * for quick access back to the CMS without altering the clean public design.
 */
export const StealthAdminListener: React.FC = () => {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for (Ctrl or Cmd) + Shift + (L or A)
      const isModifier = e.ctrlKey || e.metaKey;
      if (isModifier && e.shiftKey) {
        if (e.key.toLowerCase() === 'l' || e.key.toLowerCase() === 'a') {
          e.preventDefault();
          if (isAdmin) {
            navigate('/admin');
          } else {
            navigate('/admin/login');
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, isAdmin]);

  // If logged in as admin, show a tiny, non-distracting management badge in the bottom-right corner
  if (!isAdmin) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => navigate('/admin')}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121215]/90 hover:bg-[#121215] border border-orange-500/40 text-orange-400 text-[11px] font-mono shadow-2xl backdrop-blur transition-all duration-200 hover:scale-105"
        title="Admin Authenticated · Click to open CMS (Ctrl+Shift+L)"
      >
        <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
        <span>Manage Content →</span>
      </button>
    </div>
  );
};
