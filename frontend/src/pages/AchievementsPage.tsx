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
    <div className="space-y-12 sm:space-y-16">
      <SectionHeading
        kicker="Rekognisi"
        title="Sertifikasi & Penghargaan"
        subtitle="Daftar sertifikasi resmi terverifikasi dan penghargaan kompetisi."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-400 py-16 text-center">Loading...</p>
      ) : (
        <div className="space-y-12">
          {/* Certificates */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold border-b border-neutral-800 pb-3">
              Sertifikasi
            </h2>
            {certificates.length === 0 ? (
              <div className="p-8 sm:p-12 rounded-3xl bg-[#121215] border border-neutral-800 text-center text-xs font-mono text-neutral-400">
                Belum ada sertifikasi yang ditambahkan.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certificates.map((cert) => (
                  <div key={cert.id} className="p-6 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-mono text-orange-500 font-semibold">{cert.issueDate}</span>
                      {cert.credentialId && (
                        <span className="text-[11px] font-mono text-neutral-500">ID: {cert.credentialId}</span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white">{cert.title}</h3>
                    <p className="text-xs font-mono text-neutral-400">Diterbitkan oleh {cert.issuer}</p>
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-neutral-800">
                      <span className="text-[11px] font-mono text-neutral-400">{cert.skills.join(', ')}</span>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-mono text-orange-400 hover:underline inline-flex items-center gap-1"
                        >
                          <span>Verifikasi</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Achievements */}
          <section className="space-y-6 pt-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold border-b border-neutral-800 pb-3">
              Penghargaan & Rekognisi
            </h2>
            {achievements.length === 0 ? (
              <div className="p-8 sm:p-12 rounded-3xl bg-[#121215] border border-neutral-800 text-center text-xs font-mono text-neutral-400">
                Belum ada penghargaan yang ditambahkan.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievements.map((ach) => (
                  <div key={ach.id} className="p-6 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-mono text-orange-500 font-semibold">{ach.date}</span>
                      {ach.rank && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30">
                          {ach.rank}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-white">{ach.title}</h3>
                    <p className="text-xs font-mono text-neutral-400">{ach.event} · {ach.issuer}</p>
                    <p className="text-xs text-neutral-300 leading-relaxed pt-1">{ach.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
