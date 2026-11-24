import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, BookOpen, Clock, Tag, X } from 'lucide-react';
import { api } from '../services/api.js';
import { Article } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';
import { CardSkeleton } from '../components/common/Skeleton.js';

export const JournalPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchArticles() {
      setLoading(true);
      try {
        const data = await api.getArticles(selectedCategory, searchQuery);
        setArticles(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load articles:', err);
      } finally {
        setLoading(false);
      }
    }
    const timeout = setTimeout(fetchArticles, 200);
    return () => clearTimeout(timeout);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-8 sm:space-y-12 max-w-5xl mx-auto">
      <SectionHeading
        kicker="Jurnal Rekayasa"
        title="Gagasan, Riset & Arsitektur Sistem"
        subtitle="Analisis mendalam mengenai pola ketahanan microservices, optimasi latensi distributed queues, dan refleksi kultur engineering."
      />

      {/* Filter and Search Bar */}
      <div className="space-y-4 pb-6 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {['All', 'System Design', 'Engineering Culture'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari topik artikel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500 shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Articles List */}
      {loading ? (
        <div className="space-y-6">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : articles.length === 0 ? (
        <div className="py-24 text-center space-y-3 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <p className="font-mono text-sm text-slate-500">
            Tidak ada artikel yang cocok dengan pencarian "{searchQuery}".
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="text-xs font-mono text-sky-600 dark:text-sky-400 underline"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {articles.map((art) => (
            <article
              key={art.id}
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 hover:border-slate-400 dark:hover:border-slate-700 transition-all duration-200 shadow-xs hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
                <Badge variant="accent">{art.category}</Badge>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {art.readTimeMinutes} menit membaca
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                <Link to={`/journal/${art.slug}`}>{art.title}</Link>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {art.summary}
              </p>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {art.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/journal/${art.slug}`}
                  className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1.5 font-semibold"
                >
                  <span>Baca Tulisan Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
