import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { api } from '../../services/api.js';
import { Experience } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';

export const AdminExperiencesPage: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingExp, setEditingExp] = useState<Partial<Experience> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadExperiences() {
    setLoading(true);
    try {
      const data = await api.getAdminExperiences();
      setExperiences(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExperiences();
  }, []);

  const handleOpenCreate = () => {
    setEditingExp({
      role: '',
      company: '',
      location: 'Jakarta, Indonesia',
      startDate: '2023-01',
      endDate: '',
      isCurrent: true,
      type: 'Full-time',
      description: ['Memimpin perancangan core microservices.'],
      technologies: ['TypeScript', 'Node.js'],
      order: experiences.length + 1,
      isPublished: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (e: Experience) => {
    setEditingExp({ ...e });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus entri pengalaman ini?')) return;
    try {
      await api.deleteExperience(id);
      await loadExperiences();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExp) return;

    try {
      if (editingExp.id) {
        await api.updateExperience(editingExp.id, editingExp);
      } else {
        await api.createExperience(editingExp);
      }
      setIsModalOpen(false);
      await loadExperiences();
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Manajemen Pengalaman Profesional
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Kelola rekam jejak karir, tanggung jawab teknis, dan rentang waktu.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Pengalaman</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat data pengalaman...</div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#11131A]">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="p-4 font-medium">Jabatan & Perusahaan</th>
                <th className="p-4 font-medium">Tipe</th>
                <th className="p-4 font-medium">Periode</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {experiences.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-4 font-sans font-bold text-slate-900 dark:text-slate-100">
                    <div>{exp.role}</div>
                    <span className="text-[11px] font-mono text-slate-400">{exp.company} • {exp.location}</span>
                  </td>
                  <td className="p-4"><Badge variant="default">{exp.type}</Badge></td>
                  <td className="p-4">{exp.startDate} — {exp.isCurrent ? 'Sekarang' : exp.endDate}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenEdit(exp)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(exp.id!)} className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500">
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
      {isModalOpen && editingExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="max-w-xl w-full bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 my-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingExp.id ? 'Edit Pengalaman' : 'Tambah Pengalaman Baru'}
            </h2>
            <form onSubmit={handleSave} className="space-y-3 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Jabatan (Role) *</label>
                  <input
                    type="text"
                    required
                    value={editingExp.role || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Perusahaan *</label>
                  <input
                    type="text"
                    required
                    value={editingExp.company || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Lokasi</label>
                  <input
                    type="text"
                    value={editingExp.location || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, location: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Tipe Pekerjaan</label>
                  <select
                    value={editingExp.type || 'Full-time'}
                    onChange={(e: any) => setEditingExp({ ...editingExp, type: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-800 bg-[#121215] text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Full-time" className="bg-[#1a1a1f] text-white">Full-time</option>
                    <option value="Contract" className="bg-[#1a1a1f] text-white">Contract</option>
                    <option value="Internship" className="bg-[#1a1a1f] text-white">Internship</option>
                    <option value="Part-time" className="bg-[#1a1a1f] text-white">Part-time</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Tanggal Mulai (YYYY-MM) *</label>
                  <input
                    type="text"
                    required
                    value={editingExp.startDate || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, startDate: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Tanggal Selesai (Kosongkan jika aktif)</label>
                  <input
                    type="text"
                    value={editingExp.endDate || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, endDate: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Deskripsi Pencapaian (1 baris per poin)</label>
                <textarea
                  rows={4}
                  value={editingExp.description?.join('\n') || ''}
                  onChange={(e) => setEditingExp({ ...editingExp, description: e.target.value.split('\n').filter(Boolean) })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editingExp.isCurrent}
                    onChange={(e) => setEditingExp({ ...editingExp, isCurrent: e.target.checked })}
                  />
                  <span>Sedang Bekerja di Sini</span>
                </label>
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
