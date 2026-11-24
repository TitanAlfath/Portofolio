import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { Project, Experience, Article } from '../types/index.js';

export const HomePage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [projData, expData, artData] = await Promise.all([
          api.getProjects(),
          api.getExperiences(),
          api.getArticles(),
        ]);
        setProjects(Array.isArray(projData) ? projData.slice(0, 4) : []);
        setExperiences(Array.isArray(expData) ? expData.slice(0, 3) : []);
        setArticles(Array.isArray(artData) ? artData.slice(0, 3) : []);
      } catch (err) {
        console.error('Failed to load data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="space-y-16">
      {/* Bio Intro */}
      <section className="space-y-4">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Titan Alfatah
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Software engineer yang berfokus pada arsitektur sistem backend, distributed queues, dan platform web. Berpengalaman dalam merancang microservices di Go dan Node.js, pengelolaan data terdistribusi, serta riset rekayasa perangkat lunak. Lulusan Teknik Informatika ITS.
        </p>
        <div className="flex items-center gap-4 text-xs">
          <a
            href="https://github.com/titanalfatah"
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/titanalfatah"
            target="_blank"
            rel="noreferrer"
            className="editorial-link text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            LinkedIn
          </a>
          <a
            href="mailto:titan.alfatah@example.com"
            className="editorial-link text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Email
          </a>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Selected Projects
          </h2>
          <Link
            to="/projects"
            className="text-xs text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            All projects →
          </Link>
        </div>

        {loading ? (
          <p className="text-xs font-mono text-neutral-400">Loading...</p>
        ) : (
          <div className="space-y-6">
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:underline"
                  >
                    {proj.title}
                  </Link>
                  <span className="text-[11px] font-mono text-neutral-400 whitespace-nowrap">
                    {proj.category}
                  </span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {proj.summary}
                </p>
                <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-neutral-400">
                  <span>{proj.technologies.slice(0, 4).join(', ')}</span>
                  {proj.githubUrl && (
                    <>
                      <span>·</span>
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="hover:underline">
                        source
                      </a>
                    </>
                  )}
                  {proj.demoUrl && (
                    <>
                      <span>·</span>
                      <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="hover:underline">
                        demo
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Experience */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Experience
          </h2>
          <Link
            to="/experience"
            className="text-xs text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            Detailed timeline →
          </Link>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {exp.role} <span className="text-neutral-400 font-normal">at {exp.company}</span>
                </span>
                <span className="text-[11px] font-mono text-neutral-400 whitespace-nowrap">
                  {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {exp.description[0]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Writing */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Writing
          </h2>
          <Link
            to="/journal"
            className="text-xs text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            All articles →
          </Link>
        </div>

        <div className="space-y-4">
          {articles.map((art) => (
            <div key={art.id} className="flex items-baseline justify-between gap-2">
              <Link
                to={`/journal/${art.slug}`}
                className="text-sm text-neutral-800 dark:text-neutral-200 hover:underline"
              >
                {art.title}
              </Link>
              <span className="text-[11px] font-mono text-neutral-400 whitespace-nowrap">
                {art.readTimeMinutes} min
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
