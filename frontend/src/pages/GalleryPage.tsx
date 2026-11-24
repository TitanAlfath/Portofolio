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
    <div className="space-y-10">
      <SectionHeading
        kicker="Dokumentasi"
        title="Galeri Dokumentasi"
        subtitle="Dokumentasi foto kegiatan riset, konferensi teknologi, dan hackathon."
      />

      {loading ? (
        <p className="text-xs font-mono text-neutral-400">Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-xs font-mono text-neutral-400">Belum ada foto dokumentasi.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item) => (
            <div key={item.id} className="space-y-2">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500">
                  {item.caption}
                </p>
                <div className="text-[11px] font-mono text-neutral-400 pt-0.5">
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
