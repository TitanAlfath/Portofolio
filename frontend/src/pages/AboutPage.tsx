import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { UserProfile } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';
import { GraduationCap, Code2, Server, Cloud, ShieldCheck, Compass } from 'lucide-react';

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
      <div className="py-20 text-center font-mono text-sm text-slate-500">
        Memuat profil Titan Alfatah...
      </div>
    );
  }

  return (
    <div className="space-y-24 max-w-5xl mx-auto">
      {/* 1. Header & Summary */}
      <section className="space-y-6">
        <SectionHeading
          kicker="Identitas Profesional"
          title="Tentang Titan Alfatah"
          subtitle="Insinyur perangkat lunak dengan pendekatan analitis, ketelitian desain sistem, dan komitmen pada arsitektur berstandar tinggi."
        />

        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 space-y-4 text-base leading-relaxed">
          {profile?.aboutParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* 2. Pendidikan */}
      <section className="space-y-8">
        <SectionHeading
          kicker="Fondasi Akademik"
          title="Pendidikan & Riset"
          subtitle="Latar belakang akademis di bidang Rekayasa Perangkat Lunak dan Sistem Terdistribusi."
        />

        <div className="space-y-6">
          {profile?.education.map((edu, idx) => (
            <div
              key={idx}
              className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{edu.institution}</h3>
                    <p className="text-xs font-mono text-sky-600 dark:text-sky-400">{edu.degree} — {edu.major}</p>
                  </div>
                </div>
                <Badge variant="outline">{edu.startYear} — {edu.endYear}</Badge>
              </div>

              {edu.achievements && edu.achievements.length > 0 && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-2">
                    Sorotan Akademis & Aktivitas:
                  </span>
                  <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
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

      {/* 3. Keahlian Teknis (Categorized Grid) */}
      <section className="space-y-8">
        <SectionHeading
          kicker="Kapabilitas Teknis"
          title="Keahlian Rekayasa & Stack"
          subtitle="Teknologi dan metodologi yang saya kuasai dan aplikasikan dalam sistem produksi skala nyata."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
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

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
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

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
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

          <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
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

      {/* 4. Bidang Minat & Eksplorasi */}
      <section className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0D0F15] space-y-4">
        <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-base">
          <Compass className="w-5 h-5 text-sky-500" />
          <span>Fokus Riset & Bidang Minat</span>
        </div>
        <p className="text-xs text-slate-500 font-mono">
          Topik-topik yang terus saya eksplorasi secara mendalam:
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {profile?.interests.map((interest) => (
            <span
              key={interest}
              className="text-xs font-mono px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#11131A] text-slate-700 dark:text-slate-300"
            >
              # {interest}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
