import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar.js';
import { Footer } from '../components/common/Footer.js';
import { StealthAdminListener } from '../components/common/StealthAdminListener.js';

export const PublicLayout: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-[#08080A] text-[#F1F1F4] selection:bg-orange-500 selection:text-white relative">
      {/* Stealth listener for keyboard shortcuts (Ctrl+Shift+L) & admin quick access */}
      <StealthAdminListener />

      {/* On Home page, the Hero container encapsulates the top bar */}
      {!isHome && <Navbar />}

      <main className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 ${isHome ? 'pt-4 sm:pt-6' : 'pt-8 sm:pt-12'} pb-16`}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
