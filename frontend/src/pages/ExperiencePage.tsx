import React, { useEffect, useState } from 'react';
import { Briefcase, Users, Calendar, MapPin } from 'lucide-react';
import { api } from '../services/api.js';
import { Experience, Organization } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';
import { CardSkeleton } from '../components/common/Skeleton.js';

export const ExperiencePage: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [expData, orgData] = await Promise.all([
          api.getExperiences(),
          api.getOrganizations(),
        ]);
        setExperiences(Array.isArray(expData) ? expData : []);
        setOrganizations(Array.isArray(orgData) ? orgData : []);
      } catch (err) {
        console.error('Failed to load experience data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-16 sm:space-y-24 max-w-5xl mx-auto">
      {/* 1. Pengalaman Profesional */}
      <section className="space-y-8">
        <SectionHeading
          kicker="Jejak Karir"
          title="Pengalaman Rekayasa Profesional"
          subtitle="Pengalaman membangun sistem digital mission-critical, memimpin arsitektur microservices, dan mengoptimalkan performa produksi."
        />

        {loading ? (
          <div className="space-y-6">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : (
          <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-2 sm:ml-4 space-y-10 sm:space-y-12">
            {experiences.map((exp) => (
              <div key={exp.id} className="relative pl-6 sm:pl-10 group">
                {/* Marker point */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-[#090A0F] border-2 border-sky-500 group-hover:scale-125 transition-transform duration-200 shadow-xs" />

                <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 shadow-xs hover:border-slate-400 dark:hover:border-slate-700 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <span>{exp.role}</span>
                        {exp.isCurrent && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500" title="Posisi Saat Ini" />
                        )}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 mt-1">
                        <span className="font-semibold text-sky-600 dark:text-sky-400">{exp.company}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{exp.type}</Badge>
                      <Badge variant="default">
                        {exp.startDate} — {exp.isCurrent ? 'Sekarang' : exp.endDate}
                      </Badge>
                    </div>
                  </div>

                  <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. Pengalaman Organisasi & Kepemimpinan */}
      <section className="space-y-8">
        <SectionHeading
          kicker="Kepemimpinan & Komunitas"
          title="Organisasi & Kepanitiaan"
          subtitle="Inisiatif pemberdayaan mahasiswa teknologi, kepemimpinan departemen riset, dan pengorganisasian kompetisi berskala nasional."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {organizations.map((org) => (
            <div
              key={org.id}
              className="p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge variant={org.type === 'Leadership' ? 'accent' : 'default'} className="mb-2">
                    {org.type}
                  </Badge>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                    {org.role}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">
                    {org.organization}
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400 whitespace-nowrap">{org.period}</span>
              </div>

              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {org.description.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">{item}</li>
                ))}
              </ul>

              {org.highlights && (
                <div className="p-3 rounded-lg bg-sky-50/50 dark:bg-sky-950/20 border border-sky-200/60 dark:border-sky-800/60 text-xs font-mono text-sky-700 dark:text-sky-300">
                  <span className="font-bold">Highlight: </span>
                  {org.highlights}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
