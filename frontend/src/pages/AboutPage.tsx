import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { api, DEFAULT_FALLBACK_PROFILE } from '../services/api.js';
import { UserProfile } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { PillButton } from '../components/common/PillButton.js';

export const AboutPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_FALLBACK_PROFILE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await api.getProfile();
        if (data) setProfile(data);
      } catch (err) {
        console.error('Failed to load profile data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, []);

  const skillGroups = profile?.technicalSkills ? [
    { category: 'Languages', items: profile.technicalSkills.languages || [] },
    { category: 'Frameworks & Libraries', items: profile.technicalSkills.frameworks || [] },
    { category: 'Cloud & DevOps', items: profile.technicalSkills.cloudAndDevOps || [] },
    { category: 'Architecture & Databases', items: profile.technicalSkills.architectureAndDatabases || [] },
    { category: 'Tools & Security', items: profile.technicalSkills.toolsAndMethods || [] },
  ] : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-12 sm:space-y-16"
    >
      <SectionHeading
        kicker="Biography & Philosophy"
        title="About Titan Alfatah"
        subtitle="Software Architect, Systems Engineer, and Digital Craftsman dedicated to high-performance computing and resilient architectures."
      />

      {/* Narrative Container */}
      <div className="p-8 sm:p-10 rounded-[28px] bg-[#121215] border border-neutral-800/80 shadow-xl space-y-6">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500 font-semibold block">
          Editorial Profile
        </span>
        <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-4xl">
          {profile?.aboutParagraphs?.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="pt-4">
          <PillButton to="/contact" variant="orange">
            Start a Conversation
          </PillButton>
        </div>
      </div>

      {/* Education - Render only if real education data has been added via CMS */}
      {profile?.education && profile.education.length > 0 && (
        <section className="space-y-6 pt-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold border-b border-neutral-800 pb-3">
            Academic Foundations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-mono text-orange-500 font-bold">
                    {edu.startYear} – {edu.endYear}
                  </span>
                  <span className="text-xs font-mono text-neutral-500">
                    Formal Degree
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {edu.institution}
                </h3>
                <p className="text-xs font-mono text-neutral-400">
                  {edu.degree} · {edu.major}
                </p>
                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="text-xs text-neutral-400 space-y-1 pt-2 border-t border-neutral-800">
                    {edu.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-orange-500">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Skills */}
      <section className="space-y-6 pt-4">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold border-b border-neutral-800 pb-3">
          Technical Mastery & Focus
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-3"
            >
              <h3 className="text-sm font-bold text-white">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
