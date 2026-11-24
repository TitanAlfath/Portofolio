import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { GalleryItem } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';
import { Badge } from '../components/common/Badge.js';
import { MapPin, Calendar, Maximize2, X } from 'lucide-react';
import { CardSkeleton } from '../components/common/Skeleton.js';

const CATEGORIES = ['All', 'Conference', 'Field Work', 'Hackathon', 'Project Demo', 'Leadership'];

export const GalleryPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeItemPreview, setActiveItemPreview] = useState<GalleryItem | null>(null);

  useEffect(() => {
    async function fetchGallery() {
      setLoading(true);
      try {
        const data = await api.getGallery(selectedCategory);
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load gallery items:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, [selectedCategory]);

  return (
    <div className="space-y-8 sm:space-y-12 max-w-6xl mx-auto">
      <SectionHeading
        kicker="Dokumentasi Visual"
        title="Galeri Kegiatan & Dokumentasi Lapangan"
        subtitle="Dokumentasi asli keterlibatan dalam konferensi teknologi berskala besar, sprint hackathon 48 jam, mentoring praktikum lab, dan pameran rekayasa."
      />

      {/* Category Filter (Horizontal scrollable on mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
        {CATEGORIES.map((cat) => (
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

      {/* Gallery Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : items.length === 0 ? (
        <div className="py-24 text-center font-mono text-xs text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          Belum ada dokumentasi untuk kategori "{selectedCategory}".
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItemPreview(item)}
              className="group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] overflow-hidden hover:border-slate-400 dark:hover:border-slate-700 transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900 relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="accent" className="backdrop-blur-md bg-sky-950/70 text-sky-200 border-none">
                    {item.category}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-2.5 rounded-full bg-black/60 text-white backdrop-blur-sm">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  {item.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeItemPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveItemPreview(null)}
        >
          <button
            onClick={() => setActiveItemPreview(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-3xl w-full bg-white dark:bg-[#11131A] rounded-2xl overflow-hidden shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[60vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activeItemPreview.imageUrl}
                alt={activeItemPreview.title}
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>
            <div className="p-6 space-y-2">
              <div className="flex items-center justify-between">
                <Badge variant="accent">{activeItemPreview.category}</Badge>
                <span className="text-xs font-mono text-slate-400">
                  {activeItemPreview.date} • {activeItemPreview.location || 'Indonesia'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {activeItemPreview.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {activeItemPreview.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
