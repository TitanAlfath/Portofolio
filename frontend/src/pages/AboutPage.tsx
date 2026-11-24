import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { UserProfile } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';
import { GraduationCap, Code2, Server, Cloud, ShieldCheck, Compass, Sparkles, BookOpen } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await api.getProfile();
        setProfile(data);
      } catch (err) {
        console.error('Failed to load profile data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center font-mono text-xs text-slate-500">
        Memuat profil Titan Alfatah...
      </div>
    );
  }

  return (
    <div className="space-y-16 sm:space-y-24 max-w-5xl mx-auto">
      {/* 1. Header & Summary Hero */}
      <section className="space-y-8">
        <SectionHeading
          kicker="Identitas & Filosofi"
          title="Tentang Titan Alfatah"
          subtitle="Insinyur perangkat lunak dengan pendekatan arsitektural yang analitis, ketelitian struktural, dan komitmen mendalam pada performa sistem."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-8 prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 space-y-4 text-sm sm:text-base leading-relaxed">
            {profile?.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="md:col-span-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#11131A] space-y-4 text-xs font-mono">
            <span className="text-slate-400 uppercase tracking-widest text-[10px] block">
              // Core Tenet
            </span>
            <blockquote className="text-slate-800 dark:text-slate-200 italic font-sans text-sm leading-relaxed border-l-2 border-sky-500 pl-3">
              "Kejernihan arsitektur bukanlah tentang seberapa rumit diagram yang Anda buat, melainkan seberapa mudah sistem tersebut dipahami, diuji, dan diperluas saat beban bertambah."
            </blockquote>
            <div className="pt-2 text-slate-500 text-[11px]">
              — Titan Alfatah
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pendidikan & Riset Akademik */}
      <section className="space-y-6 sm:space-y-8">
        <SectionHeading
          kicker="Fondasi Keilmuan"
          title="Pendidikan & Riset Komputasi"
          subtitle="Latar belakang akademis di bidang Rekayasa Perangkat Lunak dan Riset Sistem Terdistribusi."
        />

        <div className="space-y-6">
          {profile?.education.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-5 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">{edu.institution}</h3>
                    <p className="text-xs font-mono text-sky-600 dark:text-sky-400 font-medium">{edu.degree} — {edu.major}</p>
                  </div>
                </div>
                <Badge variant="outline">{edu.startYear} — {edu.endYear}</Badge>
              </div>

              {edu.achievements && edu.achievements.length > 0 && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2.5">
                    // Catatan Akademik & Kontribusi Riset:
                  </span>
                  <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {edu.achievements.map((ach, achIdx) => (
                      <li key={achIdx} className="leading-relaxed">{ach}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Keahlian Teknis (Categorized Stack) */}
      <section className="space-y-6 sm:space-y-8">
        <SectionHeading
          kicker="Domain & Kapabilitas"
          title="Keahlian Rekayasa & Stack Teknologi"
          subtitle="Alat, framework, dan metodologi yang diaplikasikan dalam sistem produksi berkinerja tinggi."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
              <Code2 className="w-4 h-4 text-sky-500" />
              <span>Bahasa Pemrograman</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile?.technicalSkills.languages.map((item) => (
                <Badge key={item} variant="default">{item}</Badge>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
              <Server className="w-4 h-4 text-sky-500" />
              <span>Frameworks & Runtime</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile?.technicalSkills.frameworks.map((item) => (
                <Badge key={item} variant="default">{item}</Badge>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
              <Cloud className="w-4 h-4 text-sky-500" />
              <span>Cloud, DevOps & Containers</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile?.technicalSkills.cloudAndDevOps.map((item) => (
                <Badge key={item} variant="default">{item}</Badge>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              <span>Arsitektur & Basis Data</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile?.technicalSkills.architectureAndDatabases.map((item) => (
                <Badge key={item} variant="default">{item}</Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bidang Riset & Minat */}
      <section className="p-6 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D0F15] space-y-4">
        <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-100 font-bold text-base">
          <Compass className="w-5 h-5 text-sky-500" />
          <span>Fokus Riset & Eksplorasi Berkelanjutan</span>
        </div>
        <p className="text-xs font-mono text-slate-500">
          Topik-topik yang terus dipelajari dan diimplementasikan secara mendalam:
        </p>
        <div className="flex flex-wrap gap-2.5 pt-2">
          {profile?.interests.map((interest) => (
            <span
              key={interest}
              className="text-xs font-mono px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] text-slate-700 dark:text-slate-300 shadow-2xs"
            >
              # {interest}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
