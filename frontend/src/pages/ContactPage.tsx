import React, { useState } from 'react';
import { Mail, Send, Github, Linkedin, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { api } from '../services/api.js';
import { SectionHeading } from '../components/common/SectionHeading.js';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    inquiryType: 'Project Collaboration',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const INQUIRY_TYPES = [
    'Project Collaboration',
    'Consultation',
    'Speaking',
    'General',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('titan.alfatah@example.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await api.submitContact(formData);
      setStatus({
        type: 'success',
        message: 'Pesan Anda telah berhasil diterima. Terima kasih atas inisiasi komunikasi.',
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        inquiryType: 'Project Collaboration',
        message: '',
      });
    } catch (err: any) {
      setStatus({
        type: 'error',
        message: err.message || 'Gagal mengirim formulir. Silakan coba kembali nanti.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 sm:space-y-14">
      <SectionHeading
        kicker="Saluran Komunikasi"
        title="Kontak & Inisiasi Kolaborasi"
        subtitle="Membuka pintu diskusi untuk tantangan arsitektur perangkat lunak, evaluasi sistem terdistribusi, atau kolaborasi strategis jangka panjang."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column - Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-6 shadow-xs">
            <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-slate-900 dark:text-slate-100">
              // Saluran Langsung
            </h3>

            <div className="space-y-3 text-xs font-mono">
              {/* Email with copy button */}
              <div className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0E1016]">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail className="w-4 h-4 text-sky-500 shrink-0" />
                  <span className="truncate">titan.alfatah@example.com</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors ml-2"
                  title="Salin email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href="https://linkedin.com/in/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 bg-slate-50/50 dark:bg-[#0E1016] text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="truncate">linkedin.com/in/titanalfatah</span>
              </a>

              <a
                href="https://github.com/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-sky-500 bg-slate-50/50 dark:bg-[#0E1016] text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Github className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="truncate">github.com/titanalfatah</span>
              </a>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 leading-relaxed font-sans">
              Setiap pesan inquiry yang masuk diproses dengan prinsip kerahasiaan profesional. Respons biasanya dikirimkan dalam kurun waktu 24–48 jam kerja.
            </div>
          </div>
        </div>

        {/* Right Column - Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-6 shadow-xs"
          >
            {status && (
              <div
                className={`p-4 rounded-xl flex items-start gap-3 text-xs font-mono ${
                  status.type === 'success'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            {/* Inquiry Type Chips */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-700 dark:text-slate-300 block">
                Tujuan Inquiry / Topik Bahasan
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {INQUIRY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, inquiryType: type })}
                    className={`py-2 px-2.5 rounded-lg text-[11px] font-mono transition-all text-center truncate ${
                      formData.inquiryType === type
                        ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold shadow-2xs'
                        : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Name & Email inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-700 dark:text-slate-300">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Budi Santoso"
                  className="w-full px-3.5 py-2.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 shadow-2xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-700 dark:text-slate-300">
                  Email Korporat / Pribadi *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 shadow-2xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-700 dark:text-slate-300">
                Subjek Pesan *
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Diskusi Arsitektur Distributed Task Engine"
                className="w-full px-3.5 py-2.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 shadow-2xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-700 dark:text-slate-300">
                Uraian Kebutuhan / Pertanyaan *
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Deskripsikan konteks proyek, ekspektasi teknis, atau jadwal yang ingin dikoordinasikan..."
                className="w-full px-3.5 py-2.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 resize-none shadow-2xs"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs font-mono uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-sm"
            >
              {loading ? (
                <span>Mengirim Formulir...</span>
              ) : (
                <>
                  <span>Kirim Formulir Inquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
