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
    <div className="space-y-14">
      <SectionHeading
        kicker="Karir & Organisasi"
        title="Pengalaman"
        subtitle="Jejak pekerjaan rekayasa software dan peran kepemimpinan organisasi."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-400">Loading...</p>
      ) : (
        <div className="space-y-12">
          {/* Work experience */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              Pengalaman Profesional
            </h2>
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        {exp.company} — {exp.location} ({exp.type})
                      </p>
                    </div>
                    <span className="text-xs font-mono text-neutral-400">
                      {exp.startDate} – {exp.isCurrent ? 'Sekarang' : exp.endDate}
                    </span>
                  </div>

                  <ul className="list-disc list-inside text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="text-[11px] font-mono text-neutral-400 pt-1">
                      Stack: {exp.technologies.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Organizations */}
          <section className="space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              Organisasi & Kepemimpinan
            </h2>
            <div className="space-y-8">
              {organizations.map((org) => (
                <div key={org.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-neutral-900 dark:text-neutral-100">
                        {org.role}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        {org.organization} ({org.type})
                      </p>
                    </div>
                    <span className="text-xs font-mono text-neutral-400">
                      {org.period}
                    </span>
                  </div>

                  <ul className="list-disc list-inside text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
                    {org.description.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>

                  {org.highlights && (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 italic">
                      Catatan: {org.highlights}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
