import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Briefcase, 
  Users, 
  Award, 
  Trophy, 
  FileText, 
  Image as ImageIcon, 
  Mail, 
  Settings, 
  LogOut, 
  ExternalLink,
  ShieldAlert,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth.js';
import { api } from '../services/api.js';

const ADMIN_NAV = [
  { label: 'Overview', path: '/admin', icon: LayoutDashboard },
  { label: 'Projects', path: '/admin/projects', icon: FolderKanban },
  { label: 'Experiences', path: '/admin/experiences', icon: Briefcase },
  { label: 'Organizations', path: '/admin/organizations', icon: Users },
  { label: 'Certificates', path: '/admin/certificates', icon: Award },
  { label: 'Achievements', path: '/admin/achievements', icon: Trophy },
  { label: 'Articles & Blog', path: '/admin/articles', icon: FileText },
  { label: 'Gallery Media', path: '/admin/gallery', icon: ImageIcon },
  { label: 'Messages', path: '/admin/messages', icon: Mail },
  { label: 'Profile Settings', path: '/admin/settings', icon: Settings },
];

export const AdminLayout: React.FC = () => {
  const { isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    api.getHealth()
      .then(() => { if (active) setApiConnected(true); })
      .catch(() => { if (active) setApiConnected(false); });
    return () => { active = false; };
  }, []);

  // Redirect to login if unauthenticated
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#08080A] text-[#F1F1F4] p-6 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(234,88,12,0.15)_0%,_transparent_70%)]" />
        <div className="max-w-md w-full p-8 sm:p-10 border border-neutral-800 bg-[#121215] rounded-[32px] text-center space-y-6 shadow-2xl relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Access Restricted</h2>
            <p className="text-xs text-neutral-400 font-mono leading-relaxed">
              Administrator verification required to access the Content Management System.
            </p>
          </div>
          <Link
            to="/admin/login"
            className="block w-full py-3 px-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-mono text-xs uppercase font-bold tracking-wider transition-colors shadow-lg shadow-orange-500/20"
          >
            Authenticate in Admin Portal →
          </Link>
          <div>
            <Link to="/" className="text-xs font-mono text-neutral-500 hover:text-white transition-colors">
              ← Return to public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-[#08080A] text-[#F1F1F4]">
      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-neutral-800/80 bg-[#121215] flex flex-col justify-between hidden lg:flex sticky top-0 h-screen shrink-0">
        <div>
          {/* Header */}
          <div className="p-6 border-b border-neutral-800/80">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-bold text-sm tracking-tight text-white">TITAN CMS</h1>
                <p className="text-[11px] font-mono text-neutral-400">
                  {apiConnected === true
                    ? 'Backend API Connected'
                    : apiConnected === false
                      ? 'Backend Offline'
                      : 'Checking API...'}
                </p>
              </div>
              <span
                className={`w-2 h-2 rounded-full ${
                  apiConnected === true
                    ? 'bg-emerald-500 animate-pulse'
                    : apiConnected === false
                      ? 'bg-rose-500'
                      : 'bg-amber-400 animate-pulse'
                }`}
                title={apiConnected === true ? 'Backend Connected' : 'Backend Status'}
              />
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30 font-bold'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-neutral-800/80 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <span>Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-950/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex"
          onClick={() => setMobileSidebarOpen(false)}
        >
          <div
            className="w-72 bg-[#121215] border-r border-neutral-800 h-full flex flex-col justify-between p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <span className="font-bold text-sm font-mono text-white">TITAN CMS</span>
                <button onClick={() => setMobileSidebarOpen(false)} className="p-1 text-neutral-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1">
                {ADMIN_NAV.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium ${
                        isActive
                          ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30 font-bold'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-medium text-rose-400 bg-rose-950/30"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 overflow-x-hidden">
        {/* Top Navbar */}
        <header className="h-16 border-b border-neutral-800/80 bg-[#121215]/80 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-neutral-800 text-neutral-300"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hidden sm:inline-block">
              Role: System Administrator
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              target="_blank"
              className="text-xs font-mono text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-10 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
