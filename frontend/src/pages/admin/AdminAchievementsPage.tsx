import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { api } from '../../services/api.js';
import { Achievement } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';

export const AdminAchievementsPage: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingAch, setEditingAch] = useState<Partial<Achievement> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadAchievements() {
    setLoading(true);
    try {
      const data = await api.getAdminAchievements();
      setAchievements(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAchievements();
  }, []);

  const handleOpenCreate = () => {
    setEditingAch({
      title: '',
      event: '',
      issuer: '',
      date: '2023-11',
      category: 'Competition',
      description: '',
      rank: '1st Place',
      order: achievements.length + 1,
      isPublished: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (a: Achievement) => {
    setEditingAch({ ...a });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus pencapaian ini?')) return;
    try {
      await api.deleteAchievement(id);
      await loadAchievements();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAch) return;

    try {
      if (editingAch.id) {
        await api.updateAchievement(editingAch.id, editingAch);
      } else {
        await api.createAchievement(editingAch);
      }
      setIsModalOpen(false);
      await loadAchievements();
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Manajemen Penghargaan & Prestasi
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Kelola penghargaan hackathon, apresiasi riset, dan rekognisi kompetitif.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Penghargaan</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat penghargaan...</div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#11131A]">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="p-4 font-medium">Judul Prestasi</th>
                <th className="p-4 font-medium">Event & Penyelenggara</th>
                <th className="p-4 font-medium">Rank</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {achievements.map((ach) => (
                <tr key={ach.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-4 font-sans font-bold text-slate-900 dark:text-slate-100">
                    <div>{ach.title}</div>
                    <span className="text-[11px] font-mono text-slate-400">{ach.date}</span>
                  </td>
                  <td className="p-4">{ach.event} • {ach.issuer}</td>
                  <td className="p-4">{ach.rank ? <Badge variant="success">{ach.rank}</Badge> : '-'}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenEdit(ach)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(ach.id!)} className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500">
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
      {isModalOpen && editingAch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="max-w-xl w-full bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 my-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingAch.id ? 'Edit Prestasi' : 'Tambah Prestasi Baru'}
            </h2>
            <form onSubmit={handleSave} className="space-y-3 text-xs font-mono">
              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Judul Prestasi *</label>
                <input
                  type="text"
                  required
                  value={editingAch.title || ''}
                  onChange={(e) => setEditingAch({ ...editingAch, title: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Nama Acara / Kompetisi *</label>
                  <input
                    type="text"
                    required
                    value={editingAch.event || ''}
                    onChange={(e) => setEditingAch({ ...editingAch, event: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Penyelenggara / Issuer *</label>
                  <input
                    type="text"
                    required
                    value={editingAch.issuer || ''}
                    onChange={(e) => setEditingAch({ ...editingAch, issuer: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Peringkat (e.g. 1st Place) *</label>
                  <input
                    type="text"
                    value={editingAch.rank || ''}
                    onChange={(e) => setEditingAch({ ...editingAch, rank: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Tanggal (YYYY-MM) *</label>
                  <input
                    type="text"
                    required
                    value={editingAch.date || ''}
                    onChange={(e) => setEditingAch({ ...editingAch, date: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Deskripsi Solusi & Prestasi</label>
                <textarea
                  rows={3}
                  value={editingAch.description || ''}
                  onChange={(e) => setEditingAch({ ...editingAch, description: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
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
