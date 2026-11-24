import React, { useEffect, useState } from 'react';
import { Award, Trophy, ExternalLink } from 'lucide-react';
import { api } from '../services/api.js';
import { Certificate, Achievement } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';
import { CardSkeleton } from '../components/common/Skeleton.js';

export const AchievementsPage: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [certData, achData] = await Promise.all([
          api.getCertificates(),
          api.getAchievements(),
        ]);
        setCertificates(Array.isArray(certData) ? certData : []);
        setAchievements(Array.isArray(achData) ? achData : []);
      } catch (err) {
        console.error('Failed to load achievements data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-16 sm:space-y-24 max-w-5xl mx-auto">
      {/* 1. Sertifikasi Resmi Terverifikasi */}
      <section className="space-y-8">
        <SectionHeading
          kicker="Kredensial Profesional"
          title="Sertifikasi Resmi Terverifikasi"
          subtitle="Sertifikasi berstandar industri internasional yang memvalidasi kompetensi di bidang arsitektur cloud, keamanan, dan kehandalan infrastruktur."
        />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 hover:border-slate-400 dark:hover:border-slate-700 transition-all duration-200 shadow-xs"
              >
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <Badge variant="outline">{cert.issueDate}</Badge>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-sky-600 dark:text-sky-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>

                {cert.credentialId && (
                  <p className="text-[11px] font-mono text-slate-500">
                    Credential ID: {cert.credentialId}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {cert.credentialUrl && (
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 inline-flex items-center gap-1.5 font-semibold"
                    >
                      <span>Verifikasi Kredensial Resmi</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. Penghargaan & Kompetisi */}
      <section className="space-y-8">
        <SectionHeading
          kicker="Rekognisi Kejuaraan"
          title="Penghargaan & Kompetisi Nasional"
          subtitle="Pencapaian dalam kompetisi hackathon nasional, desain arsitektur terbaik, dan penghargaan riset."
        />

        <div className="space-y-6">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                      {ach.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-500">
                      {ach.event} • {ach.issuer}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {ach.rank && <Badge variant="success">{ach.rank}</Badge>}
                  <Badge variant="outline">{ach.date}</Badge>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
