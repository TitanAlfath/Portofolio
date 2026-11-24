import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { api } from '../services/api.js';
import { Project } from '../types/index.js';
import { PillButton } from '../components/common/PillButton.js';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProject() {
      if (!slug) return;
      try {
        const data = await api.getProjectBySlug(slug);
        setProject(data);
      } catch (err) {
        console.error('Failed to load project:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-24 text-center font-mono text-xs text-neutral-500">
        Loading case study...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Project Not Found</h2>
        <Link to="/projects" className="text-xs font-mono text-orange-400 hover:underline">
          ← Return to Projects
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-10 sm:space-y-12">
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header Container */}
      <header className="space-y-4 pb-8 border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 font-semibold">
            {project.category}
          </span>
          <span className="text-xs font-mono text-neutral-500">
            Status: {project.status}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
          {project.summary}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-3">
          {project.demoUrl && (
            <PillButton href={project.demoUrl} variant="orange">
              Live Production Demo
            </PillButton>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121215] border border-neutral-800 hover:border-neutral-600 text-neutral-200 text-xs font-mono font-semibold transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </header>

      {/* Hero Image */}
      <div className="rounded-[28px] overflow-hidden bg-[#121215] border border-neutral-800 shadow-2xl">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          className="w-full h-auto max-h-[520px] object-cover"
        />
      </div>

      {/* Problem, Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 pt-4">
        <div className="p-8 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-orange-500 font-semibold">
            Problem Statement
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-orange-500 font-semibold">
            Engineered Solution
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            {project.solutionOverview}
          </p>
        </div>
      </div>

      {/* Tech Stack */}
      <section className="p-8 rounded-3xl bg-[#121215] border border-neutral-800/80 space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-wider text-orange-500 font-semibold">
          Technologies & Ecosystem
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
};
