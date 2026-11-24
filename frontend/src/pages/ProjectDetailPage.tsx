import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { api } from '../services/api.js';
import { Project } from '../types/index.js';
import { Badge } from '../components/common/Badge.js';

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
      <div className="py-20 text-center font-mono text-xs text-slate-500">
        Memuat studi kasus...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-lg font-bold">Proyek tidak ditemukan</h2>
        <Link to="/projects" className="text-xs font-mono text-sky-500 hover:underline">
          ← Kembali ke daftar proyek
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-10">
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Proyek</span>
        </Link>
      </div>

      <header className="space-y-4 pb-6 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="flex items-center gap-2">
          <Badge variant="outline">{project.category}</Badge>
          <span className="text-xs font-mono text-slate-400">Status: {project.status}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {project.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {project.summary}
        </p>

        <div className="flex items-center gap-3 pt-2 text-xs font-mono">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-medium hover:opacity-90 inline-flex items-center gap-1.5"
            >
              <span>Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 rounded border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Repository</span>
            </a>
          )}
        </div>
      </header>

      {/* Main Image */}
      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-video bg-slate-100 dark:bg-slate-900">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Problem & Solution */}
      <div className="space-y-8 pt-4">
        <div className="space-y-2">
          <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Permasalahan (Problem Statement)
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Pendekatan & Solusi Teknis
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {project.solutionOverview}
          </p>
        </div>
      </div>

      {/* Technologies */}
      <div className="space-y-3 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
        <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
          Teknologi yang Digunakan
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Screenshots */}
      {project.galleryUrls && project.galleryUrls.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
          <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
            Dokumentasi Visual
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.galleryUrls.map((url, i) => (
              <div key={i} className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 aspect-video">
                <img src={url} alt={`${project.title} visual ${i + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
