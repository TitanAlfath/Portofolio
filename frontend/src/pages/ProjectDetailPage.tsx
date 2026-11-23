import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, CheckCircle2, AlertCircle } from 'lucide-react';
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
        console.error('Failed to load project details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-20 text-center font-mono text-xs text-slate-500">
        Memuat studi kasus proyek...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Proyek Tidak Ditemukan</h2>
        <p className="text-xs text-slate-500 font-mono">
          Slug proyek "{slug}" tidak terdaftar atau belum dipublikasikan.
        </p>
        <Link to="/projects" className="inline-block text-xs font-mono text-sky-500 hover:underline">
          ← Kembali ke Katalog Proyek
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Back button */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Katalog Proyek</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Badge variant="accent">{project.category}</Badge>
          <span className="text-xs font-mono text-slate-500">Status: {project.status}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {project.title}
        </h1>

        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="flex items-center gap-4 pt-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-medium text-xs font-mono hover:opacity-90 transition-opacity"
            >
              <span>Buka Demo Interaktif</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium text-xs font-mono hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Lihat Source Code</span>
            </a>
          )}
        </div>
      </div>

      {/* Primary Visual Thumbnail */}
      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-video">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Problem & Solution Case Study */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {/* Problem */}
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#11131A] space-y-3">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>Problem Statement</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        {/* Solution */}
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#11131A] space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>Solusi Rekayasa Arsitektur</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.solutionOverview}
          </p>
        </div>
      </div>

      {/* Tech Stack Breakdown */}
      <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
          // Teknologi & Perkakas Rekayasa
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="default" className="text-xs py-1 px-3">
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Gallery Screenshots */}
      {project.galleryUrls && project.galleryUrls.length > 0 && (
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-500 font-semibold">
            // Dokumentasi Visual & Diagram Arsitektur
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.galleryUrls.map((url, i) => (
              <div
                key={i}
                className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-video"
              >
                <img
                  src={url}
                  alt={`${project.title} screenshot ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
