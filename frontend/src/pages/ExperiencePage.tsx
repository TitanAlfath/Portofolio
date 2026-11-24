import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { Experience, Organization } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';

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
        console.error('Failed to load experience:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-12 sm:space-y-16">
      <SectionHeading
        kicker="Career & Leadership"
        title="Experience"
        subtitle="Chronicle of software engineering positions, architecture roles, and organizational leadership."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-500 py-16 text-center">Loading career records...</p>
      ) : (
        <div className="space-y-12">
          {/* Work experience */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold border-b border-neutral-800 pb-3">
              Professional Engineering Roles
            </h2>
            {experiences.length === 0 ? (
              <div className="p-8 sm:p-12 rounded-3xl bg-[#121215] border border-neutral-800 text-center text-xs font-mono text-neutral-400">
                Belum ada riwayat pengalaman profesional yang ditambahkan.
              </div>
            ) : (
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-6 sm:p-8 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-4 hover:border-neutral-700 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-neutral-800/80 pb-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-xs font-mono text-neutral-400">
                          {exp.company} — {exp.location} ({exp.type})
                        </p>
                      </div>
                      <span className="text-xs font-mono text-orange-400 font-semibold">
                        {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                      </span>
                    </div>

                    <ul className="text-xs sm:text-sm text-neutral-300 space-y-2">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-orange-500">›</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Organizations & Leadership */}
          <section className="space-y-6 pt-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold border-b border-neutral-800 pb-3">
              Organizational Leadership & Community
            </h2>
            {organizations.length === 0 ? (
              <div className="p-8 sm:p-12 rounded-3xl bg-[#121215] border border-neutral-800 text-center text-xs font-mono text-neutral-400">
                Belum ada riwayat organisasi yang ditambahkan.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {organizations.map((org) => (
                  <div
                    key={org.id}
                    className="p-6 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-3"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-mono text-orange-400 font-semibold">
                        {org.period}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-500">
                        {org.type}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {org.role}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400">
                      {org.organization}
                    </p>
                    {org.description && org.description.length > 0 && (
                      <ul className="text-xs text-neutral-300 space-y-1.5 pt-1">
                        {org.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-1.5 leading-relaxed">
                            <span className="text-orange-500">›</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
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
