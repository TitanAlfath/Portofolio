import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { api } from '../../services/api.js';
import { GalleryItem } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';

export const AdminGalleryPage: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<Partial<GalleryItem> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadGallery() {
    setLoading(true);
    try {
      const data = await api.getAdminGallery();
      setGallery(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGallery();
  }, []);

  const handleOpenCreate = () => {
    setEditingItem({
      title: '',
      caption: '',
      imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
      category: 'Conference',
      date: '2023-10',
      location: 'Jakarta',
      isFeatured: true,
      isPublished: true,
      order: gallery.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (g: GalleryItem) => {
    setEditingItem({ ...g });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus dokumentasi media ini?')) return;
    try {
      await api.deleteGalleryItem(id);
      await loadGallery();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      if (editingItem.id) {
        await api.updateGalleryItem(editingItem.id, editingItem);
      } else {
        await api.createGalleryItem(editingItem);
      }
      setIsModalOpen(false);
      await loadGallery();
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Manajemen Galeri Media & Dokumentasi
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Kelola foto kegiatan lapangan, konferensi, dan dokumentasi langsung.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Dokumentasi</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat galeri...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#11131A] flex flex-col justify-between"
            >
              <div className="aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <Badge variant="accent" className="mb-2">{item.category}</Badge>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{item.caption}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">{item.date}</span>
                  <div className="space-x-1">
                    <button onClick={() => handleOpenEdit(item)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(item.id!)} className="p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="max-w-xl w-full bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 my-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingItem.id ? 'Edit Dokumentasi' : 'Tambah Dokumentasi Baru'}
            </h2>
            <form onSubmit={handleSave} className="space-y-3 text-xs font-mono">
              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Judul Kegiatan *</label>
                <input
                  type="text"
                  required
                  value={editingItem.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Deskripsi / Caption *</label>
                <textarea
                  required
                  rows={2}
                  value={editingItem.caption || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Image URL *</label>
                <input
                  type="text"
                  required
                  value={editingItem.imageUrl || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Kategori</label>
                  <select
                    value={editingItem.category || 'Conference'}
                    onChange={(e: any) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-800 bg-[#121215] text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Conference" className="bg-[#1a1a1f] text-white">Conference</option>
                    <option value="Field Work" className="bg-[#1a1a1f] text-white">Field Work</option>
                    <option value="Hackathon" className="bg-[#1a1a1f] text-white">Hackathon</option>
                    <option value="Project Demo" className="bg-[#1a1a1f] text-white">Project Demo</option>
                    <option value="Leadership" className="bg-[#1a1a1f] text-white">Leadership</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Tanggal</label>
                  <input
                    type="text"
                    value={editingItem.date || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Lokasi</label>
                  <input
                    type="text"
                    value={editingItem.location || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded border border-slate-300 dark:border-slate-700">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
