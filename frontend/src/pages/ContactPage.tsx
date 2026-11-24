import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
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
        message: 'Pesan Anda telah berhasil dikirim. Terima kasih.',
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
        message: err.message || 'Gagal mengirim pesan. Silakan coba kembali.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <SectionHeading
        kicker="Hubungi Saya"
        title="Kontak"
        subtitle="Untuk pertanyaan seputar proyek, kolaborasi rekayasa perangkat lunak, atau diskusi teknis."
      />

      <div className="space-y-8">
        <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-2">
          <p>
            Cara tercepat untuk menghubungi saya adalah melalui email langsung ke{' '}
            <a
              href="mailto:titan.alfatah@example.com"
              className="text-slate-900 dark:text-slate-100 font-mono font-medium underline underline-offset-4"
            >
              titan.alfatah@example.com
            </a>.
          </p>
          <p>
            Atau Anda dapat mengisi formulir di bawah ini:
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 text-xs font-mono"
        >
          {status && (
            <div
              className={`p-3.5 rounded-lg flex items-start gap-2.5 ${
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
            <div className="space-y-1">
              <label className="text-slate-600 dark:text-slate-400">Nama</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nama Anda"
                className="w-full px-3 py-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-600 dark:text-slate-400">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@example.com"
                className="w-full px-3 py-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-600 dark:text-slate-400">Subjek</label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Perihal pesan"
              className="w-full px-3 py-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-600 dark:text-slate-400">Pesan</label>
            <textarea
              required
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tuliskan pesan Anda..."
              className="w-full px-3 py-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold uppercase tracking-wider hover:opacity-90 disabled:opacity-50 inline-flex items-center gap-2"
          >
            {loading ? 'Mengirim...' : 'Kirim Pesan'}
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
