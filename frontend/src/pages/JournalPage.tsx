import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { Article } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';

export const JournalPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const data = await api.getArticles();
        setArticles(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load articles:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, []);

  return (
    <div className="space-y-12">
      <SectionHeading
        kicker="Publications & Research"
        title="Journal & Systems Notes"
        subtitle="In-depth explorations on high-concurrency systems, distributed consistency, and application security."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-500 py-16 text-center">Loading articles...</p>
      ) : articles.length === 0 ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-[#121215] border border-neutral-800 text-center text-xs font-mono text-neutral-400">
          Belum ada artikel atau jurnal yang dipublikasikan.
        </div>
      ) : (
        <div className="space-y-6">
          {articles.map((art) => (
            <article
              key={art.id}
              className="p-6 sm:p-8 rounded-3xl bg-[#121215] border border-neutral-800/80 hover:border-neutral-700 transition-colors space-y-3"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 font-semibold">
                  {art.category}
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  {art.readTimeMinutes} min read
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white hover:text-orange-400 transition-colors">
                <Link to={`/journal/${art.slug}`}>{art.title}</Link>
              </h3>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {art.summary}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-800 text-[11px] font-mono text-neutral-400">
                <span>{art.publishedAt ? new Date(art.publishedAt).toLocaleDateString() : 'Recent'}</span>
                <Link
                  to={`/journal/${art.slug}`}
                  className="text-orange-400 hover:underline inline-flex items-center gap-1"
                >
                  Read essay →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
