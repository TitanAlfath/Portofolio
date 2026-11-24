import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ShieldAlert, ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';

export const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login(email, password);
      navigate('/admin');
    } catch (err: any) {
      setError(err.message || 'Kredensial login tidak valid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08080A] text-[#F1F1F4] p-4 sm:p-6 relative overflow-hidden">
      {/* Warm Amber Radial Lighting in Background */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(234,88,12,0.35)_0%,_rgba(154,52,18,0.15)_35%,_rgba(8,8,10,0)_70%)]" />

      <div className="max-w-md w-full relative z-10 space-y-6">
        {/* Back Link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to public site</span>
          </Link>
        </div>

        {/* Login Container */}
        <div className="p-8 sm:p-10 rounded-[32px] bg-[#121215] border border-neutral-800/80 shadow-2xl space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-orange-500 font-semibold block">
                Restricted Access
              </span>
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Management Portal
            </h1>
            <p className="text-xs text-neutral-400 leading-relaxed font-mono">
              Sign in with your verified administrator credentials to curate and manage content.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 text-xs font-mono">
            {error && (
              <div className="p-3.5 rounded-2xl bg-rose-950/40 text-rose-300 border border-rose-800 text-xs flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-neutral-400 font-medium">Administrator Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@titanalfatah.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-neutral-800 bg-[#08080A] text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-neutral-400 font-medium">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-neutral-800 bg-[#08080A] text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2.5 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-sans text-xs sm:text-sm font-semibold transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-orange-500/20"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{loading ? 'Verifying Credentials...' : 'Authenticate & Enter CMS'}</span>
              </button>
            </div>
          </form>

          {/* Footer Note */}
          <div className="pt-4 border-t border-neutral-800/80 text-[11px] font-mono text-neutral-500 text-center">
            Shortcut: Press <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">Shift</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">L</kbd> anywhere on the site.
          </div>
        </div>
      </div>
    </div>
  );
};
