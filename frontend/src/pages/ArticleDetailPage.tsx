import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Tag, Share2 } from 'lucide-react';
import { api } from '../services/api.js';
import { Article } from '../types/index.js';
import { Badge } from '../components/common/Badge.js';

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
      <div className="py-20 text-center font-mono text-xs text-slate-500">
        Memuat artikel...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Artikel Tidak Ditemukan</h2>
        <Link to="/journal" className="inline-block text-xs font-mono text-sky-500 hover:underline">
          ← Kembali ke Indeks Jurnal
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
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Indeks Jurnal</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-4 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <Badge variant="accent">{article.category}</Badge>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTimeMinutes} menit baca
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-snug">
          {article.title}
        </h1>

        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
          {article.summary}
        </p>

        <div className="pt-2 flex items-center justify-between text-xs font-mono text-slate-500">
          <span>Oleh Titan Alfatah</span>
          <div className="flex gap-2">
            {article.tags.map((tag) => (
              <span key={tag} className="text-slate-400">#{tag}</span>
            ))}
          </div>
        </div>
      </header>

      {/* Cover Image if available */}
      {article.coverImageUrl && (
        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 aspect-video">
          <img
            src={article.coverImageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Article Content */}
      <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-200 leading-relaxed space-y-6">
        {article.content.split('\n\n').map((block, idx) => {
          if (block.startsWith('## ')) {
            return (
              <h2 key={idx} className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 pt-6">
                {block.replace('## ', '')}
              </h2>
            );
          }
          if (block.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-xl font-bold text-slate-900 dark:text-slate-100 pt-4">
                {block.replace('### ', '')}
              </h3>
            );
          }
          if (block.startsWith('```')) {
            const codeContent = block.replace(/```[a-z]*\n?/g, '').trim();
            return (
              <pre key={idx} className="p-4 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                <code>{codeContent}</code>
              </pre>
            );
          }
          return <p key={idx} className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">{block}</p>;
        })}
      </div>

      {/* Post-reading Bio Footer */}
      <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold flex items-center justify-center font-mono">
          TA
        </div>
        <div>
          <span className="font-bold text-sm block">Titan Alfatah</span>
          <span className="text-xs text-slate-500 font-mono">Senior Full-Stack Engineer & Software Architect</span>
        </div>
      </footer>
    </article>
  );
};
