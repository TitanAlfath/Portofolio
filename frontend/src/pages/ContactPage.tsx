import React, { useEffect, useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { api, DEFAULT_FALLBACK_PROFILE } from '../services/api.js';
import { SectionHeading } from '../components/common/SectionHeading.js';

export const ContactPage: React.FC = () => {
  const [contactEmail, setContactEmail] = useState(DEFAULT_FALLBACK_PROFILE.socialLinks.email || 'contact@titanalfatah.com');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    inquiryType: 'Project Collaboration',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    api.getProfile().then((profile) => {
      if (profile?.socialLinks?.email) {
        setContactEmail(profile.socialLinks.email);
      }
    }).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await api.submitContact(formData);
      setStatus({
        type: 'success',
        message: 'Pesan Anda telah berhasil terkirim. Terima kasih, saya akan merespons secepatnya.',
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
        message: err.message || 'Gagal mengirim pesan. Silakan coba kembali atau hubungi via email langsung.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-3xl mx-auto space-y-10 sm:space-y-12"
    >
      <SectionHeading
        kicker="Direct Channel"
        title="Get in Touch"
        subtitle="Untuk diskusi proyek rekayasa perangkat lunak, konsultasi arsitektur sistem, atau kolaborasi teknis."
      />

      <div className="p-8 sm:p-10 rounded-[28px] bg-[#121215] border border-neutral-800/80 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-neutral-900 border border-neutral-800">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block">
              Direct Contact
            </span>
            <a
              href={`mailto:${contactEmail}`}
              className="text-sm font-bold text-white hover:text-orange-400 transition-colors"
            >
              {contactEmail}
            </a>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            Available for collaboration
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-xs font-mono">
          {status && (
            <div
              className={`p-4 rounded-2xl flex items-start gap-3 ${
                status.type === 'success'
                  ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-800'
                  : 'bg-rose-950/40 text-rose-300 border border-rose-800'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              )}
              <span className="font-sans text-xs">{status.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-neutral-400 font-medium">Nama Anda *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nama lengkap"
                className="w-full px-4 py-3 rounded-2xl bg-[#08080A] border border-neutral-800 text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-neutral-400 font-medium">Alamat Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="nama@email.com"
                className="w-full px-4 py-3 rounded-2xl bg-[#08080A] border border-neutral-800 text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-neutral-400 font-medium">Jenis Kolaborasi</label>
            <select
              value={formData.inquiryType}
              onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-[#08080A] border border-neutral-800 text-white focus:outline-none focus:border-orange-500 transition-colors"
            >
              <option value="Project Collaboration" className="bg-[#1a1a1f] text-white">Project Collaboration</option>
              <option value="System Architecture Consultation" className="bg-[#1a1a1f] text-white">System Architecture Consultation</option>
              <option value="Speaking or Workshop" className="bg-[#1a1a1f] text-white">Speaking or Workshop</option>
              <option value="General Inquiry" className="bg-[#1a1a1f] text-white">General Inquiry</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-neutral-400 font-medium">Subjek Pesan *</label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Contoh: Diskusi pengembangan platform backend"
              className="w-full px-4 py-3 rounded-2xl bg-[#08080A] border border-neutral-800 text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-neutral-400 font-medium">Isi Pesan *</label>
            <textarea
              required
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Sampaikan kebutuhan, skala proyek, dan detail yang ingin didiskusikan..."
              className="w-full px-4 py-3 rounded-2xl bg-[#08080A] border border-neutral-800 text-white focus:outline-none focus:border-orange-500 transition-colors leading-relaxed"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 pl-6 pr-3 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-sans text-xs sm:text-sm font-semibold transition-all duration-200 disabled:opacity-50"
            >
              <span>{loading ? 'Mengirim...' : 'Kirim Pesan'}</span>
              <span className="w-7 h-7 rounded-full bg-white text-orange-600 flex items-center justify-center">
                <Send className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};
