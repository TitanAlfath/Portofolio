import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { api } from '../../services/api.js';
import { UserProfile } from '../../types/index.js';

export const AdminProfileSettingsPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getProfile();
        setProfile(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      await api.updateProfile(profile);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan profil');
    }
  };

  if (loading || !profile) {
    return <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat profil...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Pengaturan Identitas & Profil Platform
        </h1>
        <p className="text-xs font-mono text-slate-500 mt-1">
          Perbarui teks bio hero, headline, dan saluran komunikasi utama.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs font-mono">
        {saved && (
          <div className="p-3.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Pengaturan profil berhasil diperbarui secara live.</span>
          </div>
        )}

        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Informasi Utama</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-300">Nama Lengkap</label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-300">Title / Jabatan Rekayasa</label>
              <input
                type="text"
                value={profile.title}
                onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 dark:text-slate-300">Bio Headline (Hero Tagline)</label>
            <input
              type="text"
              value={profile.bioHeadline}
              onChange={(e) => setProfile({ ...profile, bioHeadline: e.target.value })}
              className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-700 dark:text-slate-300">Paragraf Pertama (About)</label>
            <textarea
              rows={3}
              value={profile.aboutParagraphs[0] || ''}
              onChange={(e) => {
                const arr = [...profile.aboutParagraphs];
                arr[0] = e.target.value;
                setProfile({ ...profile, aboutParagraphs: arr });
              }}
              className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
            />
          </div>
        </div>

        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Tautan Media Sosial</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-300">GitHub Profile URL</label>
              <input
                type="text"
                value={profile.socialLinks.github || ''}
                onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, github: e.target.value } })}
                className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
              />
            </div>
            <div className="space-y-1">
              <label className="text-slate-700 dark:text-slate-300">LinkedIn Profile URL</label>
              <input
                type="text"
                value={profile.socialLinks.linkedin || ''}
                onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, linkedin: e.target.value } })}
                className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold hover:opacity-90"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Perubahan Profil</span>
          </button>
        </div>
      </form>
    </div>
  );
};
