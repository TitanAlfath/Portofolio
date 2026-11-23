import React, { useState } from 'react';
import { Mail, Send, Github, Linkedin, Twitter, CheckCircle2, AlertCircle } from 'lucide-react';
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await api.submitContact(formData);
      setStatus({
        type: 'success',
        message: 'Pesan Anda telah berhasil terkirim. Terima kasih atas inisiasi komunikasi.',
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
        message: err.message || 'Gagal mengirim pesan. Silakan coba kembali nanti.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <SectionHeading
        kicker="Saluran Komunikasi"
        title="Kontak & Kolaborasi Profesional"
        subtitle="Membuka pintu diskusi untuk tantangan arsitektur perangkat lunak, advisory teknis, atau peluang kolaborasi strategis."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Direct Links Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-6">
            <h3 className="text-sm font-mono uppercase tracking-wider font-semibold text-slate-900 dark:text-slate-100">
              // Saluran Langsung
            </h3>

            <div className="space-y-4 text-xs font-mono">
              <a
                href="mailto:titan.alfatah@example.com"
                className="flex items-center gap-3 p-3 rounded border border-slate-200 dark:border-slate-800 hover:border-sky-500 text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-500" />
                <span>titan.alfatah@example.com</span>
              </a>

              <a
                href="https://linkedin.com/in/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded border border-slate-200 dark:border-slate-800 hover:border-sky-500 text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-sky-500" />
                <span>linkedin.com/in/titanalfatah</span>
              </a>

              <a
                href="https://github.com/titanalfatah"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded border border-slate-200 dark:border-slate-800 hover:border-sky-500 text-slate-700 dark:text-slate-300 transition-colors"
              >
                <Github className="w-4 h-4 text-sky-500" />
                <span>github.com/titanalfatah</span>
              </a>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 leading-relaxed">
              Respon pesan biasanya dikirim dalam kurun waktu 1-2 hari kerja untuk inquiry profesional yang terperinci.
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-6"
          >
            {status && (
              <div
                className={`p-4 rounded-lg flex items-start gap-3 text-xs font-mono ${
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
                  className="w-full px-3.5 py-2 text-xs font-mono rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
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
                  className="w-full px-3.5 py-2 text-xs font-mono rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-700 dark:text-slate-300">
                  Kategori Inquiry
                </label>
                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs font-mono rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                >
                  <option value="Project Collaboration">Kolaborasi Proyek</option>
                  <option value="Consultation">Konsultasi Arsitektur</option>
                  <option value="Speaking">Undangan Pembicara / Juri</option>
                  <option value="General">Pertanyaan Umum</option>
                </select>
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
                  placeholder="e.g. Diskusi Arsitektur Distributed Queue"
                  className="w-full px-3.5 py-2 text-xs font-mono rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-700 dark:text-slate-300">
                Pesan / Kebutuhan Proyek *
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Deskripsikan konteks proyek, batasan waktu, atau pertanyaan yang ingin Anda diskusikan..."
                className="w-full px-3.5 py-2 text-xs font-mono rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090A0F] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs font-mono uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50 inline-flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Mengirim...</span>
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
