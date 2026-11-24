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
    <div className="space-y-10">
      <SectionHeading
        kicker="Tulisan"
        title="Jurnal & Catatan Teknis"
        subtitle="Catatan seputar arsitektur sistem, distributed services, dan rekayasa perangkat lunak."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-400">Loading...</p>
      ) : articles.length === 0 ? (
        <p className="text-xs font-mono text-neutral-400">Belum ada artikel yang dipublikasikan.</p>
      ) : (
        <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
          {articles.map((art) => (
            <article key={art.id} className="py-6 space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 hover:underline">
                  <Link to={`/journal/${art.slug}`}>{art.title}</Link>
                </h3>
                <span className="text-xs font-mono text-neutral-400 whitespace-nowrap">
                  {art.readTimeMinutes} min
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {art.summary}
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-neutral-400">
                <span>{art.category}</span>
                {art.tags && art.tags.length > 0 && (
                  <>
                    <span>·</span>
                    <span>{art.tags.join(', ')}</span>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
