import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { UserProfile } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';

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
      <div className="py-20 text-center font-mono text-xs text-slate-500">
        Memuat data...
      </div>
    );
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      <SectionHeading
        kicker="Biografi"
        title="Tentang Saya"
      />

      {/* Intro Narrative */}
      <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 space-y-4 text-sm sm:text-base leading-relaxed">
        {profile?.aboutParagraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* Education */}
      <section className="space-y-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
        <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
          Pendidikan
        </h2>
        <div className="space-y-6">
          {profile?.education.map((edu, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {edu.institution}
                  </h3>
                  <p className="text-xs font-mono text-slate-500">
                    {edu.degree} — {edu.major}
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {edu.startYear} – {edu.endYear}
                </span>
              </div>
              {edu.achievements && edu.achievements.length > 0 && (
                <ul className="list-disc list-inside text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-1 pt-1">
                  {edu.achievements.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="space-y-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
        <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
          Keahlian Teknis
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-mono">
          <div className="space-y-2">
            <span className="text-slate-400 block">Bahasa Pemrograman:</span>
            <div className="flex flex-wrap gap-1.5">
              {profile?.technicalSkills.languages.map((item) => (
                <span key={item} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-slate-400 block">Frameworks & Tools:</span>
            <div className="flex flex-wrap gap-1.5">
              {profile?.technicalSkills.frameworks.map((item) => (
                <span key={item} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-slate-400 block">Cloud & Infrastruktur:</span>
            <div className="flex flex-wrap gap-1.5">
              {profile?.technicalSkills.cloudAndDevOps.map((item) => (
                <span key={item} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-slate-400 block">Database & Arsitektur:</span>
            <div className="flex flex-wrap gap-1.5">
              {profile?.technicalSkills.architectureAndDatabases.map((item) => (
                <span key={item} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="space-y-3 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
        <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
          Fokus & Minat
        </h2>
        <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
          {profile?.interests.map((interest) => (
            <span key={interest} className="border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-md">
              {interest}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
