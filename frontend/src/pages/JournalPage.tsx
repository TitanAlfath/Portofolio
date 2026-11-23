import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, BookOpen } from 'lucide-react';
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
    <div className="space-y-12 max-w-5xl mx-auto">
      <SectionHeading
        kicker="Tulisan & Gagasan"
        title="Jurnal Rekayasa & Pemikiran"
        subtitle="Analisis arsitektur sistem, studi mendalam keandalan software terdistribusi, dan refleksi kepemimpinan engineering."
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex gap-2">
          {['All', 'System Design', 'Engineering Culture'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                selectedCategory === cat
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari artikel..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-xs font-mono rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Articles List */}
      {loading ? (
        <div className="space-y-6">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : articles.length === 0 ? (
        <div className="py-20 text-center font-mono text-xs text-slate-500">
          Tidak ada artikel yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="space-y-8">
          {articles.map((art) => (
            <article
              key={art.id}
              className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4 hover:border-slate-400 dark:hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <Badge variant="accent">{art.category}</Badge>
                <span>{art.readTimeMinutes} menit membaca</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                <Link to={`/journal/${art.slug}`}>{art.title}</Link>
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {art.summary}
              </p>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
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
                  className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Baca Selengkapnya</span>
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
