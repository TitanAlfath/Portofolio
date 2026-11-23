import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2, Check, X, FileText } from 'lucide-react';
import { api } from '../../services/api.js';
import { Article } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';

export const AdminArticlesPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadArticles() {
    setLoading(true);
    try {
      const data = await api.getAdminArticles();
      setArticles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadArticles();
  }, []);

  const handleOpenCreate = () => {
    setEditingArticle({
      title: '',
      slug: '',
      summary: '',
      content: '## Pendahuluan\n\nTulis isi pemikiran teknis di sini...\n\n### Analisis Mendalam\n\n- Poin 1\n- Poin 2\n\n```typescript\nconsole.log("Hello Architecture");\n```\n\n## Kesimpulan\n\nRingkasan penutup.',
      category: 'System Design',
      tags: ['Architecture', 'Distributed Systems'],
      coverImageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
      isPublished: true,
      readTimeMinutes: 5,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (a: Article) => {
    setEditingArticle({ ...a });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus artikel ini?')) return;
    try {
      await api.deleteArticle(id);
      await loadArticles();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;

    try {
      if (editingArticle.id) {
        await api.updateArticle(editingArticle.id, editingArticle);
      } else {
        await api.createArticle(editingArticle);
      }
      setIsModalOpen(false);
      await loadArticles();
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan artikel');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Manajemen Jurnal & Artikel (Blog CMS)
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Publikasikan pemikiran arsitektur, riset teknis, dan esai engineering.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tulis Artikel Baru</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat artikel...</div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#11131A]">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="p-4 font-medium">Judul Artikel</th>
                <th className="p-4 font-medium">Kategori</th>
                <th className="p-4 font-medium">Read Time</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {articles.map((art) => (
                <tr key={art.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-4 font-sans font-bold text-slate-900 dark:text-slate-100">
                    <div>{art.title}</div>
                    <span className="text-[11px] font-mono text-slate-400">/{art.slug}</span>
                  </td>
                  <td className="p-4"><Badge variant="default">{art.category}</Badge></td>
                  <td className="p-4">{art.readTimeMinutes} menit</td>
                  <td className="p-4">
                    {art.isPublished ? (
                      <span className="text-emerald-500 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Published
                      </span>
                    ) : (
                      <span className="text-slate-400 flex items-center gap-1">
                        <X className="w-3.5 h-3.5" /> Draft
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(art)}
                      className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(art.id!)}
                      className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && editingArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="max-w-3xl w-full bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 md:p-8 space-y-6 my-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingArticle.id ? 'Edit Artikel' : 'Tulis Artikel Baru'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Judul Artikel *</label>
                  <input
                    type="text"
                    required
                    value={editingArticle.title || ''}
                    onChange={(e) => {
                      const title = e.target.value;
                      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                      setEditingArticle({ ...editingArticle, title, slug });
                    }}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Slug *</label>
                  <input
                    type="text"
                    required
                    value={editingArticle.slug || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, slug: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Summary / Abstrak *</label>
                <input
                  type="text"
                  required
                  value={editingArticle.summary || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, summary: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Konten Artikel (Markdown Format) *</label>
                <textarea
                  required
                  rows={10}
                  value={editingArticle.content || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                  className="w-full p-3 rounded border border-slate-200 dark:border-slate-800 bg-transparent font-mono text-xs leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Kategori</label>
                  <input
                    type="text"
                    value={editingArticle.category || 'System Design'}
                    onChange={(e) => setEditingArticle({ ...editingArticle, category: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Estimasi Menit Baca</label>
                  <input
                    type="number"
                    value={editingArticle.readTimeMinutes || 5}
                    onChange={(e) => setEditingArticle({ ...editingArticle, readTimeMinutes: parseInt(e.target.value) || 5 })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Cover Image URL</label>
                  <input
                    type="text"
                    value={editingArticle.coverImageUrl || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, coverImageUrl: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingArticle.isPublished !== false}
                    onChange={(e) => setEditingArticle({ ...editingArticle, isPublished: e.target.checked })}
                  />
                  <span>Publikasikan (Live)</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold hover:opacity-90"
                >
                  Simpan Artikel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
