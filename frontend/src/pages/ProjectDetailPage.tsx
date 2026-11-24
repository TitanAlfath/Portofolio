import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, CheckCircle2, AlertCircle, Maximize2, X } from 'lucide-react';
import { api } from '../services/api.js';
import { Project } from '../types/index.js';
import { Badge } from '../components/common/Badge.js';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImagePreview, setActiveImagePreview] = useState<string | null>(null);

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
      <div className="py-24 text-center font-mono text-xs text-slate-500">
        Memuat studi kasus arsitektur proyek...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="py-24 text-center space-y-4">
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
    <div className="max-w-4xl mx-auto space-y-10 sm:space-y-14">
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
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="accent">{project.category}</Badge>
          <span className="text-xs font-mono text-slate-500">Status: {project.status}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
          {project.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-mono font-bold text-xs uppercase tracking-wider hover:opacity-90 shadow-xs"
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-mono font-semibold text-xs uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>

      {/* Primary Visual Thumbnail with Lightbox trigger */}
      <div 
        className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-video relative group cursor-pointer"
        onClick={() => setActiveImagePreview(project.thumbnailUrl)}
      >
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="p-3 rounded-full bg-black/60 text-white backdrop-blur-sm">
            <Maximize2 className="w-5 h-5" />
          </span>
        </div>
      </div>

      {/* Problem & Solution Case Study Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Problem */}
        <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#11131A] space-y-3">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold text-sm">
            <AlertCircle className="w-4 h-4" />
            <span className="font-mono uppercase tracking-wider text-xs">Problem Statement</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        {/* Solution */}
        <div className="p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#11131A] space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span className="font-mono uppercase tracking-wider text-xs">Solusi Arsitektur</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {project.solutionOverview}
          </p>
        </div>
      </div>

      {/* Tech Stack Breakdown */}
      <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
          // Teknologi & Arsitektur Stack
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
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
            // Dokumentasi Visual & Diagram Arsitektur
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.galleryUrls.map((url, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-video relative group cursor-pointer"
                onClick={() => setActiveImagePreview(url)}
              >
                <img
                  src={url}
                  alt={`${project.title} screenshot ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-2 rounded-full bg-black/60 text-white backdrop-blur-sm">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {activeImagePreview && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveImagePreview(null)}
        >
          <button
            onClick={() => setActiveImagePreview(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={activeImagePreview}
            alt="Preview"
            className="max-w-full max-h-[85vh] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
