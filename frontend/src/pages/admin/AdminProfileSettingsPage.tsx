import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2, Upload, Image as ImageIcon, Trash2 } from 'lucide-react';
import { api, DEFAULT_FALLBACK_PROFILE } from '../../services/api.js';
import { UserProfile } from '../../types/index.js';

export const AdminProfileSettingsPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_FALLBACK_PROFILE);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.getProfile();
        if (data) {
          setProfile(data);
        }
      } catch (err) {
        console.warn('Loading profile fallback:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateProfile(profile);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan profil');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.includes('png') && !file.type.includes('image')) {
      alert('Disarankan mengunggah format PNG (transparan) untuk hasil tampilan terbaik tanpa background.');
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setProfile((prev) => ({ ...prev, avatarUrl: base64String }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="pb-6 border-b border-neutral-800">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Pengaturan Identitas & Profil Platform
        </h1>
        <p className="text-xs font-mono text-neutral-400 mt-1">
          Kelola foto profil PNG hero, bio headline, dan saluran komunikasi utama.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8 text-xs font-mono">
        {saved && (
          <div className="p-4 rounded-2xl bg-emerald-950/40 text-emerald-300 border border-emerald-800 flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-sans text-xs">Pengaturan profil dan foto berhasil diperbarui secara live.</span>
          </div>
        )}

        {/* 1. SECTION: FOTO PROFIL PNG (HERO CUTOUT) */}
        <div className="p-6 sm:p-8 rounded-[32px] border border-neutral-800/80 bg-[#121215] space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Foto Profil PNG (Hero Section)
              </h2>
              <p className="text-xs text-neutral-400 font-sans mt-0.5">
                Foto ini akan tampil langsung di bagian tengah Hero tanpa bingkai/card kotak. Gunakan format <strong className="text-orange-400">PNG dengan latar transparan (cutout)</strong>.
              </p>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30">
              Format PNG
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
            {/* Input URL & File Upload */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <label className="text-neutral-300 font-medium">URL Gambar PNG</label>
                <input
                  type="text"
                  placeholder="https://.../foto-profil.png atau upload file di bawah"
                  value={profile.avatarUrl || ''}
                  onChange={(e) => setProfile({ ...profile, avatarUrl: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-neutral-300 font-medium">Atau Upload File Gambar PNG Langsung</label>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white transition-colors">
                    <Upload className="w-4 h-4 text-orange-500" />
                    <span>Pilih File PNG</span>
                    <input
                      type="file"
                      accept="image/png, image/webp, image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {profile.avatarUrl && (
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, avatarUrl: '' })}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-950/30 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Foto</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Live Cutout Preview */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-4 rounded-2xl bg-[#070709] border border-neutral-800 relative overflow-hidden min-h-[220px]">
              {/* Simulated Ambient Orange Glow Backdrop */}
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(234,88,12,0.35)_0%,_transparent_70%)]" />

              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 absolute top-2.5 left-3 z-20">
                Live Hero Preview (Poster Style)
              </span>

              {profile.avatarUrl ? (
                <div className="relative flex items-end justify-center w-full z-10">
                  {/* Primary sharp photo with smooth feathered bottom */}
                  <img
                    src={profile.avatarUrl}
                    alt="Preview PNG"
                    style={{
                      maskImage: 'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.9) 72%, rgba(0, 0, 0, 0.4) 86%, transparent 98%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 58%, rgba(0, 0, 0, 0.9) 72%, rgba(0, 0, 0, 0.4) 86%, transparent 98%)',
                    }}
                    className="w-auto h-40 max-h-44 object-contain relative z-10 filter drop-shadow-[0_10px_25px_rgba(234,88,12,0.35)]"
                  />
                  {/* Soft blurred bottom fade on the photo itself — ZERO side frames / boxes */}
                  <img
                    src={profile.avatarUrl}
                    alt=""
                    aria-hidden="true"
                    style={{
                      maskImage: 'linear-gradient(to bottom, transparent 60%, rgba(0, 0, 0, 0.5) 75%, rgba(0, 0, 0, 0.9) 88%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, transparent 60%, rgba(0, 0, 0, 0.5) 75%, rgba(0, 0, 0, 0.9) 88%, transparent 100%)',
                    }}
                    className="absolute inset-0 w-full h-full object-contain filter blur-[5px] pointer-events-none select-none opacity-90"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-4 relative z-10 text-neutral-500 space-y-2">
                  <ImageIcon className="w-8 h-8 text-neutral-600" />
                  <span className="text-xs font-sans">Belum ada foto PNG.<br />Silhouette default akan ditampilkan di hero.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2. SECTION: INFORMASI UTAMA */}
        <div className="p-6 sm:p-8 rounded-[32px] border border-neutral-800/80 bg-[#121215] space-y-5 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            Informasi Profil & Bio
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-neutral-300 font-medium">Nama Lengkap</label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-neutral-300 font-medium">Title / Jabatan Rekayasa</label>
              <input
                type="text"
                value={profile.title}
                onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-neutral-300 font-medium">Bio Headline (Hero Tagline)</label>
            <input
              type="text"
              value={profile.bioHeadline}
              onChange={(e) => setProfile({ ...profile, bioHeadline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-neutral-300 font-medium">Paragraf Utama (About)</label>
            <textarea
              rows={3}
              value={profile.aboutParagraphs?.[0] || ''}
              onChange={(e) => {
                const arr = [...(profile.aboutParagraphs || [''])];
                arr[0] = e.target.value;
                setProfile({ ...profile, aboutParagraphs: arr });
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors leading-relaxed"
            />
          </div>
        </div>

        {/* 3. SECTION: TAUTAN MEDIA SOSIAL */}
        <div className="p-6 sm:p-8 rounded-[32px] border border-neutral-800/80 bg-[#121215] space-y-5 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            Tautan Media Sosial & Kontak
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-neutral-300 font-medium">GitHub Profile URL</label>
              <input
                type="text"
                value={profile.socialLinks?.github || ''}
                onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, github: e.target.value } })}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-neutral-300 font-medium">LinkedIn Profile URL</label>
              <input
                type="text"
                value={profile.socialLinks?.linkedin || ''}
                onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, linkedin: e.target.value } })}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-neutral-300 font-medium">Email Kontak Publik</label>
              <input
                type="email"
                value={profile.socialLinks?.email || ''}
                onChange={(e) => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, email: e.target.value } })}
                placeholder="contact@titanalfatah.com"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2.5 px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-sans text-xs sm:text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-orange-500/20"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Perubahan Profil</span>
          </button>
        </div>
      </form>
    </div>
  );
};
