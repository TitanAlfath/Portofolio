import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2, AlertCircle, Upload, Image as ImageIcon, Trash2, Sparkles, RefreshCw } from 'lucide-react';
import { api, DEFAULT_FALLBACK_PROFILE } from '../../services/api.js';
import { Experience, Project, UserProfile } from '../../types/index.js';
import { computeHeroStats, DEFAULT_HERO_QUOTE } from '../../utils/portfolioStats.js';

export const AdminProfileSettingsPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_FALLBACK_PROFILE);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [data, projectsData, experiencesData] = await Promise.all([
          api.getProfile(),
          api.getProjects(),
          api.getExperiences(),
        ]);
        if (data) {
          setProfile(data);
        }
        setProjects(Array.isArray(projectsData) ? projectsData : []);
        setExperiences(Array.isArray(experiencesData) ? experiencesData : []);
      } catch (err) {
        console.warn('Loading profile fallback:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const statsMode = profile.heroStats?.mode || 'auto';
  const liveHeroStats = computeHeroStats(profile, projects, experiences);
  const updateHeroStats = (patch: Partial<NonNullable<UserProfile['heroStats']>>) => {
    setProfile((prev) => ({
      ...prev,
      heroStats: {
        mode: prev.heroStats?.mode || 'auto',
        yearsExperience: prev.heroStats?.yearsExperience || '',
        projectsCompleted: prev.heroStats?.projectsCompleted || '',
        happyClients: prev.heroStats?.happyClients || '',
        ...patch,
      },
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaved(false);
    try {
      const updated = await api.updateProfile(profile);
      if (updated && typeof updated === 'object') {
        setProfile(updated);
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Gagal menyimpan profil ke backend');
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
        {error && (
          <div className="p-4 rounded-2xl bg-rose-950/40 text-rose-300 border border-rose-800 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="font-sans text-xs">{error}</span>
          </div>
        )}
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
                  {/* Clean cutout photo strictly following body contours — NO box/frame artifacts */}
                  <img
                    src={profile.avatarUrl}
                    alt="Preview PNG"
                    style={{
                      maskImage: 'linear-gradient(to bottom, black 65%, rgba(0, 0, 0, 0.8) 78%, rgba(0, 0, 0, 0.25) 88%, transparent 98%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, black 65%, rgba(0, 0, 0, 0.8) 78%, rgba(0, 0, 0, 0.25) 88%, transparent 98%)',
                    }}
                    className="w-auto h-40 max-h-44 object-contain relative z-10 pointer-events-none select-none transition-all duration-300"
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

        {/* 3. SECTION: HERO QUOTE & STATISTIK OTOMATIS */}
        <div className="p-6 sm:p-8 rounded-[32px] border border-neutral-800/80 bg-[#121215] space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>Hero Quote & Statistik Portofolio</span>
              </h2>
              <p className="text-xs text-neutral-400 font-sans mt-1">
                Otomatis sinkron dari data <strong className="text-white">Experiences</strong> & <strong className="text-white">Projects</strong> yang Anda update, atau atur nilai kustom manual.
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-[#08080A] p-1 border border-neutral-800 shrink-0">
              <button
                type="button"
                onClick={() => updateHeroStats({ mode: 'auto' })}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors inline-flex items-center gap-1.5 ${
                  statsMode === 'auto'
                    ? 'bg-orange-500 text-white font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <RefreshCw className="w-3 h-3" />
                <span>Auto CMS</span>
              </button>
              <button
                type="button"
                onClick={() => updateHeroStats({ mode: 'manual' })}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
                  statsMode === 'manual'
                    ? 'bg-orange-500 text-white font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Manual
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <label className="text-neutral-300 font-medium">Hero Quote (Sebelah Ikon ✦)</label>
                <input
                  type="text"
                  value={profile.heroQuote ?? DEFAULT_HERO_QUOTE}
                  onChange={(e) => setProfile({ ...profile, heroQuote: e.target.value })}
                  placeholder={DEFAULT_HERO_QUOTE}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-neutral-300 font-medium block">Years Experience</label>
                  <input
                    type="text"
                    value={profile.heroStats?.yearsExperience || ''}
                    onChange={(e) => updateHeroStats({ yearsExperience: e.target.value })}
                    placeholder={statsMode === 'auto' ? `Auto: ${liveHeroStats.autoYearsExperience}` : 'Contoh: 3+'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <span className="text-[10px] text-neutral-500 font-sans block leading-snug">
                    {statsMode === 'auto'
                      ? `Terdeteksi dari Experiences: ${liveHeroStats.autoYearsExperience}`
                      : 'Ditampilkan persis sesuai input ini.'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-neutral-300 font-medium block">Projects Completed</label>
                  <input
                    type="text"
                    value={profile.heroStats?.projectsCompleted || ''}
                    onChange={(e) => updateHeroStats({ projectsCompleted: e.target.value })}
                    placeholder={statsMode === 'auto' ? `Auto: ${liveHeroStats.autoProjectsCompleted}` : 'Contoh: 40+'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <span className="text-[10px] text-neutral-500 font-sans block leading-snug">
                    {statsMode === 'auto'
                      ? `Terdeteksi dari Projects selesai: ${liveHeroStats.rawCompletedProjectsCount}`
                      : 'Ditampilkan persis sesuai input ini.'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-neutral-300 font-medium block">Happy Clients</label>
                  <input
                    type="text"
                    value={profile.heroStats?.happyClients || ''}
                    onChange={(e) => updateHeroStats({ happyClients: e.target.value })}
                    placeholder={statsMode === 'auto' ? `Auto: ${liveHeroStats.autoHappyClients}` : 'Contoh: 20+'}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <span className="text-[10px] text-neutral-500 font-sans block leading-snug">
                    {statsMode === 'auto'
                      ? (liveHeroStats.rawUniqueClientsCount > 0
                          ? `Terdeteksi ${liveHeroStats.rawUniqueClientsCount} klien unik dari Projects`
                          : 'Isi Client Name di Projects atau ketik angka di sini.')
                      : 'Ditampilkan persis sesuai input ini.'}
                  </span>
                </div>
              </div>
            </div>

            {/* Live Hero Stats Preview */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-[#070709] border border-neutral-800 space-y-5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                Live Homepage Preview
              </span>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full border border-orange-800/50 flex items-center justify-center shrink-0 text-orange-500 text-[10px]">
                  ✦
                </div>
                <p className="text-xs text-neutral-300 leading-snug font-sans">
                  {profile.heroQuote?.trim() || DEFAULT_HERO_QUOTE}
                </p>
              </div>
              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-2xl font-black text-orange-500 font-mono">{liveHeroStats.yearsExperience}</span>
                  <span className="text-[10px] font-mono uppercase text-neutral-400 text-right leading-tight">
                    YEARS<br />EXPERIENCE
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-white/10">
                  <span className="text-2xl font-black text-orange-500 font-mono">{liveHeroStats.projectsCompleted}</span>
                  <span className="text-[10px] font-mono uppercase text-neutral-400 text-right leading-tight">
                    PROJECTS<br />COMPLETED
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-white/10">
                  <span className="text-2xl font-black text-orange-500 font-mono">{liveHeroStats.happyClients}</span>
                  <span className="text-[10px] font-mono uppercase text-neutral-400 text-right leading-tight">
                    HAPPY<br />CLIENTS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. SECTION: TAUTAN MEDIA SOSIAL */}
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
