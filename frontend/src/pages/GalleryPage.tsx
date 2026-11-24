import React, { useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { GalleryItem } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';

export const GalleryPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const data = await api.getGallery();
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load gallery:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, []);

  return (
    <div className="space-y-12">
      <SectionHeading
        kicker="Visual Documentation"
        title="Field & Studio Archive"
        subtitle="Moments from engineering conferences, research presentations, and tech initiatives."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-500 py-16 text-center">Loading gallery...</p>
      ) : items.length === 0 ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-[#121215] border border-neutral-800 text-center text-xs font-mono text-neutral-400">
          Belum ada foto dalam galeri dokumentasi.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="group rounded-3xl overflow-hidden bg-[#121215] border border-neutral-800/80 shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden bg-neutral-900 relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <span className="text-[10px] font-mono text-orange-500 uppercase tracking-wider block">
                  {item.category}
                </span>
                <h3 className="text-sm font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {item.caption}
                </p>
                <div className="text-[11px] font-mono text-neutral-500 pt-2 border-t border-neutral-800">
                  {item.date} {item.location && `· ${item.location}`}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
