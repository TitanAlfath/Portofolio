import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar.js';
import { Footer } from '../components/common/Footer.js';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0C0C0C] text-neutral-900 dark:text-neutral-100 transition-colors">
      <Navbar />
      <main className="flex-1 max-w-2xl w-full mx-auto px-6 pt-6 pb-12">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
