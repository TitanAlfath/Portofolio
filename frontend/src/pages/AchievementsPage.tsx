import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { api } from '../services/api.js';
import { Certificate, Achievement } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';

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
        console.error('Failed to load achievements:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-14">
      <SectionHeading
        kicker="Rekognisi"
        title="Sertifikasi & Penghargaan"
        subtitle="Daftar sertifikasi resmi terverifikasi dan penghargaan kompetisi."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-400">Loading...</p>
      ) : (
        <div className="space-y-12">
          {/* Certificates */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              Sertifikasi
            </h2>
            <div className="space-y-6">
              {certificates.map((cert) => (
                <div key={cert.id} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100">
                      {cert.title}
                    </h3>
                    <span className="text-xs font-mono text-neutral-400">
                      {cert.issueDate}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500">
                    Diterbitkan oleh {cert.issuer}
                    {cert.credentialId && ` · ID: ${cert.credentialId}`}
                  </p>
                  <div className="flex items-center gap-3 text-xs pt-0.5">
                    <span className="text-[11px] font-mono text-neutral-400">
                      {cert.skills.join(', ')}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link text-[11px] font-mono text-neutral-600 dark:text-neutral-300 inline-flex items-center gap-1"
                      >
                        <span>Verifikasi</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Awards & Competitions */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              Penghargaan & Kompetisi
            </h2>
            <div className="space-y-6">
              {achievements.map((ach) => (
                <div key={ach.id} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100">
                      {ach.title}
                    </h3>
                    <span className="text-xs font-mono text-neutral-400">
                      {ach.date}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500">
                    {ach.event} · {ach.issuer}
                    {ach.rank && ` (${ach.rank})`}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pt-0.5">
                    {ach.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
