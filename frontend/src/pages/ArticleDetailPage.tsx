import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { api } from '../services/api.js';
import { Article } from '../types/index.js';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadArticle() {
      if (!slug) return;
      try {
        const data = await api.getArticleBySlug(slug);
        setArticle(data);
      } catch (err) {
        console.error('Failed to load article:', err);
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="py-24 text-center font-mono text-xs text-neutral-500">
        Loading article...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-xl font-bold text-white">Article Not Found</h2>
        <Link to="/journal" className="inline-block text-xs font-mono text-orange-400 hover:underline">
          ← Return to Journal
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto space-y-10">
      {/* Back button */}
      <div>
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-4 pb-8 border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 font-semibold">
            {article.category}
          </span>
          <span className="text-xs font-mono text-neutral-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {article.readTimeMinutes} min read
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
          {article.summary}
        </p>

        <div className="pt-2 flex items-center justify-between text-xs font-mono text-neutral-500">
          <span>By Titan Alfatah</span>
          {article.publishedAt && (
            <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
          )}
        </div>
      </header>

      {/* Cover Image if present */}
      {article.coverImageUrl && (
        <div className="rounded-[28px] overflow-hidden bg-[#121215] border border-neutral-800 shadow-xl">
          <img
            src={article.coverImageUrl}
            alt={article.title}
            className="w-full h-auto max-h-[460px] object-cover"
          />
        </div>
      )}

      {/* Body Content */}
      <div className="p-8 sm:p-10 rounded-[28px] bg-[#121215] border border-neutral-800/80 shadow-xl text-neutral-200 leading-relaxed space-y-6 text-sm sm:text-base">
        <div className="whitespace-pre-line">
          {article.content}
        </div>
      </div>
    </article>
  );
};
